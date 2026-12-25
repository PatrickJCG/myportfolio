import { lazy, Suspense, useState } from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Experience } from '../components/Experience';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { ScrollToTop } from '../components/ScrollToTop';
import { BotanicalAtmosphere } from '../components/BotanicalAtmosphere';
import { ScrollProgressBar } from '../components/motion/MotionPrimitives';
import { RouteContext, ViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';
import { Project } from '../types';

const Portfolio = lazy(() =>
  import('../components/Portfolio').then((m) => ({ default: m.Portfolio }))
);
const CodingProjects = lazy(() =>
  import('../components/CodingProjects').then((m) => ({ default: m.CodingProjects }))
);
const ProjectModal = lazy(() =>
  import('../components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

interface PortfolioPageProps {
  mode: ViewMode;
}

/**
 * Single page template rendered by all three routes (/, /dev, /design).
 */
export function PortfolioPage({ mode }: PortfolioPageProps) {
  const config = portfolioConfigs[mode];
  const [heroSelectedProject, setHeroSelectedProject] = useState<Project | null>(null);

  return (
    <RouteContext.Provider value={mode}>
      <div className="min-h-screen bg-[#090B0A] text-[#F2F5F3] selection:bg-emerald-500 selection:text-[#04110B] relative overflow-x-clip">
        <ScrollProgressBar />
        <BotanicalAtmosphere />

        <div className="relative z-10">
          <Header />
          <main>
            <Hero onSelectProject={setHeroSelectedProject} />
            {config.showPortfolioSection && (
              <Suspense
                fallback={
                  <section id="work" className="min-h-[60vh] border-t border-[#222B27]" />
                }
              >
                <Portfolio />
              </Suspense>
            )}
            {config.showCodingSection && (
              <Suspense
                fallback={
                  <section id="coding" className="min-h-[40vh] border-t border-[#222B27]" />
                }
              >
                <CodingProjects />
              </Suspense>
            )}
            <Experience />
            <About />
          </main>
          <Contact />
          <ScrollToTop />
        </div>

        {heroSelectedProject && (
          <Suspense fallback={null}>
            <ProjectModal
              project={heroSelectedProject}
              onClose={() => setHeroSelectedProject(null)}
            />
          </Suspense>
        )}
      </div>
    </RouteContext.Provider>
  );
}
