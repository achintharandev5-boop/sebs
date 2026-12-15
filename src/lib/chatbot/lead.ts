import { budgets, categories, enquirySchema, services, timelines } from '../contact/enquiry-schema.mjs';

export { budgets, services, timelines };

export function validateLead(form: FormData) {
  const clean = new FormData();
  for (const field of ['name', 'email', 'company', 'phone', 'currency', 'budget', 'timeline', 'requirements', 'consent']) {
    clean.set(field, String(form.get(field) ?? ''));
  }
  clean.append('services', String(form.get('services') ?? 'Other'));
  clean.set('category', categories[0]);
  clean.set('website', String(form.get('website') ?? ''));
  const result = enquirySchema.safeParse({
    ...Object.fromEntries(clean), country: '', services: clean.getAll('services'), consent: clean.get('consent') === 'on',
  });
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }
  return { details: result.data, body: clean };
}
