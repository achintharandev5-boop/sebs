import '@/styles/motion.css';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import '@/styles/design-system.css';
import '@/styles/enterprise.css';
import '@/styles/depth.css';
import { EnterpriseNav } from '@/components/layout/EnterpriseNav';
import { siteConfig } from '@/config/site';
import { homeDescription, homeTitle, indexing, locale, socialImage } from '@/lib/seo/metadata';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { ChatbotProvider } from '@/components/chatbot/ChatbotProvider';
import { handoff, verifiedChatLinks } from '@/lib/chatbot/knowledge';
import { analyticsConfig, verificationMetadata } from '@/lib/analytics/config.mjs';
import { SiteConsent } from '@/components/analytics/SiteConsent';

const geist = localFont({
  src: './fonts/geist/Geist-Latin.woff2',
  variable: '--font-geist',
  weight: '100 900',
  display: 'swap',
});

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

export const metadata: Metadata = {
  title: {
    default: homeTitle,
    template: `%s | ${siteConfig.name}`,
  },
  icons: {
    icon: [16, 32, 192, 512].map(size => ({
      url: `/favicon-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
    })),
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  description: homeDescription,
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
    locale,
    title: homeTitle,
    description: homeDescription,
    siteName: siteConfig.name,
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: homeDescription,
    images: [socialImage],
  },
  robots: indexing(),
  verification: verificationMetadata(),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const measurement = analyticsConfig();
  return (
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth">
      {/* Browser extensions can add attributes to body before hydration. */}
      <body className="min-h-screen bg-background text-white" suppressHydrationWarning>
        <a className="skip-to-content" href="#main-content">Skip to content</a>
        <MotionProvider>
          <EnterpriseNav />
          {children}
          <ChatbotProvider channels={handoff} allowedLinks={verifiedChatLinks()} />
          <SiteConsent config={measurement ?? {}} />
        </MotionProvider>
      </body>
    </html>
  );
}
