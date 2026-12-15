import { Buffer } from 'node:buffer';
import { attachmentTypes, maxAttachmentBytes } from './enquiry-schema.mjs';

/** @param {Buffer} bytes */
function isWordDocument(bytes) {
  // Read only the bounded ZIP directory. Never extract an untrusted archive.
  if (bytes.length < 22 || bytes.readUInt32LE(0) !== 0x04034b50) return false;
  let end = bytes.length - 22;
  const earliest = Math.max(0, end - 65535);
  while (end >= earliest && !(bytes.readUInt32LE(end) === 0x06054b50 &&
    end + 22 + bytes.readUInt16LE(end + 20) === bytes.length)) end--;
  if (end < earliest || bytes.readUInt32LE(end + 4) !== 0) return false;

  const count = bytes.readUInt16LE(end + 10);
  const offset = bytes.readUInt32LE(end + 16);
  if (count > 300 || count !== bytes.readUInt16LE(end + 8) || offset + bytes.readUInt32LE(end + 12) !== end) return false;

  const names = new Set();
  let expanded = 0;
  let position = offset;
  for (let i = 0; i < count; i++) {
    if (position + 46 > end || bytes.readUInt32LE(position) !== 0x02014b50) return false;
    const length = bytes.readUInt16LE(position + 28);
    const next = position + 46 + length + bytes.readUInt16LE(position + 30) + bytes.readUInt16LE(position + 32);
    const local = bytes.readUInt32LE(position + 42);
    const packed = bytes.readUInt32LE(position + 20);
    if (next > end || local + 30 > offset || bytes.readUInt32LE(local) !== 0x04034b50) return false;
    if ((bytes.readUInt16LE(position + 8) & 1) || (bytes.readUInt16LE(local + 6) & 1)) return false;
    const method = bytes.readUInt16LE(position + 10);
    if ((method !== 0 && method !== 8) || bytes.readUInt16LE(local + 8) !== method) return false;
    const endOfName = local + 30 + bytes.readUInt16LE(local + 26);
    if (endOfName + bytes.readUInt16LE(local + 28) + packed > offset) return false;

    expanded += bytes.readUInt32LE(position + 24);
    if (expanded > 40 * 1024 * 1024) return false;
    const name = bytes.toString('utf8', position + 46, position + 46 + length);
    if (name !== bytes.toString('utf8', local + 30, endOfName) || names.has(name) ||
      name.includes('..') || /[\\:\u0000]/.test(name) || name.startsWith('/') ||
      /(?:^|\/)(?:embeddings|activeX)(?:\/|$)|vba|\.bin$/i.test(name) ||
      !(name.endsWith('/') || /\.(?:xml|rels|png|jpe?g|gif|webp)$/i.test(name))) return false;

    names.add(name);
    position = next;
  }

  return position === end && names.has('[Content_Types].xml') && names.has('_rels/.rels') && names.has('word/document.xml');
}

/** @param {File} file */
export async function validateAttachment(file) {
  const name = file.name.split(/[/\\]/).at(-1)?.replace(/[\u0000-\u001f\u007f]/g, '').trim() ?? '';
  const extension = name.split('.').at(-1)?.toLowerCase() ?? '';
  const type = Object.hasOwn(attachmentTypes, extension) ? attachmentTypes[/** @type {keyof typeof attachmentTypes} */ (extension)] : undefined;
  if (!type || !name.includes('.') || name.length > 180 || (file.type && file.type !== type && file.type !== 'application/octet-stream')) return null;
  if (file.size < 1 || file.size > maxAttachmentBytes) return null;

  const bytes = Buffer.from(await file.arrayBuffer());
  const valid = extension === 'docx' ? isWordDocument(bytes)
    : extension === 'pdf' ? /^%PDF-\d\.\d/.test(bytes.toString('ascii', 0, 8)) && bytes.subarray(-1024).includes(Buffer.from('%%EOF'))
    : extension === 'png' ? bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) &&
      bytes.toString('ascii', 12, 16) === 'IHDR' && bytes.subarray(-12).equals(Buffer.from('0000000049454e44ae426082', 'hex'))
    : bytes.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex')) && bytes.subarray(-2).equals(Buffer.from('ffd9', 'hex'));

  return valid ? { name, extension, type, bytes } : null;
}
