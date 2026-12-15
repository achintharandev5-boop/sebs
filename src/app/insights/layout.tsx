import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/sections/SiteFooter';

export default function InsightsLayout({ children }: { children: ReactNode }) {
  return <>{children}<SiteFooter homePath="/" topHref="#main-content" /></>;
}
