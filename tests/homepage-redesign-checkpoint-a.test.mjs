import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

test('Homepage service catalog includes the four approved categories and their offerings', () => {
  const source = fs.readFileSync(
    path.resolve('src/config/homepage-redesign.ts'),
    'utf8',
  );
  const required = [
    'Software Engineering',
    'Digital Experiences',
    'Artificial Intelligence',
    'Infrastructure & Consulting',
    'Custom Software Development',
    'Web Application Development',
    'SaaS Development',
    'API & System Integration',
    'Website Development',
    'Mobile Application Development',
    'UI/UX Design',
    'Digital Product Development',
    'AI Automation',
    'AI Agents',
    'Intelligent Business Workflows',
    'AI Integration',
    'Cloud & DevOps',
    'Networking & Infrastructure',
    'Hardware Solutions',
    'Cybersecurity',
    'Technology Consulting',
    'Maintenance & IT Support',
  ];

  for (const title of required) {
    assert.match(source, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('Checkpoint A homepage composition replaces legacy company, work, and services sections', () => {
  const page = fs.readFileSync(path.resolve('src/app/page.tsx'), 'utf8');

  assert.ok(page.includes('<AboutSection />'));
  assert.ok(page.includes('<ServicesShowcaseSection />'));
  assert.ok(!page.includes('<SelectedWorkSection />'));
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

  assert.match(services, /service\.capabilities\.map/);
  assert.match(services, /href=\{`\/services#\$\{service\.id\}`\}/);
  assert.match(services, /href=\{servicePath\(detail\.slug\)\}/);
  assert.doesNotMatch(services, /aria-expanded|ServicePreviewScene|WebGL/);
  assert.match(work, /aria-labelledby=/);
  assert.match(work, /item\.classification/);
  assert.doesNotMatch(work, /item\.status/);
  assert.equal(
    [...content.matchAll(/^\s+classification: 'Concept project',$/gm)].length,
    4,
  );
  assert.doesNotMatch(content, /status: 'Illustrative concept'/);
});

test('About uses the enterprise editorial statement without WebGL', () => {
  const aboutMotion = fs.readFileSync(path.resolve('src/components/sections/editorial-motion.ts'), 'utf8');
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

  assert.match(about, /label="About SEBS Labs"/);
  assert.doesNotMatch(about, /Engineering intelligent solutions|enterprise-about__label/);
  assert.ok(about.includes('SEBS Labs brings together software engineering, artificial intelligence and technology infrastructure to help enterprises solve complex challenges, unlock new opportunities and build a smarter future.'));
  assert.ok(about.includes('LEARN MORE ABOUT SEBS LABS'));
  assert.match(about, /<Link\b[^>]*href="\/about"/);
  assert.doesNotMatch(about, /AboutSculpture|WebGLErrorBoundary|useWebGLSupport|<Canvas|about-v4__visual/);
  assert.match(about, /<EditorialReveal sectionId="about"/);
  assert.match(aboutMotion, /scrub: true/);
  assert.match(aboutMotion, /prefers-reduced-motion: no-preference/);
  assert.doesNotMatch(services, /services-v4__preview-stage/);
  assert.ok(work.includes('A selection of our work, built to solve real business challenges.'));
  assert.doesNotMatch(work, /Concept projects \(4\)|Internal products \(below\)|pending owner verification/);
});
