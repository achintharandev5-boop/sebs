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
  applicationName: siteConfig.brandName,
  title: {
    default: homeTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  icons: {
    icon: [
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  description: homeDescription,
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: 'website',
    locale,
    title: homeTitle,
    description: homeDescription,
    siteName: siteConfig.brandName,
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
