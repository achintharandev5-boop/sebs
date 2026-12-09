export const siteConfig = {
  name: 'SEBS Labs',
  fullName: 'SEBS Labs',
  tagline: 'Building what\'s next.',
  description: 'We design and build digital products, software and AI for ambitious teams.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '',
  },
  calendly: {
    url: process.env.NEXT_PUBLIC_CALENDLY_URL || '',
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#consultation' },
  ],
} as const;
