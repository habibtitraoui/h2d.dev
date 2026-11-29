import { PortfolioPage } from '@/components/PortfolioPage';
import { toCardProjects } from '@/components/data/media';
import { projects } from '@/components/data/portfolio';

/**
 * Server component: resolves which project captures actually exist on disk,
 * so cards show real screenshots when present and an honest placeholder when not.
 */
export default function Page() {
  return <PortfolioPage projects={toCardProjects(projects)} />;
}
