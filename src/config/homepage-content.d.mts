export interface ServiceCategory {
  number: string;
  title: string;
  description: string;
  includes: readonly string[];
}

export interface HomepageServiceRow {
  number: string;
  title: string;
  description: string;
}

export interface ConceptProject {
  id: string;
  name: string;
  category: string;
  label: 'Concept project';
  description: string;
  visual: 'clinic' | 'assistant' | 'field' | 'operations';
}

export interface Capability {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const services: readonly ServiceCategory[];
export const homepageServiceRows: readonly HomepageServiceRow[];
export const projects: readonly ConceptProject[];
export const capabilities: readonly Capability[];
export const processSteps: readonly ProcessStep[];
export const technologies: readonly string[];
export const faqs: readonly FAQ[];
