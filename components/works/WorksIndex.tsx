'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Code2, FolderLock, Search, X } from 'lucide-react';
import { useState } from 'react';
import type { CardProject } from '../data/media';
import type { Category } from '../data/portfolio';
import { useI18n } from '../i18n';
import { Shot } from '../ui/BrowserFrame';
import { ProjectStatus } from './ProjectStatus';

const filters = ['all', 'product', 'commerce', 'systems', 'lab'] as const;
const categories = { all: 'work.all', product: 'work.product', commerce: 'work.commerce', systems: 'work.systems', lab: 'archive.lab' } as const;
const fileNumber = (n: number) => String(n).padStart(2, '0');

function Spotlight({ project }: { project: CardProject }) {
  const { t } = useI18n();
  return (
    <Link href={`/works/${project.slug}`} className="spotlight">
      <div className="spotlight-stage">
        <span className="spotlight-label folio-label"><i />{t('archive.featuredFile')}</span>
        <span className="spotlight-ref folio-label"><bdi dir="ltr">H2D / {fileNumber(project.key)}</bdi></span>
        <div className="spotlight-desktop">
          <Shot src={project.media.src!} alt={`${project.title} — ${t(`archive.${project.media.kind!}`)}`} sizes="(max-width: 740px) 80vw, 440px" priority />
        </div>
        {project.media.mobile && <div className="spotlight-phone"><Shot src={project.media.mobile} alt="" sizes="100px" /></div>}
      </div>
      <div className="spotlight-caption"><strong>{project.title}</strong><span>{t(`work.types.${project.key}`)}</span><ArrowRight size={18} aria-hidden="true" /></div>
    </Link>
  );
}

function Entry({ project }: { project: CardProject }) {
  const { t } = useI18n();
  return (
    <li><Link className="work-entry" href={`/works/${project.slug}`}>
      <div className={`entry-cover ${project.media.ready ? '' : 'entry-cover--private'}`}>
        {project.media.ready ? (
          <Shot src={project.media.src!} alt={`${project.title} — ${t(`archive.${project.media.kind!}`)}`} sizes="(max-width: 580px) 92vw, (max-width: 920px) 45vw, 380px" />
        ) : <div className="file-jacket" aria-hidden="true"><FolderLock size={32} strokeWidth={1.3} /><span>H2D / {fileNumber(project.key)}</span></div>}
      </div>
      <div className="entry-heading"><span className="folio-label"><b dir="ltr">{fileNumber(project.key)}</b> / {t(categories[project.category])}</span><ProjectStatus status={project.status} /></div>
      <h3><span dir="auto">{project.title}</span><ArrowUpRight size={20} aria-hidden="true" /></h3>
      <p>{t(`work.types.${project.key}`)}</p>
    </Link></li>
  );
}

export function WorksIndex({ projects }: { projects: CardProject[] }) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<'all' | Category>('all');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const matches = projects.filter((p) => (filter === 'all' || p.category === filter) &&
    [p.title, p.slug, t(`work.types.${p.key}`), ...p.tags].join(' ').toLowerCase().includes(query));
  const entries = matches.filter((p) => p.category !== 'lab');
  const lab = matches.filter((p) => p.category === 'lab');
  const cover = projects.find((p) => p.slug === 'amaya-dz' && p.media.ready) ?? projects.find((p) => p.media.ready);

  return (
    <div className="archive shell">
      <header className="archive-head">
        <div className="archive-intro">
          <p className="eyebrow">{t('archive.indexLabel')}</p>
          <h1>{t('archive.title')}<em>.</em></h1>
          <p>{t('archive.intro')}</p>
          <div className="archive-imprint folio-label"><span className="imprint-rule" aria-hidden="true" /> <b dir="ltr">01—{fileNumber(projects.length)}</b> / {t('work.countMany')}</div>
        </div>
        {cover && <Spotlight project={cover} />}
      </header>

      <section className="directory" aria-labelledby="directory-heading">
        <div className="directory-top">
          <h2 id="directory-heading">{t('archive.directory')}</h2>
          <label className="index-search"><Search size={16} aria-hidden="true" /><input type="search" aria-label={t('archive.search')} placeholder={t('archive.search')} value={search} onChange={(e) => setSearch(e.target.value)} /></label>
        </div>
        <div className="index-filters">
          <div role="group" aria-label={t('work.filters')} className="index-options">
            {filters.map((id) => <button className="filter" key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{t(categories[id])}</button>)}
          </div>
          <span className="filter-count" aria-live="polite"><b dir="ltr">{matches.length}</b> {t(matches.length === 1 ? 'work.countOne' : 'work.countMany')}</span>
        </div>
        {entries.length > 0 && <ul className="index-grid">{entries.map((project) => <Entry key={project.slug} project={project} />)}</ul>}
        {lab.length > 0 && <section className="lab" aria-labelledby="lab-heading">
          <div className="lab-head"><h3 id="lab-heading"><Code2 aria-hidden="true" size={21} />{t('archive.lab')}</h3><p>{t('archive.labIntro')}</p></div>
          <ul>{lab.map((p) => <li key={p.slug}><Link href={`/works/${p.slug}`}>
            <span className="folio-label" dir="ltr">{fileNumber(p.key)}</span><strong dir="auto">{p.title}</strong><span className="lab-type">{t(`work.types.${p.key}`)}</span><ArrowRight size={17} aria-hidden="true" />
          </Link></li>)}</ul>
        </section>}
        {!matches.length && <div className="index-empty"><p>{t('archive.empty')}</p><button className="btn btn-ghost" type="button" onClick={() => { setSearch(''); setFilter('all'); }}><X size={15} aria-hidden="true" />{t('work.all')}</button></div>}
      </section>
    </div>
  );
}
