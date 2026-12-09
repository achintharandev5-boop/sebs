import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

test('Checkpoint A service catalog preserves all eight required categories', () => {
  const source = fs.readFileSync(
    path.resolve('src/config/homepage-redesign.ts'),
    'utf8',
  );
  const required = [
    'Software Engineering',
    'Digital Experiences',
    'Artificial Intelligence',
    'Cloud & DevOps',
    'Networking & Hardware',
    'Cybersecurity',
    'Managed IT Services',
    'Technology Consulting',
  ];

  for (const title of required) {
    assert.match(source, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('Checkpoint A homepage composition replaces legacy company, work, and services sections', () => {
  const page = fs.readFileSync(path.resolve('src/app/page.tsx'), 'utf8');

  assert.ok(page.includes('<AboutSection />'));
  assert.ok(page.includes('<ServicesShowcaseSection />'));
  assert.ok(page.includes('<SelectedWorkSection />'));
  assert.ok(!page.includes('<CompanySection />'));
  assert.ok(!page.includes('<WorkSection />'));
  assert.ok(!page.includes('<ServicesMarquee />'));
});

test('Checkpoint A work and service components expose accessible interaction semantics', () => {
  const services = fs.readFileSync(
    path.resolve('src/components/sections/ServicesShowcaseSection.tsx'),
    'utf8',
  );
  const work = fs.readFileSync(
    path.resolve('src/components/sections/SelectedWorkSection.tsx'),
    'utf8',
  );
  const content = fs.readFileSync(
    path.resolve('src/config/homepage-redesign.ts'),
    'utf8',
  );

  assert.match(services, /aria-expanded=\{isExpanded\}/);
  assert.match(services, /aria-controls=\{panelId\}/);
  assert.match(services, /onKeyDown=\{/);
  assert.match(work, /aria-labelledby=/);
  assert.match(work, /item\.classification/);
  assert.doesNotMatch(work, /item\.status/);
  assert.equal(
    [...content.matchAll(/^\s+classification: 'Concept project',$/gm)].length,
    4,
  );
  assert.doesNotMatch(content, /status: 'Illustrative concept'/);
});

test('Checkpoint A refinement keeps approved About copy and removes service pills and internal work notes', () => {
  const about = fs.readFileSync(
    path.resolve('src/components/sections/AboutSection.tsx'),
    'utf8',
  );
  const services = fs.readFileSync(
    path.resolve('src/components/sections/ServicesShowcaseSection.tsx'),
    'utf8',
  );
  const work = fs.readFileSync(
    path.resolve('src/components/sections/SelectedWorkSection.tsx'),
    'utf8',
  );

  assert.ok(about.includes('SEBS Labs builds intelligent software, AI solutions and resilient digital infrastructure for ambitious businesses worldwide.'));
  assert.ok(about.includes('Based in Sri Lanka, we transform complex business challenges into scalable, reliable technology solutions.'));
  assert.doesNotMatch(about, /about-v4__pillars/);
  assert.doesNotMatch(services, /services-v4__preview-stage/);
  assert.ok(work.includes('Explore selected concepts and digital experiences that demonstrate our approach to solving complex technology challenges.'));
  assert.doesNotMatch(work, /Concept projects \(4\)|Internal products \(below\)|pending owner verification/);
});
