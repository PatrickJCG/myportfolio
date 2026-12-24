import { motion } from 'motion/react';
import {
  Bot,
  Building2,
  Sprout,
  Layers,
  Globe,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { useViewMode } from '../context/RouteContext';
import { getFilteredCodingProjects } from '../config/portfolioConfig';
import { SpotlightTiltCard } from './motion/MotionPrimitives';

export function CodingProjects() {
  const mode = useViewMode();
  const codingProjects = getFilteredCodingProjects(mode);

  const getProjectIcon = (id: string) => {
    if (id.includes('3d')) return <Bot className="w-4 h-4 text-[#94A09B]" />;
    if (id.includes('ccdi')) return <Building2 className="w-4 h-4 text-[#94A09B]" />;
    if (id.includes('taichi')) return <Sprout className="w-4 h-4 text-[#94A09B]" />;
    if (id.includes('internal') || id.includes('automations'))
      return <Layers className="w-4 h-4 text-[#94A09B]" />;
    return <Globe className="w-4 h-4 text-[#94A09B]" />;
  };

  return (
    <section
      id="coding"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <div className="mb-12 space-y-3">
        <span className="inline-block px-2.5 py-1 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
          Engineering
        </span>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
          {mode === 'dev' ? 'React & Systems' : 'Product & AI Engineering'}
        </h2>
        <p className="text-sm md:text-base text-[#94A09B] max-w-2xl">
          Web applications, AI workflows, and internal automation systems built with React,
          TypeScript, Vite, and Atomic Design architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {codingProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.4,
              delay: Math.min((idx % 3) * 0.05, 0.15),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full"
          >
            <SpotlightTiltCard
              maxTilt={3.5}
              className="group h-full bg-[#0F1311] border border-[#222B27] hover:border-[#3A4842] transition-colors duration-200 flex flex-col justify-between rounded-none"
            >
              <div>
                {project.imageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#090B0A] border-b border-[#222B27]">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                )}

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] font-medium text-[#34D399]">
                      {project.tag}
                    </span>
                    <div className="p-2 rounded-none bg-[#151B18] border border-[#222B27]">
                      {getProjectIcon(project.id)}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-sm sm:text-base text-[#F2F5F3] leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[10px] text-[#5E6B65]">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#94A09B] leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[#222B27]">
                    {project.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs text-[#D0D8D4] leading-snug"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#94A09B] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 space-y-4 border-t border-[#222B27]">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-none bg-[#151B18] border border-[#222B27] font-mono text-[10px] text-[#94A09B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.demoUrl || project.githubUrl) && (
                  <div className="flex items-center gap-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-[11px] uppercase tracking-wider font-medium px-4 py-2 transition-colors"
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
                        className={`${
                          project.demoUrl ? '' : 'flex-1'
                        } inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-none bg-[#151B18] hover:bg-[#1E2622] border border-[#2C3732] text-[#F2F5F3] font-mono text-[11px] uppercase tracking-wider transition-colors`}
                        title="Source code repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                        {!project.demoUrl && <span>Repository</span>}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </SpotlightTiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
