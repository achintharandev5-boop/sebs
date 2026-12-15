export const industries = [
  {
    id: 'banking-finance',
    title: 'Banking & Finance',
    description:
      'Build secure financial workflows and digital platforms around the needs of customers and teams.',
    capabilities: [
      'Financial software',
      'Workflow automation',
      'Secure digital platforms',
    ],
    action: 'Discuss finance technology',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Connect patient services and administrative work through considered digital experiences.',
    capabilities: [
      'Patient management systems',
      'Appointment platforms',
      'Healthcare automation',
    ],
    action: 'Discuss healthcare technology',
  },
  {
    id: 'logistics',
    title: 'Logistics & Transportation',
    description:
      'Bring fleet, delivery and operational information into clearer workflows.',
    capabilities: [
      'Fleet management',
      'Delivery management',
      'Operational intelligence',
    ],
    action: 'Discuss logistics technology',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description:
      'Support production teams with connected information and practical process tools.',
    capabilities: [
      'Inventory management',
      'Process automation',
      'Production monitoring',
    ],
    action: 'Discuss manufacturing technology',
  },
  {
    id: 'government',
    title: 'Government',
    description:
      'Make public-service and document workflows easier to access and manage.',
    capabilities: [
      'Digital public services',
      'Document management',
      'Secure information systems',
    ],
    action: 'Discuss public-sector technology',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Bring learning experiences and essential academic administration into one connected flow.',
    capabilities: [
      'Learning platforms',
      'Student management systems',
      'Administrative automation',
    ],
    action: 'Discuss education technology',
  },
] as const;

export const technologyGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    technologies: [
      { name: 'React', logo: 'react.svg' },
      { name: 'Next.js', logo: 'nextjs.svg' },
      { name: 'TypeScript', logo: 'typescript.svg' },
      { name: 'Tailwind CSS', logo: 'tailwindcss.svg' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    technologies: [
      { name: 'Node.js', logo: 'nodejs.svg' },
      { name: 'Python', logo: 'python.svg' },
      { name: 'Java', logo: 'java.svg' },
      { name: 'PostgreSQL', logo: 'postgresql.svg' },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & automation',
    technologies: [
      { name: 'OpenAI', logo: 'openai.svg' },
      { name: 'DeepSeek', logo: 'deepseek.svg' },
      { name: 'LangChain', logo: 'langchain.svg' },
      { name: 'n8n', logo: 'n8n.svg' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & infrastructure',
    technologies: [
      { name: 'AWS', logo: 'aws.svg' },
      { name: 'Microsoft Azure', logo: 'microsoft-azure.svg' },
      { name: 'Docker', logo: 'docker.svg' },
      { name: 'Kubernetes', logo: 'kubernetes.svg' },
    ],
  },
] as const;

export const products = [
  {
    id: 'whatsflow-ai',
    name: 'WhatsFlow AI',
    category: 'AI-powered WhatsApp automation and CRM',
    description:
      'A product concept for bringing AI-assisted conversations and customer workflows into a unified workspace.',
    capabilities: [
      'AI-powered conversations',
      'Unified customer inbox',
      'Workflow automation',
      'Campaign management',
      'Customer relationship management',
    ],
    status: 'Development status and public availability are unconfirmed.',
    disclosure:
      'This is an illustrative interface concept, not a verified product screenshot or confirmation of a public release.',
  },
  {
    id: 'insubuddy',
    name: 'InsuBuddy',
    category: 'Intelligent insurance comparison platform',
    description:
      'An intended product concept for exploring insurance options and supporting the policy journey.',
    capabilities: [
      'Insurance comparison',
      'AI-assisted insurance guidance',
      'Personalized quotation discovery',
      'Policy management',
      'Renewal assistance',
    ],
    status: 'Development status and public availability are unconfirmed.',
    disclosure:
      'This is an illustrative interface concept only. It does not represent licensed broker status, insurer partnerships, or live quotations and purchases.',
  },
] as const;
