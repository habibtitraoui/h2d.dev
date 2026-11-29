'use client';

import type { ReactNode } from 'react';
import { LanguageProvider, useI18n } from './i18n';
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';

function SkipLink() {
  const { t } = useI18n();
  return <a className="skip-link" href="#main">{t('nav.skip')}</a>;
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </LanguageProvider>
  );
}
