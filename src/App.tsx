/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CodingProjects } from './components/CodingProjects';
import { Portfolio } from './components/Portfolio';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ScrollToTop } from './components/ScrollToTop';
import { ParallaxBackground } from './components/ParallaxBackground';

export default function App() {
  return (
    <div className="bg-dot-grid min-h-screen selection:bg-purple-100 selection:text-purple-900 relative">
      <ParallaxBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Portfolio />
          <CodingProjects />
          <Experience />
          <About />
        </main>
        <Contact />
        <ScrollToTop />
      </div>
    </div>
  );
}



