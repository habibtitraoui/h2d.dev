import type { CardProject } from './data/media';
import { About } from './sections/About';
import { Approach } from './sections/Approach';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { MobileBar } from './sections/MobileBar';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';

export function PortfolioPage({ projects }: { projects: CardProject[] }) {
  return (
    <>
      <Hero projects={projects} />
      <Services />
      <Projects projects={projects.filter((project) => project.featured)} />
      <Approach />
      <About />
      <Testimonials />
      <Contact />
      <MobileBar />
    </>
  );
}
