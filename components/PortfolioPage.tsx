'use client';

import { About } from './sections/About';
import { Approach } from './sections/Approach';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { MobileBar } from './sections/MobileBar';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';
import { LanguageProvider, useI18n } from './i18n';
import type { CardProject } from './data/media';

export function PortfolioPage({ projects }: { projects: CardProject[] }) {
  return (
    <LanguageProvider>
      <PageChrome projects={projects} />
    </LanguageProvider>
  );
}

function PageChrome({ projects }: { projects: CardProject[] }) {
  const { t } = useI18n();
  return (
    <>
      <a className="skip-link" href="#main">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="main">
        <Hero projects={projects} />
        <Services />
        <Projects projects={projects} />
        <Approach />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
