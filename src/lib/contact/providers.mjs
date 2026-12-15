const timeout = () => AbortSignal.timeout(6500);

export function contactProviders() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, '') || '';
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const bucket = process.env.SUPABASE_ENQUIRY_BUCKET || '';
  const rateSecret = process.env.CONTACT_RATE_LIMIT_SECRET || '';
  const resendKey = process.env.RESEND_API_KEY || '';
  const from = process.env.CONTACT_FROM_EMAIL || '';
  const to = process.env.CONTACT_NOTIFICATION_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';
  const ready = /^https:\/\/[^/]+$/i.test(url) && Boolean(key) && rateSecret.length >= 32;
  const attachmentsConfigured = ready && /^[a-zA-Z0-9_-]+$/.test(bucket);

  /** @param {string} path @param {RequestInit} [options] */
  async function supabase(path, options = {}) {
    return fetch(`${url}${path}`, {
      ...options,
      headers: {
        apikey: key,
        ...(key.startsWith('sb_secret_') ? {} : { Authorization: `Bearer ${key}` }),
        ...options.headers,
      },
      cache: 'no-store',
      signal: timeout(),
    });
  }

  /** @param {string} name @param {object} payload */
  async function rpc(name, payload) {
    const response = await supabase(`/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Contact database request failed');
    return response.json();
  }

  async function attachmentsEnabled() {
    if (!attachmentsConfigured) return false;
    try {
      const response = await supabase(`/storage/v1/bucket/${encodeURIComponent(bucket)}`);
      return response.ok && (await response.json()).public === false;
    } catch {
      return false;
    }
  }

  /** @param {string} address @param {string} subject @param {string} text @param {string} id */
  async function email(address, subject, text, id) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': id },
      body: JSON.stringify({ from, to: [address], subject, text }),
      signal: timeout(),
    });
    if (!response.ok) throw new Error('Contact email delivery failed');
  }

  return {
    ready,
    rateSecret,
    trustedIpHeader: process.env.CONTACT_TRUSTED_IP_HEADER || '',
    allowedOrigin: process.env.NEXT_PUBLIC_SITE_URL,
    attachmentsConfigured,
    attachmentsEnabled,
    /** @param {string} visitor @param {number} limit */
    rate: (visitor, limit) => rpc('consume_contact_rate_limit', { p_visitor: visitor, p_limit: limit }),
    /** @param {string} fingerprint @param {object} details @param {string} version @param {object|null} attachment */
    store: (fingerprint, details, version, attachment) => rpc('record_contact_enquiry', {
      p_fingerprint: fingerprint, p_details: details, p_consent_version: version, p_attachment: attachment,
    }),
    /** @param {string} path @param {NonNullable<Awaited<ReturnType<typeof import('./attachment.mjs').validateAttachment>>>} file */
    async upload(path, file) {
      const response = await supabase(`/storage/v1/object/${encodeURIComponent(bucket)}/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': file.type, 'x-upsert': 'false' },
        body: new Uint8Array(file.bytes),
      });
      if (!response.ok) throw new Error('Contact attachment upload failed');
    },
    /** @param {string} path */
    async remove(path) {
      const response = await supabase(`/storage/v1/object/${encodeURIComponent(bucket)}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prefixes: [path] }),
      });
      if (!response.ok) throw new Error('Contact attachment cleanup failed');
    },
    /** @param {string} id @param {{ name: string; email: string; category: string }} enquiry */
    async notify(id, enquiry) {
      if (!resendKey || !from) return;

      const messages = [email(
        enquiry.email,
        'We received your SEBS Labs enquiry',
        'Thank you for reaching out. Our team has received your enquiry and will be in touch.',
        `contact-confirmation/${id}`,
      )];
      if (to) messages.push(email(
        to,
        'New SEBS Labs enquiry',
        `A new ${enquiry.category} submission from ${enquiry.name} (${enquiry.email}) has been saved. Reference: ${id}. Review the submission in the private enquiry database.`,
        `contact-notification/${id}`,
      ));
      const results = await Promise.allSettled(messages);
      if (results.some(result => result.status === 'rejected')) console.error('Contact email delivery failed.');
    },
  };
}
