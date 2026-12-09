import assert from 'node:assert/strict';
import test from 'node:test';
import {
  capabilities,
  faqs,
  homepageServiceRows,
  processSteps,
  projects,
  services,
  technologies,
} from '../src/config/homepage-content.mjs';

test('service list groups every approved service into six numbered categories', () => {
  assert.equal(services.length, 6);
  assert.deepEqual(services.map((service) => service.number), ['01', '02', '03', '04', '05', '06']);
  assert.equal(services.flatMap((service) => service.includes).length, 14);
});

test('homepage service overview uses the eight approved rows and retains detailed offerings', () => {
  assert.deepEqual(
    homepageServiceRows.map((service) => service.title),
    [
      'SOFTWARE DEVELOPMENT',
      'WEBSITE DEVELOPMENT',
      'MOBILE APPLICATIONS',
      'AI & AUTOMATION',
      'CLOUD & INFRASTRUCTURE',
      'CYBERSECURITY',
      'IT SUPPORT',
      'TECHNOLOGY CONSULTING',
    ],
  );
  assert.deepEqual(homepageServiceRows.map((service) => service.number), [
    '01', '02', '03', '04', '05', '06', '07', '08',
  ]);
  assert.ok(homepageServiceRows.every((service) => service.description.length > 0));
  const detailedOfferings = services.flatMap((service) => service.includes);
  assert.ok(detailedOfferings.includes('SaaS development'));
  assert.ok(detailedOfferings.includes('Cloud and DevOps'));
});

test('portfolio examples are labeled concepts and have no claimed clients or results', () => {
  assert.equal(projects.length, 4);
  assert.ok(projects.every((project) => project.label === 'Concept project'));
  assert.ok(projects.every((project) => project.description.length > 0));
  assert.ok(projects.every((project) => !('client' in project) && !('results' in project) && !('date' in project)));
});

test('capabilities and process use statements instead of unverified numerical claims', () => {
  assert.deepEqual(capabilities.map((item) => item.title), ['Software.', 'Intelligence.', 'Infrastructure.']);
  assert.deepEqual(processSteps.map((step) => step.number), ['01', '02', '03', '04']);
  assert.ok(capabilities.every((item) => item.description.length > 0));
});

test('technology names and FAQ cover the requested homepage content', () => {
  assert.deepEqual(technologies, [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Python',
    'PostgreSQL', 'AWS', 'Microsoft Azure', 'Docker', 'Three.js',
  ]);
  assert.equal(faqs.length, 7);
  assert.ok(faqs.every((item) => item.question && item.answer));
});
