import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, CheckCircle2, Tag, Layers } from 'lucide-react';
import { Project } from '../types';
import { Flipbook3DViewer } from './viewers/Flipbook3DViewer';
import { TactileCard3DViewer } from './viewers/TactileCard3DViewer';
import { DeviceFrame3DViewer } from './viewers/DeviceFrame3DViewer';
import { StudioStage3DViewer } from './viewers/StudioStage3DViewer';
import { Apparel3DViewer } from './viewers/Apparel3DViewer';

interface ProjectModalProps {
  project: Project | null;
  initialDesignId?: string;
  onClose: () => void;
}

function renderViewer(project: Project, initialDesignId?: string) {
  switch (project.viewerType) {
    case 'apparel-3d':
      return <Apparel3DViewer project={project} initialDesignId={initialDesignId} />;
    case 'flipbook-spread':
    case 'flipbook-sheet':
      return <Flipbook3DViewer project={project} />;
    case 'card-flip':
    case 'tactile-card':
      return <TactileCard3DViewer project={project} />;
    case 'browser-3d':
      return <DeviceFrame3DViewer project={project} />;
    default:
      return <StudioStage3DViewer project={project} />;
  }
}

export function ProjectModal({ project, initialDesignId, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050706]/92"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] bg-[#0F1311] border border-[#2C3732] rounded-none overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Sharp Flat Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project viewer"
              className="absolute top-3 right-3 z-30 p-2 rounded-none bg-[#090B0A] border border-[#2C3732] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left ~60%: Flat 3D Mockup Stage */}
            <div className="lg:w-[60%] min-h-[380px] lg:min-h-[540px] bg-[#090B0A] border-b lg:border-b-0 lg:border-r border-[#222B27] flex flex-col">
              {renderViewer(project, initialDesignId)}
            </div>

            {/* Right ~40%: Flat Editorial Details Panel */}
            <div className="lg:w-[40%] p-6 sm:p-8 flex flex-col justify-between gap-6 lg:overflow-y-auto lg:max-h-[92vh]">
              <div className="space-y-5">
                <div className="space-y-2.5 pr-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#94A09B]">
                      {project.categoryLabel}
                    </span>
                    {project.badge && (
                      <span className="px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] text-[#34D399]">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl text-[#F2F5F3] leading-snug">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm text-[#94A09B] leading-relaxed">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-[#222B27]">
                    <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#5E6B65] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#94A09B]" />
                      Key Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[#D0D8D4] text-xs sm:text-[13px] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#94A09B] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-5 pt-4 border-t border-[#222B27]">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#5E6B65] mb-2.5 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#94A09B]" />
                    Tools & Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-none bg-[#151B18] border border-[#222B27] font-mono text-[11px] text-[#94A09B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.demoUrl || project.githubUrl) && (
                  <div className="flex flex-wrap gap-2.5">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-xs uppercase tracking-wider font-medium px-5 py-2.5 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Visit Live Site
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-none bg-[#151B18] hover:bg-[#1E2622] border border-[#2C3732] text-[#F2F5F3] font-mono text-xs uppercase tracking-wider px-5 py-2.5 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
