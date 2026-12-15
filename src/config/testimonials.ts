export interface ClientTestimonial {
  id: string;
  heading: string;
  quote: string;
  name: string;
  designation: string;
  company: string;
  image?: string;
}

// Add only client-approved quotes, attribution, and optional image paths from public/.
export const approvedTestimonials: readonly ClientTestimonial[] = [];
