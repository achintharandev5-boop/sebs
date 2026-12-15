export const serviceCategories = [
  {
    id: 'software-engineering',
    number: '01',
    title: 'Software Engineering',
    description: 'Build reliable software tailored to the way your business works.',
    capabilities: [
      'Custom Software Development',
      'Web Application Development',
      'SaaS Development',
      'API & System Integration',
    ],
  },
  {
    id: 'digital-experiences',
    number: '02',
    title: 'Digital Experiences',
    description: 'Create intuitive digital products for the people who use them.',
    capabilities: [
      'Website Development',
      'Mobile Application Development',
      'UI/UX Design',
      'Digital Product Development',
    ],
  },
  {
    id: 'artificial-intelligence',
    number: '03',
    title: 'Artificial Intelligence',
    description: 'Put AI to work in your everyday systems and processes.',
    capabilities: [
      'AI Automation',
      'AI Agents',
      'Intelligent Business Workflows',
      'AI Integration',
    ],
  },
  {
    id: 'infrastructure-security-consulting',
    number: '04',
    title: 'Infrastructure & Consulting',
    description: 'Keep your technology secure, dependable and ready to grow.',
    capabilities: [
      'Cloud & DevOps',
      'Networking & Infrastructure',
      'Hardware Solutions',
      'Cybersecurity',
      'Technology Consulting',
      'Maintenance & IT Support',
    ],
  },
] as const;
export interface SelectedWorkItem {
  id: string;
  name: string;
  category: string;
  classification: 'Concept project' | 'Internal product' | 'Completed client project';
  description: string;
  highlights: readonly string[];
  visual: 'clinic' | 'assistant' | 'field' | 'operations';
  image?: { src: string; alt: string };
  year?: number;
  actionLabel: string;
  actionHref: string;
  featured?: boolean;
}

export const selectedWorkItems: readonly SelectedWorkItem[] = [
  {
    id: 'clinic-booking',
    name: 'Clinic booking',
    category: 'Web platforms',
    classification: 'Concept project',
    description:
      'An illustrative appointment journey for a neighborhood healthcare practice, focused on clarity, calm scheduling, and zero friction for patients.',
    highlights: ['Self-service scheduling flow', 'Practitioner availability matrix', 'Accessible mobile check-in'],
    visual: 'clinic',
    year: 2026,
    actionLabel: 'Discuss a web platform',
    actionHref: '#consultation',
    featured: true,
  },
  {
    id: 'ai-assistant',
    name: 'AI service assistant',
    category: 'AI and automation',
    classification: 'Concept project',
    description:
      'A conversational support concept combining guided triage with structured context handoff to a human teammate when nuanced judgment is required.',
    highlights: ['Context-aware intent routing', 'Human-in-the-loop escalation', 'Structured summary generation'],
    visual: 'assistant',
    year: 2026,
    actionLabel: 'Explore AI automation',
    actionHref: '#consultation',
  },
  {
    id: 'field-service',
    name: 'Field service planning',
    category: 'Mobile applications',
    classification: 'Concept project',
    description:
      'A mobile-first daily schedule concept engineered for technicians and field teams operating across changing locations and connectivity.',
    highlights: ['Offline-resilient job checklists', 'Dispatch route sequencing', 'Real-time completion sign-off'],
    visual: 'field',
    year: 2026,
    actionLabel: 'Plan a mobile build',
    actionHref: '#consultation',
  },
  {
    id: 'operations-platform',
    name: 'Connected operations',
    category: 'Enterprise software',
    classification: 'Concept project',
    description:
      'A unified operations workspace concept connecting inventory, approvals, and live telemetry across previously siloed internal business systems.',
    highlights: ['Unified operational telemetry', 'Role-scoped workflow approvals', 'Cross-system API bridge'],
    visual: 'operations',
    year: 2026,
    actionLabel: 'Build custom software',
    actionHref: '#consultation',
    featured: true,
  },
] as const;
