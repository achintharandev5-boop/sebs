import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const source = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('the global NEX launcher keeps conversation and streaming modules behind first open', () => {
  const provider = source('src/components/chatbot/ChatbotProvider.tsx');
  const conversation = source('src/components/chatbot/ChatbotConversation.tsx');
  assert.match(provider, /dynamic\(\s*\(\) => import\('\.\/ChatbotConversation'\)/);
  assert.match(provider, /visited && <ChatbotConversation/);
  assert.match(provider, /import \{ ChatbotToggle \} from '\.\/ChatbotToggle'/);
  assert.doesNotMatch(provider, /fetch\(|contract\.mjs|react-markdown|ChatbotPanel/);
  assert.match(conversation, /fetch\('\/api\/chat'/);
});

test('hero text stays visible before hydration and editorial animation is optional', () => {
  const styles = source('src/styles/enterprise.css');
  assert.match(styles, /\.enterprise-hero__content > :not\(\.enterprise-hero__title\)/);
  for (const path of ['src/components/sections/AboutSection.tsx', 'src/app/about/AboutIntro.tsx']) {
    const component = source(path);
    assert.doesNotMatch(component, /use client|from 'gsap/);
    assert.match(component, /<EditorialReveal/);
    assert.match(component, /enterprise-about__statement/);
  }
  const loader = source('src/components/sections/EditorialReveal.tsx');
  assert.match(loader, /IntersectionObserver/);
  assert.match(loader, /import\('\.\/editorial-motion'\)/);
});

test('ecosystem transfer assets stay smaller than the approved originals', () => {
  const directory = new URL('../public/images/ecosystem/', import.meta.url);
  const originals = readdirSync(directory).filter(file => file.endsWith('.png'));
  assert.equal(originals.length, 14);
  for (const original of originals) {
    const webp = original.replace('.png', '.webp');
    assert.ok(statSync(new URL(webp, directory)).size < statSync(new URL(original, directory)).size, webp);
  }
});

test('contact calendar uses Cal.com inline booking and retains page metadata', () => {
  const embed = source('src/components/contact/CalBookingEmbed.tsx');
  const page = source('src/app/contact/page.tsx');
  assert.match(embed, /@calcom\/embed-react/);
  assert.match(embed, /calLink="sebslabs\/30min"/);
  assert.match(embed, /namespace="30min"/);
  assert.match(embed, /useSlotsViewOnSmallScreen: 'true'/);
  assert.match(embed, /hideEventTypeDetails: false/);
  assert.match(embed, /layout: 'month_view'/);
  assert.match(embed, /theme: 'dark'/);
  assert.match(page, /<CalBookingEmbed \/>/);
  assert.match(page, /metadata = pageMetadata\(\{ path: '\/contact', title, description \}\)/);
  assert.match(page, /<JsonLd graph=\{pageGraph\('\/contact', 'Contact SEBS Labs', 'ContactPage'\)\} \/>/);
  assert.doesNotMatch(page, /ContactForm|enquiry-form|CopyPromptButton|contact#enquiry/);
});
