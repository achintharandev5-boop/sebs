export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  capabilities: readonly string[];
  visualKey:
    | 'software'
    | 'digital'
    | 'ai'
    | 'cloud'
    | 'networking'
    | 'cybersecurity'
    | 'managed'
    | 'consulting';
}

export const serviceCategories: readonly ServiceCategory[] = [
  {
    id: 'software-engineering',
    number: '01',
    title: 'Software Engineering',
    summary: 'Custom software development, web applications and SaaS development.',
    description:
      'Architecting and engineering resilient custom software platforms, multi-tenant SaaS products, and high-throughput web applications tailored to real operational workflows.',
    capabilities: [
      'Custom software development',
      'Web application architecture',
      'Multi-tenant SaaS engineering',
      'API & systems integration',
    ],
    visualKey: 'software',
  },
  {
    id: 'digital-experiences',
    number: '02',
    title: 'Digital Experiences',
    summary: 'Website development and mobile application development.',
    description:
      'Crafting responsive web platforms and native-feel iOS and Android applications that pair refined interaction design with dependable engineering performance.',
    capabilities: [
      'Brand & corporate websites',
      'iOS & Android mobile apps',
      'Interactive 3D & motion UI',
      'Design systems & accessibility',
    ],
    visualKey: 'digital',
  },
  {
    id: 'artificial-intelligence',
    number: '03',
    title: 'Artificial Intelligence',
    summary: 'AI automation and AI agents.',
    description:
      'Designing practical AI agents, intelligent customer workflows, and automated decision pipelines with clear human oversight, evaluation boundaries, and system integration.',
    capabilities: [
      'Autonomous AI agents',
      'Workflow & process automation',
      'Conversational knowledge systems',
      'LLM evaluation & guardrails',
    ],
    visualKey: 'ai',
  },
  {
    id: 'cloud-devops',
    number: '04',
    title: 'Cloud & DevOps',
    summary: 'Cloud infrastructure, deployment and CI/CD.',
    description:
      'Building scalable cloud environments, automated delivery pipelines, and observable infrastructure foundations engineered for predictable growth and uptime.',
    capabilities: [
      'Cloud architecture & migration',
      'CI/CD automation pipelines',
      'Container orchestration',
      'Observability & reliability',
    ],
    visualKey: 'cloud',
  },
  {
    id: 'networking-hardware',
    number: '05',
    title: 'Networking & Hardware',
    summary: 'Networking infrastructure, servers and hardware solutions.',
    description:
      'Delivering dependable on-premise and hybrid networking topologies, server deployments, and integrated business hardware infrastructure.',
    capabilities: [
      'Enterprise network design',
      'Server provisioning & virtualization',
      'Hardware systems integration',
      'Structured connectivity & resilience',
    ],
    visualKey: 'networking',
  },
  {
    id: 'cybersecurity',
    number: '06',
    title: 'Cybersecurity',
    summary: 'Security assessments and protection.',
    description:
      'Hardening software applications, networks, and cloud estates through practical security assessments, access controls, and defense-in-depth architecture.',
    capabilities: [
      'Application & infrastructure audits',
      'Identity & access hardening',
      'Network threat mitigation',
      'Secure engineering practices',
    ],
    visualKey: 'cybersecurity',
  },
  {
    id: 'managed-it-services',
    number: '07',
    title: 'Managed IT Services',
    summary: 'Maintenance and technical support.',
    description:
      'Providing continuous system maintenance, proactive monitoring, scheduled updates, and responsive technical support so critical teams stay uninterrupted.',
    capabilities: [
      'Ongoing software maintenance',
      'Proactive system monitoring',
      'Scheduled patching & updates',
      'Dedicated technical support',
    ],
    visualKey: 'managed',
  },
  {
    id: 'technology-consulting',
    number: '08',
    title: 'Technology Consulting',
    summary: 'Technology strategy and digital transformation.',
    description:
      'Guiding leadership teams from complex operational challenges to clear technical roadmaps, architecture reviews, and pragmatic modernization plans.',
    capabilities: [
      'Digital transformation roadmaps',
      'Technical architecture reviews',
      'Build-vs-buy advisory',
      'AI & automation readiness',
    ],
    visualKey: 'consulting',
  },
] as const;

export interface SelectedWorkItem {
  id: string;
  name: string;
  category: string;
  classification: 'Concept project' | 'Internal product' | 'Completed client project';
  status: string;
  description: string;
  highlights: readonly string[];
  visual: 'clinic' | 'assistant' | 'field' | 'operations';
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
    status: 'Illustrative concept',
    description:
      'An illustrative appointment journey for a neighborhood healthcare practice, focused on clarity, calm scheduling, and zero friction for patients.',
    highlights: ['Self-service scheduling flow', 'Practitioner availability matrix', 'Accessible mobile check-in'],
    visual: 'clinic',
    actionLabel: 'Discuss a web platform',
    actionHref: '#consultation',
    featured: true,
  },
  {
    id: 'ai-assistant',
    name: 'AI service assistant',
    category: 'AI and automation',
    classification: 'Concept project',
    status: 'Illustrative concept',
    description:
      'A conversational support concept combining guided triage with structured context handoff to a human teammate when nuanced judgment is required.',
    highlights: ['Context-aware intent routing', 'Human-in-the-loop escalation', 'Structured summary generation'],
    visual: 'assistant',
    actionLabel: 'Explore AI automation',
    actionHref: '#consultation',
  },
  {
    id: 'field-service',
    name: 'Field service planning',
    category: 'Mobile applications',
    classification: 'Concept project',
    status: 'Illustrative concept',
    description:
      'A mobile-first daily schedule concept engineered for technicians and field teams operating across changing locations and connectivity.',
    highlights: ['Offline-resilient job checklists', 'Dispatch route sequencing', 'Real-time completion sign-off'],
    visual: 'field',
    actionLabel: 'Plan a mobile build',
    actionHref: '#consultation',
  },
  {
    id: 'operations-platform',
    name: 'Connected operations',
    category: 'Enterprise software',
    classification: 'Concept project',
    status: 'Illustrative concept',
    description:
      'A unified operations workspace concept connecting inventory, approvals, and live telemetry across previously siloed internal business systems.',
    highlights: ['Unified operational telemetry', 'Role-scoped workflow approvals', 'Cross-system API bridge'],
    visual: 'operations',
    actionLabel: 'Build custom software',
    actionHref: '#consultation',
    featured: true,
  },
] as const;
