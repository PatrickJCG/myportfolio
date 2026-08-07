import { Code2, Bot, Layers, Cpu, CheckCircle2, Building2, Sprout, Globe, ExternalLink, Github } from 'lucide-react';
import { useParallax } from '../hooks/useParallax';
import { useViewMode } from '../context/RouteContext';
import { getFilteredCodingProjects } from '../config/portfolioConfig';

export function CodingProjects() {
  const mode = useViewMode();
  const codingProjects = getFilteredCodingProjects(mode);
  const parallaxOffset = useParallax(0.06);

  const getProjectIcon = (id: string) => {
    if (id.includes('ai') || id.includes('3d')) return <Bot className="w-6 h-6 text-blue-400" />;
    if (id.includes('ccdi')) return <Building2 className="w-6 h-6 text-amber-400" />;
    if (id.includes('taichi')) return <Sprout className="w-6 h-6 text-emerald-400" />;
    if (id.includes('excel') || id.includes('inventory') || id.includes('internal') || id.includes('automations')) return <Layers className="w-6 h-6 text-teal-400" />;
    return <Globe className="w-6 h-6 text-teal-400" />;
  };

  return (
    <section id="coding" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-200/60 relative overflow-hidden">
      {/* Parallax Background Accent Glow */}
      <div 
        className="absolute top-1/3 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      />

      <div className="mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
          <Code2 className="w-4 h-4" />
          {mode === 'dev' ? 'Front-End Engineering' : 'Software & Design Engineering'}
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-900 mb-3">
          {mode === 'dev' ? 'React & Engineering Projects' : 'Digital Product & AI Engineering'}
        </h2>
        <p className="text-zinc-600 max-w-2xl text-base md:text-lg">
          {mode === 'dev'
            ? 'React applications, AI integrations, and automated internal systems built with TypeScript, Vite, and Atomic Design architecture.'
            : 'Web applications, AI tools, and corporate web platforms engineered with React, TypeScript, and Atomic Design component architecture.'}
        </p>
      </div>

      {/* 3 Cards per line grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
        {codingProjects.map((project) => (
          <div 
            key={project.id} 
            className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 text-white rounded-3xl p-6 shadow-xl border border-zinc-800 hover:border-zinc-700 transition-all hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-4">

              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-[11px] font-semibold">
                  {project.tag}
                </span>
                <div className="p-2 bg-zinc-800/80 rounded-xl border border-zinc-700/60">
                  {getProjectIcon(project.id)}
                </div>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-display text-lg md:text-xl font-bold text-white group-hover:text-blue-300 transition-colors leading-snug mb-1">
                  {project.title}
                </h3>
                <span className="text-zinc-400 text-xs font-mono">
                  {project.subtitle}
                </span>
              </div>

              {/* Short Description */}
              <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Features List */}
              <div className="space-y-1.5 pt-3 border-t border-zinc-800">
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  Key Implementation
                </h4>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-zinc-300 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Badges */}
              <div className="pt-3 border-t border-zinc-800">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400" />
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-0.5 bg-zinc-800/90 text-zinc-200 border border-zinc-700/60 rounded-lg text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            {(project.demoUrl || project.githubUrl) && (
              <div className="relative z-10 pt-4 mt-4 border-t border-zinc-800/80 flex items-center gap-2">
                {project.demoUrl && (
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors shadow-md"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit Website
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white rounded-xl transition-colors border border-zinc-700/60"
                    aria-label="Code Repository"
                    title="Source Code Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
