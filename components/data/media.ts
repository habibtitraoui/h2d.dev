import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Category, MediaKind, Project } from './portfolio';

export type ResolvedMedia = {
  /** Public path to the primary capture, when one exists on disk. */
  src?: string;
  /** Optional mobile capture for the same project. */
  mobile?: string;
  /** True when the primary capture file is present. */
  ready: boolean;
};

/**
 * What the client actually needs per project. Keeping this lean means the
 * RSC payload carries no paths to files that do not exist yet.
 */
export type CardProject = {
  slug: string;
  title: string;
  category: Category;
  key: number;
  status: Project['status'];
  tags: readonly string[];
  metricKey?: string;
  href?: string;
  code?: string;
  mediaKind: MediaKind;
  featured?: boolean;
  media: ResolvedMedia;
};

function onDisk(publicPath: string) {
  return existsSync(path.join(process.cwd(), 'public', decodeURIComponent(publicPath)));
}

/**
 * Server-side only. A project shows its real capture as soon as
 * `public/assets/<slug>/desktop.webp` exists — no code change needed after
 * `npm run shots` (see scripts/capture-shots.mjs).
 */
export function resolveMedia(project: Project): ResolvedMedia {
  const desktop = project.image ?? `/assets/${project.slug}/desktop.webp`;
  const mobile = project.mobile ?? `/assets/${project.slug}/mobile.webp`;

  if (!onDisk(desktop)) return { ready: false };
  return { src: desktop, mobile: onDisk(mobile) ? mobile : undefined, ready: true };
}

/** Annotate every project with the state of its capture and drop unused fields. */
export function toCardProjects(projects: readonly Project[]): CardProject[] {
  return projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    key: project.key,
    status: project.status,
    tags: project.tags,
    metricKey: project.metricKey,
    href: project.href,
    code: project.code,
    mediaKind: project.mediaKind,
    featured: project.featured,
    media: resolveMedia(project),
  }));
}
