import { productionOrigin } from './seo-origin.mjs';

export const siteConfig = {
  brandName: 'SEBS Labs',
  alternateNames: ['SEBS', 'SEBS LABS'],
  companyProfile: 'https://techbehemoths.com/company/sebs',
  legalName: 'SEBS (Private) Limited',
  name: 'SEBS LABS',
  fullName: 'SEBS LABS',
  tagline: 'Building what\'s next.',
  description: 'We design and build digital products, software and AI for ambitious teams.',
  url: productionOrigin,
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+94 70 687 6719',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '',
    officeAddress: process.env.NEXT_PUBLIC_CONTACT_OFFICE_ADDRESS || '',
    businessHours: process.env.NEXT_PUBLIC_CONTACT_BUSINESS_HOURS || '',
  },
  calendly: {
    url: process.env.NEXT_PUBLIC_CALENDLY_URL || '',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/sebslabs/',
    facebook: 'https://www.facebook.com/profile.php?id=61584487451279',
    instagram: 'https://www.instagram.com/sebslabs_/',
    x: 'https://x.com/sebs_labs',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#consultation' },
  ],
} as const;
