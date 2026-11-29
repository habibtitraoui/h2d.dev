import { copy } from '@/components/data/copy';
import { toCardProjects } from '@/components/data/media';
import { projects } from '@/components/data/portfolio';
import { workMetadata } from '@/components/data/work-metadata';
import { WorksIndex } from '@/components/works/WorksIndex';

export const metadata = workMetadata('/works', 'Works', copy.en.archive.intro);

export default function Works() {
  return <WorksIndex projects={toCardProjects(projects)} />;
}
