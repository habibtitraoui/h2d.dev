'use client';

import type { Project } from '../data/portfolio';
import { useI18n } from '../i18n';

const labels = { live: 'work.live', 'case-study': 'work.caseStudy', local: 'work.localFirst', restricted: 'archive.restricted', source: 'archive.sourceOnly' } as const;

export function ProjectStatus({ status }: { status: Project['status'] }) {
  const { t } = useI18n();
  return <span className={`status ${status === 'live' ? '' : 'status--study'}`}><i aria-hidden="true" />{t(labels[status])}</span>;
}
