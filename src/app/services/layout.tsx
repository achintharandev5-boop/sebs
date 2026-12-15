import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/sections/SiteFooter';
import './services.css';

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <>{children}<SiteFooter homePath="/" topHref="#main-content" /></>;
}
