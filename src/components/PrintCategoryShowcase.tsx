import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, Repeat } from 'lucide-react';
import { PrintSubCategory, Project } from '../types';

interface PrintCategoryShowcaseProps {
  prints: Project[];
  onSelectPrint: (project: Project) => void;
}

type PrintFilter = 'all' | PrintSubCategory;

interface PrintGroupDef {
  key: PrintSubCategory;
  title: string;
  subtitle: string;
  gridClass: string;
  stageClass: string;
}

const GROUP_DEFS: PrintGroupDef[] = [
  {
    key: 'ads-banners',
    title: 'Magazine Ads & Exhibition Banner',
    subtitle: 'Full-page A4 print campaigns and large-format 2×5 ft trade show displays.',
    gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4',
    stageClass: 'h-[250px] sm:h-[270px]',
  },
  {
    key: 'calendars-notebooks',
    title: 'Calendars & Corporate Notebook',
    subtitle: 'Multi-page 2025/2026 desktop calendar decks and a 28-page branded notebook system.',
    gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4',
    stageClass: 'h-[220px] sm:h-[240px]',
  },
  {
    key: 'cards-id',
    title: 'Calling Cards & Employee ID',
    subtitle: 'Double-sided corporate calling cards with QR vCards and employee ID badge layouts.',
    gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4',
    stageClass: 'h-[195px] sm:h-[210px]',
  },
];

function PrintTile({
  project,
  onSelect,
  stageClassName,
  dualFace = false,
}: {
  key?: string;
  project: Project;
  onSelect: (project: Project) => void;
  stageClassName: string;
  dualFace?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const canHoverFlip = !dualFace && Boolean(project.flipBackImageUrl);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onMouseEnter={() => canHoverFlip && setHovered(true)}
      onMouseLeave={() => canHoverFlip && setHovered(false)}
      className="group rounded-none border border-[#222B27] hover:border-[#F2F5F3] bg-[#0F1311] transition-colors text-left flex flex-col overflow-hidden"
    >
      {/* Archival Dark Mat Preview Area */}
      <div
        className={`relative w-full bg-[#090B0A] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden ${stageClassName}`}
      >
        {project.badge && (
          <span className="absolute top-2.5 left-2.5 z-10 font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] text-[#34D399]">
            {project.badge}
          </span>
        )}

        {canHoverFlip && (
          <span
            className={`absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-none border transition-colors ${
              hovered
                ? 'bg-[#F2F5F3] border-[#F2F5F3] text-[#090B0A]'
                : 'bg-[#0F1311] border-[#222B27] text-[#94A09B]'
            }`}
          >
            <Repeat className="w-2.5 h-2.5" />
            {hovered ? 'Back' : 'Hover Flip'}
          </span>
        )}

        {!canHoverFlip && project.gallery && project.gallery.length > 1 && (
          <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-none bg-[#0F1311] border border-[#222B27] text-[#94A09B]">
            <Layers className="w-2.5 h-2.5" />
            {project.gallery.length}
          </span>
        )}

        {dualFace && project.flipBackImageUrl ? (
          <div className="flex items-center justify-center gap-3 sm:gap-4 w-full h-full pt-5">
            <div className="flex-1 h-full flex flex-col items-center justify-center gap-1.5 min-w-0">
              <img
                src={project.imageUrl}
                alt={`${project.title} — front`}
                loading="lazy"
                draggable={false}
                className="max-w-full max-h-[calc(100%-16px)] object-contain transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <span className="font-mono text-[8px] uppercase tracking-widest text-[#5E6B65]">
                Front
              </span>
            </div>
            <div className="flex-1 h-full flex flex-col items-center justify-center gap-1.5 min-w-0">
              <img
                src={project.flipBackImageUrl}
                alt={`${project.title} — back`}
                loading="lazy"
                draggable={false}
                className="max-w-full max-h-[calc(100%-16px)] object-contain transition-transform duration-300 group-hover:translate-y-0.5"
              />
              <span className="font-mono text-[8px] uppercase tracking-widest text-[#5E6B65]">
                Back
              </span>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center pt-4">
            <img
              src={project.imageUrl}
              alt={project.title}
              loading="lazy"
              draggable={false}
              className={`max-w-full max-h-full object-contain transition-all duration-300 ${
                canHoverFlip && hovered
                  ? 'opacity-0 scale-95'
                  : 'opacity-100 group-hover:scale-[1.03]'
              }`}
            />
            {canHoverFlip && project.flipBackImageUrl && (
              <img
                src={project.flipBackImageUrl}
                alt={`${project.title} — back`}
                loading="lazy"
                draggable={false}
                className={`absolute inset-0 m-auto max-w-full max-h-full object-contain transition-all duration-300 ${
                  hovered ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-95 pointer-events-none'
                }`}
              />
            )}
          </div>
        )}
      </div>

      {/* Flat Sharp Metadata Strip */}
      <div className="bg-[#0F1311] border-t border-[#222B27] px-3.5 py-2.5 flex items-center justify-between gap-2.5">
        <div className="min-w-0 space-y-0.5">
          <div className="font-display text-[11px] sm:text-xs text-[#F2F5F3] truncate leading-snug">
            {project.title}
          </div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-[#94A09B] truncate">
            {project.categoryLabel}
          </div>
        </div>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#5E6B65] group-hover:text-[#34D399] transition-colors" />
      </div>
    </button>
  );
}

/**
 * Cleanly separated by-category showcase for Print Layouts & Displays:
 * Magazine Ads & Banner, Calendars & Corporate Notebook, and Calling Cards & Employee ID.
 */
export function PrintCategoryShowcase({ prints, onSelectPrint }: PrintCategoryShowcaseProps) {
  const [filter, setFilter] = useState<PrintFilter>('all');

  const counts = useMemo(() => {
    let ads = 0;
    let cal = 0;
    let cards = 0;
    prints.forEach((p) => {
      if (p.printSubCategory === 'ads-banners') ads += 1;
      else if (p.printSubCategory === 'calendars-notebooks') cal += 1;
      else if (p.printSubCategory === 'cards-id') cards += 1;
    });
    return { ads, cal, cards };
  }, [prints]);

  const visibleGroups = useMemo(() => {
    const defs = filter === 'all' ? GROUP_DEFS : GROUP_DEFS.filter((g) => g.key === filter);
    return defs
      .map((def) => ({
        def,
        items: prints.filter((p) => p.printSubCategory === def.key),
      }))
      .filter((g) => g.items.length > 0);
  }, [prints, filter]);

  const filterTabs: { key: PrintFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: prints.length },
    { key: 'ads-banners', label: 'Ads & Banner', count: counts.ads },
    { key: 'calendars-notebooks', label: 'Calendars & Notebook', count: counts.cal },
    { key: 'cards-id', label: 'Calling Cards & ID', count: counts.cards },
  ];

  return (
    <div className="space-y-6">
      {/* Top Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#222B27]">
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-none border font-mono text-[10px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-[#0B291E] border-[#1D6B4C] text-[#34D399]'
                    : 'bg-[#0F1311] border-[#222B27] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={isActive ? 'text-[#34D399]' : 'text-[#5E6B65]'}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10px] uppercase tracking-wider text-[#5E6B65] hidden sm:inline">
          Hover calling cards to flip · Click any item to inspect
        </span>
      </div>

      {/* Separated Category Subsections */}
      <div className="divide-y divide-[#222B27]">
        {visibleGroups.map(({ def, items }) => (
          <div key={def.key} className="py-8 first:pt-2 last:pb-0 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="shrink-0 w-1.5 h-1.5 rounded-none bg-emerald-500" />
                  <h4 className="font-display text-sm sm:text-base text-[#F2F5F3] tracking-wide">
                    {def.title}
                  </h4>
                </div>
                <p className="text-xs text-[#94A09B] max-w-2xl leading-relaxed">
                  {def.subtitle}
                </p>
              </div>

              <span className="self-start sm:self-auto shrink-0 px-2.5 py-1 rounded-none bg-[#0F1311] border border-[#222B27] font-mono text-[10px] uppercase tracking-wider text-[#94A09B]">
                {items.length} {items.length === 1 ? 'Item' : 'Items'}
              </span>
            </div>

            <div className={`grid ${def.gridClass}`}>
              {items.map((item) => (
                <PrintTile
                  key={item.id}
                  project={item}
                  onSelect={onSelectPrint}
                  stageClassName={def.stageClass}
                  dualFace={item.id === 'print-id-ccdi'}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
