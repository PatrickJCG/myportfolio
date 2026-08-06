import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { CodingProjects } from '../components/CodingProjects';
import { Portfolio } from '../components/Portfolio';
import { Experience } from '../components/Experience';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { ScrollToTop } from '../components/ScrollToTop';
import { ParallaxBackground } from '../components/ParallaxBackground';
import { RouteContext, ViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';

interface PortfolioPageProps {
  mode: ViewMode;
}

/**
 * Single page template rendered by all three routes.
 * Wraps children in RouteContext.Provider so every component
 * can read the active view mode without prop drilling.
 */
export function PortfolioPage({ mode }: PortfolioPageProps) {
  const config = portfolioConfigs[mode];

  return (
    <RouteContext.Provider value={mode}>
      <div className="bg-dot-grid min-h-screen selection:bg-teal-100 selection:text-teal-900 relative">
        <ParallaxBackground />
        <div className="relative z-10">
          <Header />
          <main>
            <Hero />
            {config.showPortfolioSection && <Portfolio />}
            {config.showCodingSection && <CodingProjects />}
            <Experience />
            <About />
          </main>
          <Contact />
          <ScrollToTop />
        </div>
      </div>
    </RouteContext.Provider>
  );
}
