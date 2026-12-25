import React, { lazy, Suspense, useMemo, useState } from 'react';
import {
  Shirt,
  Palette,
  BookOpen,
  CreditCard,
  Package,
  Megaphone,
  Globe,
} from 'lucide-react';
import { TShirtScrollShowcase } from './TShirtScrollShowcase';
import { BrochureFlipbookShowcase } from './BrochureFlipbookShowcase';
import { LogoScrollShowcase } from './LogoScrollShowcase';
import { PrintCategoryShowcase } from './PrintCategoryShowcase';
import { Project, ProjectCategoryKey } from '../types';
import { useViewMode } from '../context/RouteContext';
import { getFilteredProjects } from '../config/portfolioConfig';
import { SHOWCASE_CATEGORIES } from '../data';

const ProjectCard = lazy(() =>
  import('./ProjectCard').then((m) => ({ default: m.ProjectCard }))
);
const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const CATEGORY_ICONS: Record<Exclude<ProjectCategoryKey, 'all'>, React.ElementType> = {
  apparel: Shirt,
  'brand-identity': Palette,
  brochures: BookOpen,
  stationery: CreditCard,
  'packaging-3d': Package,
  'print-displays': Megaphone,
  'web-ui': Globe,
};

export function Portfolio() {
  const mode = useViewMode();
  const modeProjects = useMemo(() => getFilteredProjects(mode), [mode]);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedDesignId, setSelectedDesignId] = useState<string | undefined>(undefined);

  const openProject = (project: Project, designId?: string) => {
    setSelectedProject(project);
    setSelectedDesignId(designId);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setSelectedDesignId(undefined);
  };

  const projectsByCategory = useMemo(() => {
    const map: Record<Exclude<ProjectCategoryKey, 'all'>, Project[]> = {
      apparel: [],
      'brand-identity': [],
      brochures: [],
      stationery: [],
      'packaging-3d': [],
      'print-displays': [],
      'web-ui': [],
    };
    modeProjects.forEach((p) => {
      map[p.categoryKey].push(p);
    });
    return map;
  }, [modeProjects]);

  const totalApparelGraphics = useMemo(
    () =>
      projectsByCategory.apparel.reduce(
        (sum, col) => sum + (col.apparelDesigns?.length ?? 0),
        0
      ),
    [projectsByCategory.apparel]
  );

  // Only show categories that contain designs, sequentially re-indexed 01..N
  const activeCategories = useMemo(
    () =>
      SHOWCASE_CATEGORIES.filter((cat) => projectsByCategory[cat.key].length > 0).map(
        (cat, idx) => ({
          ...cat,
          displayIndex: String(idx + 1).padStart(2, '0'),
        })
      ),
    [projectsByCategory]
  );

  return (
    <section id="work" className="border-t border-[#222B27]">
      {/* Showcase Header & Category Jump Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-10 space-y-7">
        <div className="space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
            Selected Work
          </h2>
          <p className="text-sm md:text-base text-[#94A09B] max-w-2xl">
            Apparel graphics, brand identities, brochures, and print layouts — including all {totalApparelGraphics} T-shirt designs live in 3D.
          </p>
        </div>

        {/* Sharp Flat Section Jump Nav */}
        <nav
          aria-label="Jump to project category section"
          className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
        >
          {activeCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.key];
            const items = projectsByCategory[cat.key];
            const badgeCount =
              cat.key === 'apparel' ? totalApparelGraphics : items.length;

            return (
              <a
                key={cat.key}
                href={`#showcase-${cat.key}`}
                className="shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-none bg-[#0F1311] border border-[#222B27] hover:border-[#F2F5F3] font-mono text-[11px] uppercase tracking-wider text-[#C7D0CC] hover:text-[#F2F5F3] transition-colors"
              >
                <span className="text-[10px] text-[#5E6B65]">{cat.displayIndex}</span>
                <Icon className="w-3.5 h-3.5 text-[#94A09B]" />
                <span>{cat.shortLabel}</span>
                <span className="font-mono text-[10px] text-[#F2F5F3]">
                  {badgeCount}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Separated Category Sections */}
      <div className="divide-y divide-[#222B27]">
        {activeCategories.map((cat) => {
          const items = projectsByCategory[cat.key];
          const isApparel = cat.key === 'apparel';
          const isBrandShowcase = cat.key === 'brand-identity';

          return (
            <div
              key={cat.key}
              id={`showcase-${cat.key}`}
              className={`scroll-mt-20 max-w-7xl mx-auto px-6 md:px-10 ${
                isBrandShowcase ? 'py-4 md:py-6' : 'py-16 md:py-20'
              }`}
            >
              {/* Category Section Header */}
              {!isBrandShowcase && (
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#5E6B65] tabular-nums">
                        {cat.displayIndex}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-[#F2F5F3] leading-snug">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#94A09B] max-w-2xl leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <span className="self-start sm:self-auto shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                    {isApparel
                      ? `${items.length} Series / ${totalApparelGraphics} Designs`
                      : `${items.length} ${items.length === 1 ? 'Project' : 'Projects'}`}
                  </span>
                </div>
              )}

              {/* Section Body */}
              {isApparel ? (
                <TShirtScrollShowcase
                  collections={items}
                  onOpenStudio={openProject}
                />
              ) : isBrandShowcase ? (
                <LogoScrollShowcase
                  logos={items}
                  categoryMeta={{ ...cat, index: cat.displayIndex }}
                  onSelectLogo={(p) => openProject(p)}
                />
              ) : cat.key === 'brochures' ? (
                <BrochureFlipbookShowcase
                  brochures={items}
                  onOpenFullscreen={(p) => openProject(p)}
                />
              ) : cat.key === 'print-displays' ? (
                <PrintCategoryShowcase
                  prints={items}
                  onSelectPrint={(p) => openProject(p)}
                />
              ) : (
                <Suspense fallback={null}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((project, idx) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={idx}
                        onSelect={(p) => openProject(p)}
                      />
                    ))}
                  </div>
                </Suspense>
              )}
            </div>
          );
        })}
      </div>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            initialDesignId={selectedDesignId}
            onClose={closeModal}
          />
        </Suspense>
      )}
    </section>
  );
}
