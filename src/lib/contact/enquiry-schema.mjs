import { z } from 'zod';

import { budgets, categories, services, timelines } from './enquiry-options.mjs';

export * from './enquiry-options.mjs';

const clean = (/** @type {string} */ value) => value
  .normalize('NFC')
  .replace(/\r\n?/g, '\n')
  .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
  .trim();

const text = (/** @type {number} */ max, min = 0, message = 'This field is required.') =>
  z.string().transform(clean).pipe(z.string().min(min, message).max(max, `Use ${max} characters or fewer.`));

export const enquirySchema = z.object({
  name: text(100, 2, 'Enter your full name.'),
  email: text(254, 1, 'Enter your work email.').pipe(z.email('Enter a valid email address.')).transform(value => value.toLowerCase()),
  company: text(150),
  phone: text(32).refine(value => !value || /^\+[1-9][\d ().-]*$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, '')), 'Include a valid country code, for example +94.'),
  country: text(100),
  services: z.array(z.enum(services)).max(services.length).transform(values => [...new Set(values)].sort()),
  currency: z.enum(['LKR', 'USD']),
  budget: text(50),
  timeline: z.union([z.literal(''), z.enum(timelines)]),
  requirements: text(5000, 10, 'Describe your project in at least 10 characters.'),
  category: z.enum(categories),
  consent: z.literal(true, { error: 'Please confirm your consent to continue.' }),
}).refine(({ currency, budget }) => !budget || budgets[currency].includes(budget), {
  path: ['budget'],
  message: 'Choose a budget in the selected currency.',
});

/** @param {FormData} form */
export function readEnquiryFields(form) {
  return {
    name: form.get('name') ?? '',
    email: form.get('email') ?? '',
    company: form.get('company') ?? '',
    phone: form.get('phone') ?? '',
    country: form.get('country') ?? '',
    services: form.getAll('services'),
    currency: form.get('currency') ?? 'LKR',
    budget: form.get('budget') ?? '',
    timeline: form.get('timeline') ?? '',
    requirements: form.get('requirements') ?? '',
    category: form.get('category') ?? categories[0],
    consent: form.get('consent') === 'on',
  };
}
