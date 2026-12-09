import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import './homepage.css';
import { siteConfig } from '@/config/site';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const anton = localFont({
  src: './fonts/Anton-Regular.ttf',
  variable: '--font-anton',
  weight: '400',
  display: 'swap',
  preload: false,
});

const barlowCondensed = localFont({
  src: './fonts/BarlowCondensed-Bold.ttf',
  variable: '--font-barlow-condensed',
  weight: '700',
  display: 'swap',
});

const oswald = localFont({
  src: './fonts/Oswald-Variable.ttf',
  variable: '--font-oswald',
  weight: '200 700',
  display: 'swap',
  preload: false,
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
    <html lang="en" className={`${inter.variable} ${anton.variable} ${barlowCondensed.variable} ${oswald.variable}`}>
      <body className="min-h-screen bg-background text-white">
        {children}
      </body>
    </html>
  );
}
