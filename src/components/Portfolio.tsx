import { useState, useMemo } from 'react';
import { Palette, Globe, Layers, Sparkles, Search, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { projects } from '../data';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ProjectCategoryKey, Project } from '../types';
import { useParallax } from '../hooks/useParallax';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const parallaxOrbLeft = useParallax(-0.1);
  const parallaxOrbRight = useParallax(0.12);

  const categories: { key: ProjectCategoryKey; label: string; icon: any; count: number }[] = [
    { key: 'all', label: 'All Projects', icon: Sparkles, count: projects.length },
    { key: 'web', label: 'Web Platforms & Apps', icon: Globe, count: projects.filter(p => p.categoryKey === 'web').length },
    { key: 'branding', label: 'Brand Identity & Logos', icon: Palette, count: projects.filter(p => p.categoryKey === 'branding').length },
    { key: '3d-print', label: '3D & Print Design', icon: Layers, count: projects.filter(p => p.categoryKey === '3d-print').length }
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.categoryKey === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.categoryLabel.toLowerCase().includes(query) ||
        project.tags.some(tag => tag.toLowerCase().includes(query))
      );
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="work" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-200/60 relative overflow-hidden">
      {/* Parallax Ambient Orbs */}
      <div 
        className="absolute top-1/4 -left-16 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxOrbLeft}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -right-16 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxOrbRight}px)` }}
      />

      {/* Header & Title */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Palette className="w-4 h-4" />
            Categorized Work & Portfolio
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-900 mb-3">Project Showcase</h2>
          <p className="text-zinc-600 max-w-xl text-base md:text-lg">
            Organized portfolio of web application designs, corporate platforms, visual identities, logos, 3D mockups, and merchandise.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input 
            type="text"
            placeholder="Search by keyword, tool, or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-2xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all shadow-xs"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-400 hover:text-zinc-600"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2 bg-zinc-100/90 p-1.5 rounded-2xl border border-zinc-200/60">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200/80 font-semibold' 
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-purple-600' : 'text-zinc-500'}`} />
                <span>{cat.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${isActive ? 'bg-purple-100 text-purple-800' : 'bg-zinc-200 text-zinc-600'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-xs text-zinc-500 font-medium flex items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Showing <span className="font-bold text-zinc-900">{filteredProjects.length}</span> of {projects.length} projects
        </div>
      </div>

      {/* Grid of Projects (Concise, Smaller Cards in 4 Columns) */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 auto-rows-fr">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-zinc-50 rounded-3xl border border-dashed border-zinc-300 max-w-md mx-auto space-y-3">
          <AlertCircle className="w-8 h-8 text-zinc-400 mx-auto" />
          <h3 className="font-display text-lg font-bold text-zinc-800">No matching projects found</h3>
          <p className="text-zinc-500 text-sm">Try searching for a different keyword or switch category filters.</p>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="px-4 py-2 bg-zinc-900 text-white rounded-full text-xs font-semibold hover:bg-zinc-800 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}



