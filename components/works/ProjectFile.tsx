'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Code2, ExternalLink, FileText, LockKeyhole } from 'lucide-react';
import type { CardProject, GalleryImage } from '../data/media';
import type { ProjectNotes } from '../data/project-notes';
import { useI18n } from '../i18n';
import { ProjectStatus } from './ProjectStatus';
import { ScreenGallery } from './ScreenGallery';

type FileLink = Pick<CardProject, 'slug' | 'title'>;
type Props = { project: CardProject; images: GalleryImage[]; notes: ProjectNotes; next: FileLink; related?: FileLink };

export function ProjectFile({ project, images, notes, next, related }: Props) {
  const { t, language } = useI18n();
  const file = String(project.key).padStart(2, '0');
  const tab = <span className="sr-only"> ({t('common.newTab')})</span>;
  return (
    <article className="record shell">
      <header className="record-head">
        <Link className="back-link" href="/works"><ArrowLeft size={16} aria-hidden="true" />{t('archive.back')}</Link>
        <div className="record-kicker folio-label"><span>{t('archive.projectFile')} <b dir="ltr">/ {file}</b></span><span className="kicker-rule" /><ProjectStatus status={project.status} /></div>
        <h1 dir="auto">{project.title}</h1>
        <p className="record-intro">{t(`work.descriptions.${project.key}`)}</p>
      </header>
      <div className="record-layout">
        <div className="record-story">
          {images.length ? <ScreenGallery key={project.slug} title={project.title} images={images} /> : (
            <p className="screen-note">{project.status === 'restricted' ? <LockKeyhole aria-hidden="true" size={21} /> : <Code2 aria-hidden="true" size={21} />}
              {t(project.status === 'restricted' ? 'archive.privateNote' : project.status === 'source' ? 'archive.sourceNote' : 'archive.noScreen')}
            </p>
          )}
          <section className="build-notes" aria-labelledby="notes-title">
            <div className="panel-title"><h2 id="notes-title">{t('archive.documentation')}</h2><FileText size={19} aria-hidden="true" /></div>
            <section><span className="note-number" aria-hidden="true">01</span><div><h3>{t('archive.workflow')}</h3><p>{notes.workflow[language]}</p></div></section>
            <section><span className="note-number" aria-hidden="true">02</span><div><h3>{t('archive.implementation')}</h3><p>{notes.implementation[language]}</p></div></section>
          </section>
        </div>
        <aside className="record-aside" aria-label={t('archive.projectFile')}>
          <div className="aside-id folio-label"><b>H2D</b><span dir="ltr">FILE / {file}</span></div>
          <dl>
            <dt>{t('archive.projectType')}</dt><dd>{t(`work.types.${project.key}`)}</dd>
            <dt>{t('archive.access')}</dt><dd><ProjectStatus status={project.status} /></dd>
            <dt>{t('archive.technologies')}</dt><dd><ul className="tags">{project.tags.map((tag) => <li key={tag} dir="auto">{tag}</li>)}</ul></dd>
          </dl>
          {(project.href || project.code) && <div className="record-links"><h2 className="folio-label">{t('archive.resources')}</h2>
            {project.href && <a className="btn btn-primary" href={project.href} target="_blank" rel="noopener noreferrer">{t('work.visit')} <ExternalLink size={15} aria-hidden="true" />{tab}</a>}
            {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer"><Code2 size={16} aria-hidden="true" />{t('archive.openSource')}{tab}</a>}
            {notes.readme && project.code && <a href={`${project.code}#readme`} target="_blank" rel="noopener noreferrer"><BookOpen size={15} aria-hidden="true" />{t('archive.readme')}{tab}</a>}
          </div>}
          {related && <div className="related"><h2 className="folio-label">{t('archive.related')}</h2><Link href={`/works/${related.slug}`}><span dir="auto">{related.title}</span><ArrowRight size={15} aria-hidden="true" /></Link></div>}
        </aside>
      </div>
      <nav className="record-end" aria-label={t('archive.nextProject')}>
        <Link className="back-link" href="/works"><ArrowLeft size={16} aria-hidden="true" />{t('archive.allWorks')}</Link>
        <Link className="next-record" href={`/works/${next.slug}`}><span><small className="folio-label">{t('archive.nextProject')}</small><b dir="auto">{next.title}</b></span><ArrowRight size={22} aria-hidden="true" /></Link>
      </nav>
    </article>
  );
}
