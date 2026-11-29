import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Project } from './portfolio';

export type ScreenKind = 'liveDesktop' | 'liveMobile' | 'archiveScreen' | 'productPhoto' | 'brandArt';
export type GalleryImage = {
  src: string;
  kind: ScreenKind;
  caption?: { en: string; fr: string; ar: string };
};

export type CardProject = Pick<Project, 'slug' | 'title' | 'category' | 'key' | 'status' | 'tags' | 'metricKey' | 'href' | 'code' | 'featured'> & {
  media: { src?: string; mobile?: string; kind?: ScreenKind; ready: boolean };
};

/** Only the build reads the filesystem. No browser, third-party API or remote image service at request time. */
export function galleryFor(project: Project): GalleryImage[] {
  if (project.status === 'restricted' || project.status === 'source') return [];
  const dir = `/assets/${project.slug}`;
  const images: GalleryImage[] = [];
  function add(src: string, kind: ScreenKind, caption?: GalleryImage['caption']) {
    if (!images.some((image) => image.src === src) && existsSync(path.join(process.cwd(), 'public', src))) {
      images.push({ src, kind, caption });
    }
  }
  if (project.href) {
    add(`${dir}/live-desktop.webp`, 'liveDesktop');
    add(`${dir}/live-mobile.webp`, 'liveMobile');
  }
  for (const [file, en, fr, ar] of project.screens ?? []) {
    add(`/assets/${project.screensDir ?? project.slug}/${file}`, 'archiveScreen', { en, fr, ar });
  }
  if (project.image) {
    const kind = project.mediaKind === 'product-photo' ? 'productPhoto' : project.mediaKind === 'brand-art' ? 'brandArt' : 'archiveScreen';
    add(project.image, kind);
  }
  return images;
}

export function toCardProject(project: Project): CardProject {
  const images = galleryFor(project);
  const cover = images[0];
  const { slug, title, category, key, status, tags, metricKey, href, code, featured } = project;
  return { slug, title, category, key, status, tags, metricKey, href, code, featured,
    media: { src: cover?.src, mobile: images.find((image) => image.kind === 'liveMobile')?.src, kind: cover?.kind, ready: !!cover } };
}

export const toCardProjects = (projects: readonly Project[]) => projects.map(toCardProject);
