'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProjectCard } from '../ProjectCard';
import type { CardProject } from '../data/media';
import { useI18n } from '../i18n';
import { Reveal } from '../ui/Reveal';

/** A short selection on the home page; the complete, filterable index lives at /works. */
export function Projects({ projects }: { projects: CardProject[] }) {
  const { t, lines } = useI18n();
  const title = lines(t('work.title'));
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">{t('work.eyebrow')}</p>
            <h2 id="work-title">{title[0]}<br />{title[1]}</h2>
          </div>
          <p className="lede">{t('work.aside')}</p>
        </div>
        <div className="featured-grid">
          {projects.map((project, index) => (
            /* Only the lead project gets the wide, horizontal card; the rest keep the
               16:10 card media so their screenshots stay legible. */
            <Reveal key={project.slug} index={index}><ProjectCard project={project} featured={index === 0} /></Reveal>
          ))}
        </div>
        <Link className="btn btn-primary works-cta" href="/works">{t('archive.allWorks')} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
