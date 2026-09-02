import { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Tag, Calendar, Layers } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-zinc-200 overflow-y-auto flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-zinc-900/80 hover:bg-zinc-900 text-white rounded-full transition-all shadow-md hover:scale-105"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Preview Container with Enlarged Blurred Mockup Background */}
        <div className="md:w-1/2 flex items-center justify-center relative min-h-[300px] md:min-h-[450px] overflow-hidden border-r border-zinc-200/60 bg-zinc-100">
          {/* Enlarged & Blurred Background Image */}
          <img 
            src={project.imageUrl} 
            alt="" 
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-90 select-none pointer-events-none"
          />

          {/* Sharp Foreground Image */}
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-contain p-4 md:p-6 max-h-[70vh] relative z-10 drop-shadow-xl"
          />
          {project.badge && (
            <span className="absolute top-4 left-4 z-20 px-3.5 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold shadow-md">
              {project.badge}
            </span>
          )}
        </div>

        {/* Details Container */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block mb-1">
                {project.categoryLabel}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-zinc-900 leading-tight">
                {project.title}
              </h3>
            </div>

            <p className="text-zinc-600 text-sm md:text-base leading-relaxed">
              {project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-zinc-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-teal-600" />
                  Key Deliverables & Highlights
                </h4>
                <ul className="space-y-1.5">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-zinc-700 text-xs md:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-6 pt-4 border-t border-zinc-100">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-zinc-600" />
                Tools & Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-zinc-100 text-zinc-800 rounded-lg text-xs font-medium border border-zinc-200/60">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            {(project.demoUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {project.demoUrl && (
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-full text-sm transition-all shadow-md hover:shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Live Website
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-5 py-2.5 rounded-full text-sm transition-all shadow-sm"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
