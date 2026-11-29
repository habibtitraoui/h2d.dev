'use client';

import Link from 'next/link';
import { ProjectStatus } from './works/ProjectStatus';
import { ArrowRight, Code2, ExternalLink, ImageOff, TrendingUp } from 'lucide-react';
import type { CardProject } from './data/media';
import { useI18n } from './i18n';
import { BrowserFrame, Shot } from './ui/BrowserFrame';

export type { CardProject };

function CardVisual({ project, sizes }: { project: CardProject; sizes: string }) {
  const { t } = useI18n();
  const hasCapture = Boolean(project.media.ready && project.media.src);

  // A real capture exists: screenshot projects get the browser frame, photo-led ones don't.
  if (hasCapture) {
    const alt = `${project.title} — ${t(`archive.${project.media.kind!}`)}`;

    if (project.media.kind === 'productPhoto' || project.media.kind === 'brandArt') {
      return <Shot src={project.media.src!} alt={alt} sizes={sizes} position="center 45%" />;
    }

    return (
      <BrowserFrame label={project.href ? new URL(project.href).host : t('work.caseStudy')}>
        <Shot src={project.media.src!} alt={alt} sizes={sizes} />
      </BrowserFrame>
    );
  }

  // No file yet. Nothing here pretends to be a screenshot: a skeleton wash,
  // a "no capture yet" tag, and the real project name and next action.
  return (
    <div className="pending-frame">
      <p className="pending-badge">
        <ImageOff size={12} aria-hidden="true" />
        {t('work.noCapture')}
      </p>
      <div className="pending-copy">
        <strong>{project.title}</strong>
        <span>{t('work.mockupNote')}</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: CardProject; featured?: boolean }) {
  const { t } = useI18n();
  const type = t(`work.types.${project.key}`);
  const description = t(`work.descriptions.${project.key}`);
  const metric = project.metricKey ? t(`work.outcomes.${project.key}` as 'work.outcomes.4') : undefined;
  const shortMetric = metric ? metric.split('·')[0].trim() : undefined;
  const sizes = featured
    ? '(max-width: 860px) 92vw, (max-width: 1080px) 50vw, 640px'
    : '(max-width: 640px) 92vw, (max-width: 1080px) 45vw, 380px';

  return (
    <article className={`card ${featured ? 'card--featured' : ''}`}>
      <div className="card-media">
        <CardVisual project={project} sizes={sizes} />
        {shortMetric && (
          <p className="metric-badge">
            <TrendingUp size={13} aria-hidden="true" />
            <span>{shortMetric}</span>
          </p>
        )}
      </div>

      <div className="card-body">
        <p className="card-kicker">
          <span>{type}</span>
          <ProjectStatus status={project.status} />
        </p>

        <h3>{project.title}</h3>
        <p>{description}</p>

        {metric && (
          <p className="card-metric">
            <span className="card-metric-label">{t('work.result')}</span>
            {metric}
          </p>
        )}

        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="card-links">
          <Link className="card-details" href={`/works/${project.slug}`}>
            {t('archive.read')}<span className="sr-only">: {project.title}</span><ArrowRight size={13} aria-hidden="true" />
          </Link>
          {project.href && (
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              {t('work.visit')}
              <ExternalLink size={13} aria-hidden="true" />
              <span className="sr-only">({t('common.newTab')})</span>
            </a>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noopener noreferrer">
              {t('work.source')}
              <Code2 size={13} aria-hidden="true" />
              <span className="sr-only">({t('common.newTab')})</span>
            </a>
          )}
        </div>
      </div>

    </article>
  );
}
