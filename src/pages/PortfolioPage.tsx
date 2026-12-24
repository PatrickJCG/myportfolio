import { useState } from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { CodingProjects } from '../components/CodingProjects';
import { Portfolio } from '../components/Portfolio';
import { Experience } from '../components/Experience';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { ScrollToTop } from '../components/ScrollToTop';
import { BotanicalAtmosphere } from '../components/BotanicalAtmosphere';
import { ScrollProgressBar } from '../components/motion/MotionPrimitives';
import { ProjectModal } from '../components/ProjectModal';
import { RouteContext, ViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';
import { Project } from '../types';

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
            {config.showPortfolioSection && <Portfolio />}
            {config.showCodingSection && <CodingProjects />}
            <Experience />
            <About />
          </main>
          <Contact />
          <ScrollToTop />
        </div>

        <ProjectModal
          project={heroSelectedProject}
          onClose={() => setHeroSelectedProject(null)}
        />
      </div>
    </RouteContext.Provider>
  );
}
