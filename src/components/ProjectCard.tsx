import { motion } from 'motion/react';
import {
  ExternalLink,
  Github,
  BookOpen,
  Repeat,
  Monitor,
  Box,
  CreditCard,
  Shirt,
  ArrowUpRight,
} from 'lucide-react';
import { Project, MockupViewerType } from '../types';
import { SpotlightTiltCard } from './motion/MotionPrimitives';
import { ShirtMockupCanvas } from './viewers/ShirtMockupCanvas';

interface ProjectCardProps {
  key?: string;
  project: Project;
  index?: number;
  onSelect?: (project: Project) => void;
}

function ViewerIcon({ type }: { type: MockupViewerType }) {
  switch (type) {
    case 'apparel-3d':
      return <Shirt className="w-3 h-3" />;
    case 'flipbook-spread':
    case 'flipbook-sheet':
      return <BookOpen className="w-3 h-3" />;
    case 'card-flip':
      return <Repeat className="w-3 h-3" />;
    case 'tactile-card':
      return <CreditCard className="w-3 h-3" />;
    case 'browser-3d':
      return <Monitor className="w-3 h-3" />;
    default:
      return <Box className="w-3 h-3" />;
  }
}

export function ProjectCard({ project, index = 0, onSelect }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: Math.min((index % 3) * 0.05, 0.15),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <SpotlightTiltCard
        onClick={() => onSelect?.(project)}
        maxTilt={4.5}
        className="group cursor-pointer h-full bg-[#0F1311] border border-[#222B27] hover:border-[#F2F5F3] transition-colors duration-200 flex flex-col justify-between rounded-none"
      >
        <div>
          {/* Flat Artwork Frame */}
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#090B0A] relative border-b border-[#222B27] flex items-center justify-center">
            {project.viewerType === 'apparel-3d' && project.apparelDesigns?.[0] ? (
              <div className="h-[92%] w-auto aspect-[500/560] transition-transform duration-300 group-hover:scale-105">
                <ShirtMockupCanvas
                  artworkUrl={project.apparelDesigns[0].artworkUrl}
                  artworkAlt={project.apparelDesigns[0].title}
                  color={project.apparelDesigns[0].defaultColor}
                  compact
                />
              </div>
            ) : (
              <img
                src={project.imageUrl}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
              />
            )}

            {project.badge && (project.viewerType === 'apparel-3d' || project.categoryKey === 'brochures') && (
              <span className="absolute bottom-2.5 left-2.5 z-20 px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] text-[#34D399]">
                {project.badge}
              </span>
            )}

            <span className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] font-medium text-[#34D399]">
              <ViewerIcon type={project.viewerType} />
              {project.viewerBadge}
            </span>
          </div>

          {/* Flat Editorial Body */}
          <div className="p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A09B]">
                {project.categoryLabel}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6B65] group-hover:text-[#F2F5F3] transition-colors shrink-0" />
            </div>

            <h3 className="font-display text-sm sm:text-base text-[#F2F5F3] leading-snug line-clamp-1">
              {project.title}
            </h3>

            <p className="text-[#94A09B] text-xs leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>

        {/* Hairline Tags & Sharp Buttons */}
        <div className="px-5 pb-5 pt-0 space-y-3">
          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#222B27]">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-none bg-[#151B18] border border-[#222B27] font-mono text-[10px] text-[#94A09B]"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 3 && (
                <span className="px-1 py-0.5 font-mono text-[10px] text-[#5E6B65]">
                  +{project.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {(project.demoUrl || project.githubUrl) && (
            <div
              className="flex items-center gap-2 pt-1"
              onClick={(e) => e.stopPropagation()}
            >
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-[11px] uppercase tracking-wider font-medium px-3 py-1.5 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Live Site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center p-1.5 rounded-none bg-[#151B18] border border-[#222B27] hover:border-[#F2F5F3] text-[#94A09B] hover:text-[#F2F5F3] transition-colors"
                  title="Source code"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </SpotlightTiltCard>
    </motion.div>
  );
}
