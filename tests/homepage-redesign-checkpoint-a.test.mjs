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

  assert.match(services, /aria-expanded=\{isExpanded\}/);
  assert.match(services, /aria-controls=\{panelId\}/);
  assert.match(services, /onKeyDown=\{/);
  assert.match(work, /aria-labelledby=/);
  assert.match(work, /Concept project/);
});
