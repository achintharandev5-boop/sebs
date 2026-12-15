import { Buffer } from 'node:buffer';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { validateAttachment } from './attachment.mjs';
import { consentVersion, enquirySchema, maxAttachmentBytes, readEnquiryFields } from './enquiry-schema.mjs';

const unavailable = 'We couldn’t receive your enquiry. Please try again later or use an available contact option.';
const fieldMessage = 'Please check the highlighted fields.';
const ordinaryLimit = 50 * 1024;

/** @param {object} data @param {number} status */
const respond = (data, status) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

/** @param {Request} request @param {number} limit */
async function readBoundedForm(request, limit) {
  const length = Number(request.headers.get('content-length'));
  if (length > limit) throw new RangeError('Body limit exceeded');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Empty request');
  const chunks = [];
  let size = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        throw new RangeError('Body limit exceeded');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  return new Response(new Uint8Array(Buffer.concat(chunks, size)), {
    headers: { 'Content-Type': request.headers.get('content-type') || '' },
  }).formData();
}

/** @param {Request} request @param {ReturnType<typeof import('./providers.mjs').contactProviders>} backend */
export async function handleEnquiry(request, backend) {
  const origin = request.headers.get('origin');
  let allowedOrigin;
  try {
    allowedOrigin = new URL(backend.allowedOrigin || request.url).origin;
  } catch {
    return respond({ message: unavailable }, 503);
  }

  if (!origin || origin !== allowedOrigin) return respond({ message: 'Please submit the form from the Contact page.' }, 403);
  const contentType = request.headers.get('content-type') || '';
  if (!/^(multipart\/form-data|application\/x-www-form-urlencoded)(?:;|$)/i.test(contentType)) {
    return respond({ message: 'Unable to read the enquiry.' }, 415);
  }

  // The browser advertises its attachment selection. The server always verifies the bucket independently.
  const canAttach = request.headers.get('x-enquiry-attachment') === '1' && backend.ready && await backend.attachmentsEnabled();
  let form;
  try {
    form = await readBoundedForm(request, ordinaryLimit + (canAttach ? maxAttachmentBytes : 0));
  } catch (error) {
    return respond({ message: error instanceof RangeError ? 'The enquiry or attachment is too large.' : 'Unable to read the enquiry.' }, error instanceof RangeError ? 413 : 400);
  }

  if (form.get('website') !== '' && form.has('website')) return respond({ message: 'Unable to submit the enquiry.' }, 400);

  const result = enquirySchema.safeParse(readEnquiryFields(form));
  if (!result.success) {
    return respond({ message: fieldMessage, errors: result.error.flatten().fieldErrors }, 422);
  }

  const file = form.get('attachment');
  const hasFile = file instanceof File && file.size > 0;
  if (form.getAll('attachment').length > 1 || (file && !(file instanceof File)) || (hasFile && !canAttach)) {
    return respond({ message: fieldMessage, errors: { attachment: ['Attachments are unavailable. Please submit without a file.'] } }, 422);
  }
  const validated = hasFile ? await validateAttachment(file) : null;
  if (hasFile && !validated) {
    return respond({ message: fieldMessage, errors: { attachment: ['Choose a valid PDF, DOCX, PNG or JPG file up to 10 MB.'] } }, 422);
  }
  if (!backend.ready) return respond({ message: unavailable }, 503);

  const suppliedIp = backend.trustedIpHeader ? request.headers.get(backend.trustedIpHeader)?.trim() : '';
  const verifiedIp = suppliedIp && isIP(suppliedIp) ? suppliedIp : '';
  const visitor = createHmac('sha256', backend.rateSecret).update(verifiedIp || 'unidentified-visitor').digest('hex');
  const fingerprint = createHash('sha256').update(JSON.stringify(result.data)).update(validated?.bytes ?? '').digest('hex');

  try {
    if (await backend.rate(visitor, verifiedIp ? 6 : 30) !== true) {
      return respond({ message: 'Too many enquiries were submitted. Please wait a few minutes and try again.' }, 429);
    }
    const path = validated ? `enquiries/${randomUUID()}.${validated.extension}` : null;
    if (validated && path) await backend.upload(path, validated);
    const attachment = validated && path ? { path, name: validated.name, type: validated.type, size: validated.bytes.length } : null;
    const saved = await backend.store(fingerprint, result.data, consentVersion, attachment);
    if (!saved || typeof saved.id !== 'string' || typeof saved.duplicate !== 'boolean') throw new Error('Invalid storage response');
    if (saved.duplicate && path) {
      try { await backend.remove(path); } catch { console.error('Contact attachment cleanup failed.'); }
    }
    try { await backend.notify(saved.id, result.data); } catch { console.error('Contact email delivery failed.'); }
    return respond({ message: 'Thank you for reaching out. Our team has received your enquiry and will be in touch.' }, saved.duplicate ? 200 : 201);
  } catch {
    // A timeout after upload may have committed the row. Keep the object private for reconciliation.
    console.error('Contact enquiry could not be recorded.');
    return respond({ message: unavailable }, 503);
  }
}
