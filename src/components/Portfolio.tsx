import React, { useState, useMemo } from 'react';
import { 
  Palette, 
  Globe, 
  Layers, 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  AlertCircle,
  BookOpen,
  CreditCard,
  Shirt,
  Package,
  Megaphone,
  Filter,
  RotateCcw,
  X
} from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ProjectCategoryKey, DeliverableTypeKey, Project } from '../types';
import { useParallax } from '../hooks/useParallax';
import { useViewMode } from '../context/RouteContext';
import { getFilteredProjects, portfolioConfigs } from '../config/portfolioConfig';

export function getDeliverableType(project: Project): DeliverableTypeKey {
  if (project.deliverableType) return project.deliverableType;
  const text = `${project.id} ${project.title} ${project.badge || ''} ${project.categoryLabel} ${project.tags.join(' ')}`.toLowerCase();
  if (text.includes('logo') || text.includes('brand identity') || text.includes('visual system')) return 'brand-identity';
  if (text.includes('brochure') || text.includes('product sheet') || text.includes('spec sheet') || text.includes('flyer')) return 'brochure';
  if (text.includes('card') || text.includes('calling card') || text.includes('business card')) return 'calling-card';
  if (text.includes('tshirt') || text.includes('t-shirt') || text.includes('tee') || text.includes('merchandise')) return 'tshirt';
  if (text.includes('packaging') || text.includes('bottle') || text.includes('sack') || text.includes('booth') || text.includes('3d')) return 'packaging-3d';
  if (text.includes('magazine') || text.includes('tarp') || text.includes('calendar')) return 'print-media';
  if (text.includes('web') || text.includes('site') || text.includes('platform') || text.includes('prototype')) return 'web-app';
  return 'brand-identity';
}

export type DeliverableFilterItem = {
  key: DeliverableTypeKey;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  description: string;
  iconColor: string;
};

const DELIVERABLE_FILTERS: DeliverableFilterItem[] = [
  { key: 'all', label: 'All Deliverables', shortLabel: 'All Work', icon: Sparkles, description: 'Complete design & digital portfolio', iconColor: 'text-teal-600' },
  { key: 'brochure', label: 'Brochures & Flyers', shortLabel: 'Brochures', icon: BookOpen, description: 'Bi-folds, product sheets & sales specs', iconColor: 'text-emerald-600' },
  { key: 'calling-card', label: 'Business & Calling Cards', shortLabel: 'Business Cards', icon: CreditCard, description: 'Executive cards & QR code lockups', iconColor: 'text-blue-600' },
  { key: 'tshirt', label: 'T-Shirts & Graphic Tees', shortLabel: 'T-Shirts', icon: Shirt, description: 'Apparel designs & merch mockups', iconColor: 'text-purple-600' },
  { key: 'packaging-3d', label: '3D & Packaging Mockups', shortLabel: '3D Packaging', icon: Package, description: 'Containers, sacks & 3D booths', iconColor: 'text-teal-600' },
  { key: 'brand-identity', label: 'Brand Systems & Logos', shortLabel: 'Brand Systems', icon: Palette, description: 'Visual identities, typography & logos', iconColor: 'text-rose-600' },
  { key: 'print-media', label: 'Print Ads & Displays', shortLabel: 'Print Ads', icon: Megaphone, description: 'Magazine ads, roll-up banners & calendars', iconColor: 'text-amber-600' },
  { key: 'web-app', label: 'Web Platforms & UI', shortLabel: 'Web UI', icon: Globe, description: 'Corporate web platforms & UI mockups', iconColor: 'text-indigo-600' },
];

export function Portfolio() {
  const mode = useViewMode();
  const config = portfolioConfigs[mode];

  // Mode-filtered project set (e.g. branding+3d-print for /design)
  const modeProjects = useMemo(() => getFilteredProjects(mode), [mode]);

  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey>('all');
  const [activeDeliverable, setActiveDeliverable] = useState<DeliverableTypeKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const parallaxOrbLeft = useParallax(-0.1);
  const parallaxOrbRight = useParallax(0.12);

  // Build category tabs dynamically
  const allowedKeys = config.allowedProjectCategories;
  const showAllCategories = allowedKeys.length === 0 || allowedKeys.includes('all');

  type Tab = { key: ProjectCategoryKey; label: string; icon: React.ElementType; count: number };
  const categories: Tab[] = [
    { key: 'all', label: 'All Work', icon: Sparkles, count: modeProjects.length },
    ...(showAllCategories || allowedKeys.includes('web')
      ? [{ key: 'web' as ProjectCategoryKey, label: 'Web Platforms', icon: Globe, count: modeProjects.filter(p => p.categoryKey === 'web').length }]
      : []),
    ...(showAllCategories || allowedKeys.includes('branding')
      ? [{ key: 'branding' as ProjectCategoryKey, label: 'Brand Systems & UI', icon: Palette, count: modeProjects.filter(p => p.categoryKey === 'branding').length }]
      : []),
    ...(showAllCategories || allowedKeys.includes('3d-print')
      ? [{ key: '3d-print' as ProjectCategoryKey, label: '3D & Functional Design', icon: Layers, count: modeProjects.filter(p => p.categoryKey === '3d-print').length }]
      : []),
  ];

  // Calculate deliverable counts based on current modeProjects and activeCategory
  const deliverableCounts = useMemo(() => {
    const categoryBaseProjects = modeProjects.filter(
      p => activeCategory === 'all' || p.categoryKey === activeCategory
    );
    const counts: Record<DeliverableTypeKey, number> = {
      'all': categoryBaseProjects.length,
      'brochure': 0,
      'calling-card': 0,
      'tshirt': 0,
      'packaging-3d': 0,
      'brand-identity': 0,
      'print-media': 0,
      'web-app': 0,
    };
    categoryBaseProjects.forEach(p => {
      const type = getDeliverableType(p);
      if (counts[type] !== undefined) {
        counts[type] += 1;
      }
    });
    return counts;
  }, [modeProjects, activeCategory]);

  const filteredProjects = useMemo(() => {
    return modeProjects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.categoryKey === activeCategory;
      const deliverableType = getDeliverableType(project);
      const matchesDeliverable = activeDeliverable === 'all' || deliverableType === activeDeliverable;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.categoryLabel.toLowerCase().includes(query) ||
        project.tags.some(tag => tag.toLowerCase().includes(query))
      );
      return matchesCategory && matchesDeliverable && matchesSearch;
    });
  }, [modeProjects, activeCategory, activeDeliverable, searchQuery]);

  const isFilterActive = activeCategory !== 'all' || activeDeliverable !== 'all' || searchQuery.trim() !== '';

  const activeDeliverableObj = DELIVERABLE_FILTERS.find(f => f.key === activeDeliverable);

  return (
    <section id="work" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-200/60 relative">
      {/* Parallax Ambient Orbs */}
      <div
        className="absolute top-1/4 -left-16 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxOrbLeft}px)` }}
      />
      <div
        className="absolute bottom-1/4 -right-16 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxOrbRight}px)` }}
      />

      {/* Header & Title */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Palette className="w-4 h-4" />
            Categorized Work & Portfolio
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-900 mb-3">Project Showcase</h2>
          <p className="text-zinc-600 max-w-xl text-base md:text-lg">
            {mode === 'design'
              ? 'Corporate brand identities, logo systems, merchandise, and 3D product design concepts.'
              : 'Organized portfolio of web application designs, corporate platforms, visual identities, logos, 3D mockups, and merchandise.'}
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
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-2xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-xs"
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

      {/* Mode Filter Tabs (Top Level) */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative z-10">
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
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-teal-600' : 'text-zinc-500'}`} />
                <span>{cat.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${isActive ? 'bg-teal-100 text-teal-800' : 'bg-zinc-200 text-zinc-600'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-xs text-zinc-500 font-medium flex items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Showing <span className="font-bold text-zinc-900">{filteredProjects.length}</span> of {modeProjects.length} projects
        </div>
      </div>

      {/* Deliverable Side Filter Layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start relative z-10">
        
        {/* MOBILE Deliverable Scrollable Filter Bar (< lg screens) */}
        <div className="lg:hidden w-full space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
            <span className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-teal-600" />
              Filter by Deliverable Type
            </span>
            {activeDeliverable !== 'all' && (
              <button 
                onClick={() => setActiveDeliverable('all')}
                className="text-teal-600 hover:underline text-[11px] font-medium"
              >
                Reset Filter
              </button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {DELIVERABLE_FILTERS.map((item) => {
              const Icon = item.icon;
              const count = deliverableCounts[item.key] || 0;
              const isActive = activeDeliverable === item.key;

              if (count === 0 && item.key !== 'all') return null;

              return (
                <button
                  key={item.key}
                  onClick={() => setActiveDeliverable(item.key)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                    isActive
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-teal-400' : item.iconColor}`} />
                  <span>{item.shortLabel}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP Floating Side Filters Sidebar (lg:w-64 xl:w-72) */}
        <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-24 z-20 space-y-4">
          <div className="bg-white/95 backdrop-blur-md border border-zinc-200/90 shadow-md hover:shadow-lg rounded-2xl p-4 md:p-5 space-y-4 transition-all">
            
            {/* Sidebar Header */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-teal-50 text-teal-600 rounded-lg">
                  <Filter className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-zinc-900">Deliverable Type</h3>
                  <p className="text-[11px] text-zinc-500">Filter work by format</p>
                </div>
              </div>
              
              {activeDeliverable !== 'all' && (
                <button
                  onClick={() => setActiveDeliverable('all')}
                  className="p-1 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 rounded-md transition-colors"
                  title="Reset Deliverable Filter"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Side Filter Items Navigation List */}
            <nav className="space-y-1">
              {DELIVERABLE_FILTERS.map((item) => {
                const Icon = item.icon;
                const count = deliverableCounts[item.key] || 0;
                const isActive = activeDeliverable === item.key;

                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveDeliverable(item.key)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs transition-all text-left group ${
                      isActive
                        ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                        : 'text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                        isActive ? 'bg-zinc-800 text-teal-400' : `${item.iconColor} bg-zinc-50 group-hover:bg-white`
                      }`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className="truncate">{item.label}</div>
                      </div>
                    </div>

                    <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-mono shrink-0 ${
                      isActive 
                        ? 'bg-teal-500/20 text-teal-300 font-bold' 
                        : 'bg-zinc-100 text-zinc-500 group-hover:bg-zinc-200/80'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Clear All Filters Action Button */}
            {isFilterActive && (
              <div className="pt-3 border-t border-zinc-100">
                <button
                  onClick={() => {
                    setActiveCategory('all');
                    setActiveDeliverable('all');
                    setSearchQuery('');
                  }}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-700 rounded-xl text-xs font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT Main Project Grid Section */}
        <div className="flex-1 w-full space-y-6">

          {/* Active Filter Indicator Tag Bar */}
          {activeDeliverable !== 'all' && activeDeliverableObj && (
            <div className="flex items-center justify-between px-4 py-2.5 bg-teal-50/80 border border-teal-200/60 rounded-2xl text-xs">
              <div className="flex items-center gap-2 text-teal-900 font-medium">
                <Filter className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Active Deliverable: <strong>{activeDeliverableObj.label}</strong></span>
                <span className="px-2 py-0.5 bg-teal-100 text-teal-800 rounded-full font-bold text-[10px]">
                  {filteredProjects.length} items
                </span>
              </div>
              <button
                onClick={() => setActiveDeliverable('all')}
                className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900 font-bold text-xs hover:underline"
              >
                Clear <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Project Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-fr">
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
              <p className="text-zinc-500 text-sm">
                No projects match the selected deliverable format or search query.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('all'); setActiveDeliverable('all'); }}
                className="px-4 py-2 bg-zinc-900 text-white rounded-full text-xs font-semibold hover:bg-zinc-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
