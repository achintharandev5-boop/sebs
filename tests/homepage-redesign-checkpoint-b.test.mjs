import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const read = (file) => fs.readFileSync(path.resolve(file), 'utf8');

test('Checkpoint B includes the six approved industries and each solution capability set', () => {
  const content = read('src/config/homepage-checkpoint-b.ts');
  const required = [
    'Banking & Finance',
    'Healthcare',
    'Logistics & Transportation',
    'Manufacturing',
    'Government',
    'Education',
    'Financial software',
    'Patient management systems',
    'Fleet management',
    'Production monitoring',
    'Digital public services',
    'Student management systems',
  ];

  for (const value of required) {
    assert.ok(content.includes(value), `Expected Checkpoint B content: ${value}`);
  }
});

test('Checkpoint B technology groups include the owner-approved technologies and local SVG assets', () => {
  const content = read('src/config/homepage-checkpoint-b.ts');
  const component = read('src/components/sections/TechnologyEcosystemSection.tsx');
  const logos = [
    'react.svg',
    'nextjs.svg',
    'typescript.svg',
    'tailwindcss.svg',
    'nodejs.svg',
    'python.svg',
    'java.svg',
    'postgresql.svg',
    'openai.svg',
    'deepseek.svg',
    'langchain.svg',
    'n8n.svg',
    'aws.svg',
    'microsoft-azure.svg',
    'docker.svg',
    'kubernetes.svg',
  ];

  for (const logo of logos) {
    assert.ok(content.includes(logo), `Expected local technology icon: ${logo}`);
    const asset = read(`public/images/technology/${logo}`);
    assert.match(asset, /<svg\b/);
    assert.doesNotMatch(asset, /<script|onload=|javascript:/i);
  }

  assert.match(component, /\/images\/technology\/\$\{technology\.logo\}/);
  assert.match(component, /does not imply official partnerships or certifications/);
});

test('Checkpoint B product concepts make status uncertainty and native details actions explicit', () => {
  const content = read('src/config/homepage-checkpoint-b.ts');
  const component = read('src/components/sections/ProductsShowcaseSection.tsx');
  const page = read('src/app/page.tsx');

  assert.match(content, /Development status and public availability are unconfirmed/);
  assert.match(content, /does not represent licensed broker status, insurer partnerships/);
  assert.match(component, /<details className="products-b__details">/);
  assert.match(component, /<summary aria-controls=/);
  assert.match(component, /href="#consultation"/);
  assert.doesNotMatch(page, /ProductsShowcaseSection/);
});

test('Portfolio follows Services and precedes Testimonials and Consultation', () => {
  const page = read('src/app/page.tsx');

  assert.match(page, /<ServicesShowcaseSection \/>\s*<TechnologyEcosystem \/>\s*<PortfolioSection \/>\s*<TestimonialsSection \/>\s*<ConsultationSection \/>/);
  assert.doesNotMatch(page, /SelectedWorkSection|IndustriesSection|TechnologyEcosystemSection|ProductsShowcaseSection|ProcessSection|FAQSection/);
  assert.doesNotMatch(read('src/components/layout/EnterpriseNav.tsx'), /#(?:products|process|faq)\b/);
});

test('Checkpoint B technology network stays SVG-based and honors reduced motion', () => {
  const network = read('src/components/sections/TechnologyNetwork.tsx');
  const styles = read('src/styles/homepage-checkpoint-b.css');

  assert.match(network, /<svg viewBox=/);
  assert.match(network, /onPointerMove=\{handlePointerMove\}/);
  assert.doesNotMatch(network, /Canvas|@react-three\/fiber|three/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
});
