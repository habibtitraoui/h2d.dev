import { notFound } from 'next/navigation';
import { copy } from '@/components/data/copy';
import { galleryFor, toCardProject } from '@/components/data/media';
import { projects } from '@/components/data/portfolio';
import { notes } from '@/components/data/project-notes';
import { workMetadata } from '@/components/data/work-metadata';
import { ProjectFile } from '@/components/works/ProjectFile';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  return workMetadata(`/works/${project.slug}`, project.title, copy.en.work.descriptions[project.key], galleryFor(project)[0]?.src);
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  const detail = notes[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const related = projects.find((p) => p.slug === detail.related);
  return <ProjectFile project={toCardProject(project)} images={galleryFor(project)} notes={detail}
    next={{ slug: next.slug, title: next.title }} related={related && { slug: related.slug, title: related.title }} />;
}
