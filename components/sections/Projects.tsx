'use client';

import { useMemo, useState } from 'react';
import { ProjectCard } from '../ProjectCard';
import type { CardProject } from '../data/media';
import type { Category } from '../data/portfolio';
import { useI18n } from '../i18n';
import { Reveal } from '../ui/Reveal';

type Filter = 'all' | Category;

const filters: { id: Filter; key: 'work.all' | 'work.product' | 'work.commerce' | 'work.systems' }[] = [
  { id: 'all', key: 'work.all' },
  { id: 'product', key: 'work.product' },
  { id: 'commerce', key: 'work.commerce' },
  { id: 'systems', key: 'work.systems' },
];

export function Projects({ projects }: { projects: CardProject[] }) {
  const { t, lines } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');

  const { featured, rest } = useMemo(() => {
    const matches = projects.filter((project) => filter === 'all' || project.category === filter);
    return {
      featured: matches.filter((project) => project.featured),
      rest: matches.filter((project) => !project.featured),
    };
  }, [filter, projects]);

  const total = featured.length + rest.length;
  const title = lines(t('work.title'));

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">{t('work.eyebrow')}</p>
            <h2 id="work-title">
              {title[0]}
              <br />
              {title[1]}
            </h2>
          </div>
          <p className="lede">{t('work.aside')}</p>
        </div>

        <div className="filters" role="group" aria-label={t('work.filters')}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {t(item.key)}
            </button>
          ))}
          <span className="filter-count" aria-live="polite">
            <span dir="ltr">{total}</span> {total === 1 ? t('work.countOne') : t('work.countMany')}
          </span>
        </div>

        {total === 0 && <p className="lede">{t('work.empty')}</p>}

        <div className="project-list" data-filtering="true">
          {featured.length > 0 && (
            <div className="featured-grid">
              {featured.map((project, index) => (
                <Reveal key={`${filter}-${project.slug}`} index={index}>
                  <ProjectCard project={project} featured />
                </Reveal>
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <div className="grid">
              {rest.map((project, index) => (
                <Reveal key={`${filter}-${project.slug}`} index={index}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
