import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const read = (file) => fs.readFileSync(path.resolve(file), 'utf8');

test('global CSS owns the enterprise palette and exposes it to Tailwind', () => {
  const globals = read('src/app/globals.css');

  for (const hex of ['#000000', '#080808', '#111111', '#161616', '#FFFFFF', '#A1A1AA', '#71717A', '#DCFF50', '#7C3AED', '#262626']) {
    assert.ok(globals.includes(hex), `Expected global CSS to contain ${hex}`);
  }
  assert.match(globals, /--color-border-purple:\s*var\(--enterprise-purple-border\)/);
});

test('the global layout and typography lab use locally hosted Geist', () => {
  const layout = read('src/app/layout.tsx');
  assert.match(layout, /Geist-Latin\.woff2/);
  assert.match(layout, /className=\{geist\.variable\}/);
  assert.ok(fs.existsSync('src/app/fonts/geist/Geist-Latin.woff2'));
  assert.ok(fs.existsSync('src/app/fonts/geist/OFL.txt'));

  const lab = read('src/app/lab/typography/page.tsx');
  assert.match(lab, /Geist type study/);
  assert.doesNotMatch(lab, /next\/font|font-poppins/);
});

test('enterprise navigation sends Build With Us to the Contact page', () => {
  const nav = read('src/components/layout/EnterpriseNav.tsx');
  for (const label of ['SEBS LABS', 'Home', 'About', 'Services', 'Contact', 'Build With Us']) {
    assert.ok(nav.includes(label), `Missing nav item ${label}`);
  }
  assert.match(nav, /href="\/contact"\s+measure="build_with_us"/);
  assert.match(nav, /aria-expanded=\{isOpen\}/);
  assert.match(nav, /label: 'Insights', href: '\/insights'/);
  assert.doesNotMatch(nav, /label: '(Products|Solutions|Industries|Careers)'/);
  assert.ok(fs.existsSync('src/app/careers/page.tsx'));
  assert.ok(fs.existsSync('src/app/insights/page.tsx'));
});

test('the enterprise hero uses the approved copy, working anchors and no animated objects', () => {
  const hero = read('src/components/sections/HeroSection.tsx');
  for (const copy of [
    'YOUR TECHNOLOGY PARTNER',
    'Technology drives growth',
    'Intelligent software, AI and infrastructure for every business.',
    'Build With Us',
    'Explore Services',
  ]) {
    assert.ok(hero.replace(/\s+/g, ' ').includes(copy), `Missing hero copy ${copy}`);
  }
  assert.match(hero, /href="\/contact"\s+measure="build_with_us"/);
  assert.match(hero, /href="#services"/);
  assert.doesNotMatch(hero, /SolarSystem|Starfield|RobotScene|gsap|use client/);
});
