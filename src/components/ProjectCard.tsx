import { ExternalLink, Github, Maximize2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  key?: string;
  project: Project;
  onSelect?: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <div 
      onClick={() => onSelect && onSelect(project)}
      className="group relative overflow-hidden bg-white border border-zinc-200/80 shadow-xs hover:shadow-xl rounded-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between cursor-pointer h-full"
    >
      <div>
        {/* Compact Image Banner with Enlarged Blurred Mockup Background */}
        <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 relative group/img border-b border-zinc-100">
          {/* Enlarged & Blurred Background Image */}
          <img 
            src={project.imageUrl} 
            alt="" 
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-90 select-none pointer-events-none"
          />
          {/* Main Image */}
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-105 p-2 drop-shadow-sm"
            loading="lazy"
          />
          <div className="absolute inset-0 z-20 bg-black/20 backdrop-blur-[1px] opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md text-zinc-900 rounded-full text-[11px] font-semibold shadow-md transform translate-y-1 group-hover/img:translate-y-0 transition-transform">
              <Maximize2 className="w-3 h-3 text-teal-600" />
              Quick View
            </span>
          </div>

          {project.badge && (
            <span className="absolute top-2.5 right-2.5 z-20 px-2.5 py-0.5 bg-zinc-900/80 backdrop-blur-md text-white rounded-full text-[10px] font-semibold tracking-wide shadow-xs">
              {project.badge}
            </span>
          )}
        </div>

        {/* Compact Content Body */}
        <div className="p-4 sm:p-5 space-y-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 block mb-0.5">
              {project.categoryLabel}
            </span>
            <h3 className="font-display text-base font-bold text-zinc-900 leading-snug group-hover:text-teal-600 transition-colors line-clamp-1">
              {project.title}
            </h3>
          </div>

          <p className="text-zinc-600 text-xs leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer Tags & Buttons */}
      <div className="p-4 sm:p-5 pt-0 space-y-3">
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-2 border-t border-zinc-100">
            {project.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-zinc-100 text-zinc-700 rounded text-[10px] font-medium">
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="px-1.5 py-0.5 text-zinc-400 text-[10px] font-medium">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {(project.demoUrl || project.githubUrl) && (
          <div className="flex items-center gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
            {project.demoUrl && (
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-2xs"
              >
                <ExternalLink className="w-3 h-3" />
                Visit Website
              </a>
            )}
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-lg transition-colors"
                title="Code Repository"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
