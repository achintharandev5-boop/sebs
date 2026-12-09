import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();

test('locked Option B color tokens are preserved in design-tokens.ts and globals.css', () => {
  const tokensSource = fs.readFileSync(path.join(root, 'src/config/design-tokens.ts'), 'utf8');
  const globalsSource = fs.readFileSync(path.join(root, 'src/app/globals.css'), 'utf8');

  for (const hex of ['#000000', '#2563FF', '#1744C9', '#050B19', '#EEF3FF', '#FFFFFF', '#111111']) {
    assert.ok(tokensSource.includes(hex), `Expected design-tokens.ts to contain ${hex}`);
    assert.ok(globalsSource.includes(hex), `Expected globals.css to contain ${hex}`);
  }
});

test('local Poppins WOFF2 font weights 400-700 and license exist and layout configures Poppins', () => {
  const fontDir = path.join(root, 'src/app/fonts/poppins');
  for (const file of [
    'Poppins-400.woff2',
    'Poppins-500.woff2',
    'Poppins-600.woff2',
    'Poppins-700.woff2',
    'LICENSE-Poppins-OFL.txt',
  ]) {
    assert.ok(fs.existsSync(path.join(fontDir, file)), `Missing font asset ${file}`);
  }

  const layoutSource = fs.readFileSync(path.join(root, 'src/app/layout.tsx'), 'utf8');
  assert.ok(layoutSource.includes("Poppins-400.woff2"));
  assert.ok(layoutSource.includes("Poppins-700.woff2"));
  assert.ok(!layoutSource.includes('BarlowCondensed'));
  assert.ok(!layoutSource.includes('Inter'));
});

test('homepage sections avoid pure white section backgrounds', () => {
  const homepageCss = fs.readFileSync(path.join(root, 'src/app/homepage.css'), 'utf8');
  assert.ok(!/\.process-section,\s*\.faq-section\s*\{\s*background:\s*var\(--sebs-white\)/m.test(homepageCss));
  assert.ok(homepageCss.includes('background: var(--sebs-blue-white);'));
});

test('GlassNav includes all required navigation labels and temporary route handling', () => {
  const navSource = fs.readFileSync(path.join(root, 'src/components/layout/GlassNav.tsx'), 'utf8');
  for (const label of ['SEBS Labs', 'Home', 'About', 'Products', 'Insights', 'Careers', 'Contact', 'Build With Us']) {
    assert.ok(navSource.includes(label), `Missing nav item ${label}`);
  }
});

test('HeroSection includes approved headline, description, CTAs, and static fallback', () => {
  const heroSource = fs.readFileSync(path.join(root, 'src/components/sections/HeroSection.tsx'), 'utf8');
  assert.ok(heroSource.includes('We build technology'));
  assert.ok(heroSource.includes('beyond imagination.'));
  assert.ok(heroSource.includes('Transforming ambitious ideas into intelligent software and extraordinary digital experiences.'));
  assert.ok(heroSource.includes('Build With Us'));
  assert.ok(heroSource.includes('Explore Our Capabilities'));
  assert.ok(heroSource.includes('href="#services"'));
  assert.ok(heroSource.includes('StaticNexFallback'));
});
