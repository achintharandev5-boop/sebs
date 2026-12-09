import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './homepage.css';
import '@/styles/design-system.css';
import '@/styles/glass-nav.css';
import '@/styles/hero.css';
import '@/styles/homepage-redesign.css';
import { siteConfig } from '@/config/site';
import { MotionProvider } from '@/components/providers/MotionProvider';

const poppins = localFont({
  src: [
    { path: './fonts/poppins/Poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/poppins/Poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/poppins/Poppins-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/poppins/Poppins-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'technology',
    'digital transformation',
    'software development',
    'web development',
    'mobile apps',
    'AI automation',
    'cloud solutions',
    'Sri Lanka',
    'global',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-background text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
