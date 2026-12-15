import { approvedTestimonials, type ClientTestimonial } from '@/config/testimonials';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import '@/styles/testimonials.css';

const developmentTestimonials: readonly ClientTestimonial[] = [
  {
    id: 'preview-1',
    heading: 'Testimonial layout preview',
    quote: 'This space is reserved for approved customer feedback. The preview shows how a short quote and its attribution will look in the carousel.',
    name: 'Customer name placeholder',
    designation: 'Job title',
    company: 'Company',
  },
  {
    id: 'preview-2',
    heading: 'Customer feedback preview',
    quote: 'An approved testimonial will appear here once a customer has signed off on their quote, name, and company details.',
    name: 'Customer name placeholder',
    designation: 'Job title',
    company: 'Company',
  },
  {
    id: 'preview-3',
    heading: 'Attribution layout preview',
    quote: 'This example is only for reviewing card spacing, typography, and carousel behavior in development.',
    name: 'Customer name placeholder',
    designation: 'Job title',
    company: 'Company',
  },
];

export function TestimonialsSection() {
  const preview = process.env.NODE_ENV === 'development' && approvedTestimonials.length === 0;
  const testimonials = preview ? developmentTestimonials : approvedTestimonials;
  if (testimonials.length === 0) return null;

  return <TestimonialsCarousel testimonials={testimonials} preview={preview} />;
}
