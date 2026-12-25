import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { useViewMode } from '../context/RouteContext';
import { getFilteredCodingProjects } from '../config/portfolioConfig';

export function CodingProjects() {
  const mode = useViewMode();
  const codingProjects = getFilteredCodingProjects(mode);

  return (
    <section
      id="coding"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <div className="mb-12 space-y-2.5">
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
          {mode === 'dev' ? 'React & Systems' : 'Web & Automation'}
        </h2>
        <p className="text-sm md:text-base text-[#94A09B] max-w-2xl">
          {mode === 'dev'
            ? 'Web applications, AI workflows, and internal automation systems built with React, TypeScript, Vite, and Atomic Design architecture.'
            : 'Websites, internal tools, and workflow automations built with React, TypeScript, and Vite.'}
        </p>
      </div>

      <div className="divide-y divide-[#222B27] border-t border-b border-[#222B27]">
        {codingProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.35,
              delay: Math.min((idx % 3) * 0.04, 0.12),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
          >
            {/* Left Column: Screenshot (when available) or Title & Links */}
            {project.imageUrl ? (
              <div className="lg:col-span-4 space-y-3">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F1311] border border-[#222B27]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
                {(project.demoUrl || project.githubUrl) && (
                  <div className="flex items-center gap-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-[11px] uppercase tracking-wider font-medium px-4 py-2 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Site
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-[#151B18] hover:bg-[#1E2622] text-[#F2F5F3] font-mono text-[11px] uppercase tracking-wider transition-colors"
                        title="Source code repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="lg:col-span-4 space-y-3">
                <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#F2F5F3]">
                  {project.tag}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-base sm:text-lg text-[#F2F5F3] leading-snug">
                    {project.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[#5E6B65]">
                    {project.subtitle}
                  </p>
                </div>
                {(project.demoUrl || project.githubUrl) && (
                  <div className="flex items-center gap-2 pt-1">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-[11px] uppercase tracking-wider font-medium px-4 py-2 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Site
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-[#151B18] hover:bg-[#1E2622] text-[#F2F5F3] font-mono text-[11px] uppercase tracking-wider transition-colors"
                        title="Source code repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Right Column: Details, Highlights & Tech Stack */}
            <div className="lg:col-span-8 space-y-4">
              {project.imageUrl && (
                <div className="space-y-2">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#F2F5F3]">
                    {project.tag}
                  </span>
                  <h3 className="font-display text-base sm:text-lg text-[#F2F5F3] leading-snug">
                    {project.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[#5E6B65]">
                    {project.subtitle}
                  </p>
                </div>
              )}

              <p className="text-sm text-[#94A09B] leading-relaxed max-w-2xl">
                {project.description}
              </p>

              <ul className="space-y-1.5">
                {project.highlights.map((highlight, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D0D8D4] leading-snug"
                  >
                    <span className="text-[#5E6B65] font-mono shrink-0">—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] text-[#94A09B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
