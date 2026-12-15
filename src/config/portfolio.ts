import { products } from './homepage-checkpoint-b';
import { selectedWorkItems } from './homepage-redesign';

export interface PortfolioProject {
  id: string;
  name: string;
  summary?: string;
  description: string;
  classification?: 'Completed client project' | 'Internal product' | 'In development' | 'Concept project' | 'Product concept';
  category: string;
  image: { src: string; alt: string };
  details?: string;
  highlights: readonly string[];
}

const featuredProjects: PortfolioProject[] = [
  {
    id: 'travel-deen',
    name: 'Travel Deen',
    category: 'Travel & Tourism / Web Development',
    description: 'A modern digital travel experience designed to help users discover destinations and explore travel opportunities.',
    image: {
      src: '/images/portfolio/travel-deen.webp',
      alt: 'Travel Deen vehicle search and Sri Lanka destination guide with a train crossing the Nine Arch Bridge',
    },
    highlights: ['Self-drive and chauffeured vehicles', 'Airport transfers', 'Tours and wildlife safaris'],
  },
  {
    id: 'insubuddy',
    name: 'InsuBuddy',
    category: 'InsurTech / Web Application',
    description: 'An intelligent insurance comparison platform designed to simplify insurance discovery, policy comparison and customer assistance.',
    image: {
      src: '/images/portfolio/insubuddy.webp',
      alt: 'InsuBuddy insurance assistant homepage with a question box and six illustrated insurance guides',
    },
    highlights: ['Conversational insurance guidance', 'Policy discovery and comparison'],
    details: 'Policy comparison is a planned capability. Public availability is unconfirmed.',
  },
];

const productProjects: PortfolioProject[] = products
  .filter(({ id }) => !featuredProjects.some((project) => project.id === id))
  .map((item) => ({
    ...item,
    summary: item.id === 'whatsflow-ai' ? 'AI-assisted WhatsApp conversations and customer workflows in one workspace.' : item.description,
    classification: 'Product concept',
    image: {
      src: `/images/portfolio/${item.id}.webp`,
      alt: `${item.name} illustrative interface concept`,
    },
    details: `${item.status} ${item.disclosure}`,
    highlights: item.capabilities,
  }));

const portfolioConcepts: PortfolioProject[] = selectedWorkItems
  .filter(({ id }) => id === 'clinic-booking' || id === 'operations-platform')
  .map((item) => ({
    ...item,
    summary: item.id === 'operations-platform'
      ? 'An operations workspace concept for inventory, approvals, and live telemetry.'
      : 'An appointment scheduling and mobile check-in concept for healthcare practices.',
    image: {
      src: `/images/portfolio/${item.id === 'operations-platform' ? 'connected-operations' : item.id}.webp`,
      alt: `${item.name} illustrative interface concept`,
    },
  }));

export const portfolioProjects: readonly PortfolioProject[] = [...featuredProjects, ...productProjects, ...portfolioConcepts];
