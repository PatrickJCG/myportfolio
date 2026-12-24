import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PrintSubCategory, Project } from '../types';

interface PrintCategoryShowcaseProps {
  prints: Project[];
  onSelectPrint: (project: Project) => void;
}

interface PrintGroupDef {
  key: PrintSubCategory;
  title: string;
  subtitle: string;
  heightClass: string;
  expandedFlexClass: string;
}

const GROUP_DEFS: PrintGroupDef[] = [
  {
    key: 'ads-banners',
    title: 'Magazine Ads & Exhibition Banner',
    subtitle: 'Full-page A4 print campaigns and large-format 2×5 ft trade show displays.',
    heightClass: 'md:h-[430px]',
    expandedFlexClass: 'flex-[4.5]',
  },
  {
    key: 'calendars-notebooks',
    title: 'Calendars & Corporate Notebook',
    subtitle: 'Multi-page 2025/2026 desktop calendar decks and a 28-page branded notebook system.',
    heightClass: 'md:h-[390px]',
    expandedFlexClass: 'flex-[4]',
  },
  {
    key: 'cards-id',
    title: 'Calling Cards & Employee ID',
    subtitle: 'Double-sided corporate calling cards with QR vCards and employee ID badge layouts.',
    heightClass: 'md:h-[340px]',
    expandedFlexClass: 'flex-[5]',
  },
];

function ExpandedArtwork({ project, compact = false }: { project: Project; compact?: boolean }) {
  if (project.flipBackImageUrl) {
    return (
      <div
        className={`flex items-center justify-center gap-3 sm:gap-5 w-full h-full ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
      >
        <div className="flex-1 h-full flex flex-col items-center justify-center gap-1.5 min-w-0">
          <img
            src={project.imageUrl}
            alt={`${project.title} — front`}
            loading="lazy"
            draggable={false}
            className="max-w-full max-h-[calc(100%-18px)] object-contain"
          />
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#94A09B]">
            Front
          </span>
        </div>
        <div className="flex-1 h-full flex flex-col items-center justify-center gap-1.5 min-w-0">
          <img
            src={project.flipBackImageUrl}
            alt={`${project.title} — back`}
            loading="lazy"
            draggable={false}
            className="max-w-full max-h-[calc(100%-18px)] object-contain"
          />
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#94A09B]">
            Back
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <img
        src={project.imageUrl}
        alt={project.title}
        loading="lazy"
        draggable={false}
        className="max-w-full max-h-full object-contain"
      />
    </div>
  );
}

function AccordionGroup({
  group,
  items,
  onSelectPrint,
}: {
  key?: string;
  group: PrintGroupDef;
  items: Project[];
  onSelectPrint: (project: Project) => void;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const shouldReduceMotion = useReducedMotion();

  const resolvedActiveId = items.some((i) => i.id === activeId)
    ? activeId
    : items[0]?.id ?? '';

  return (
    <div className="py-8 first:pt-2 last:pb-0 space-y-5">
      {/* Group Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="shrink-0 w-1.5 h-1.5 rounded-none bg-emerald-500" />
            <h4 className="font-display text-sm sm:text-base text-[#F2F5F3] tracking-wide">
              {group.title}
            </h4>
          </div>
          <p className="text-xs text-[#94A09B] max-w-2xl leading-relaxed">
            {group.subtitle}
          </p>
        </div>

        <span className="self-start sm:self-auto shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#5E6B65]">
          {items.length} {items.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {/* Desktop Horizontal Image Accordion */}
      <div className={`hidden md:flex items-stretch gap-2.5 ${group.heightClass}`}>
        {items.map((item, idx) => {
          const isActive = item.id === resolvedActiveId;

          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onMouseEnter={() => {
                if (!isActive) setActiveId(item.id);
              }}
              onFocus={() => {
                if (!isActive) setActiveId(item.id);
              }}
              onClick={() => {
                if (isActive) onSelectPrint(item);
                else setActiveId(item.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isActive) onSelectPrint(item);
                  else setActiveId(item.id);
                }
              }}
              className={`group relative rounded-none border overflow-hidden flex flex-col cursor-pointer outline-none focus-visible:border-[#F2F5F3] ${
                shouldReduceMotion
                  ? ''
                  : 'transition-[flex-grow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
              } ${
                isActive
                  ? `${group.expandedFlexClass} border-[#F2F5F3] bg-[#0F1311]`
                  : 'flex-[1] min-w-[74px] border-[#222B27] hover:border-[#3A4842] bg-[#090B0A]'
              }`}
            >
              {isActive ? (
                <>
                  {/* Thin 2px Emerald Active Bar */}
                  <div className="h-[2px] w-full bg-emerald-500 shrink-0" />

                  {/* Expanded Artwork Stage */}
                  <motion.div
                    key={item.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex-1 min-h-0 bg-[#090B0A] overflow-hidden"
                  >
                    <ExpandedArtwork project={item} />
                  </motion.div>

                  {/* Bottom Metadata Strip */}
                  <div className="shrink-0 bg-[#0F1311] border-t border-[#222B27] px-4 py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-display text-xs sm:text-sm text-[#F2F5F3] truncate leading-snug">
                        {item.title}
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#F2F5F3]/80">
                        {item.badge && <span>{item.badge}</span>}
                        {item.badge && <span className="text-[#5E6B65]">·</span>}
                        <span className="text-[#94A09B] truncate">{item.categoryLabel}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPrint(item);
                      }}
                      className="shrink-0 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F2F5F3] hover:text-[#34D399] transition-colors"
                    >
                      Inspect
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Dimmed Background Preview Slice */}
                  <img
                    src={item.imageUrl}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 transition-opacity duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#090B0A]/65 group-hover:bg-[#090B0A]/50 transition-colors duration-300"
                  />

                  {/* Vertical Slice Overlay */}
                  <div className="relative z-10 flex flex-col items-center justify-between h-full py-4 px-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#F2F5F3] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <span className="[writing-mode:vertical-rl] rotate-180 font-display text-[11px] tracking-wider text-[#D0D8D4] group-hover:text-[#F2F5F3] truncate max-h-[240px] transition-colors">
                      {item.title}
                    </span>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Vertical Image Accordion */}
      <div className="flex flex-col gap-2 md:hidden">
        {items.map((item) => {
          const isActive = item.id === resolvedActiveId;
          return (
            <div
              key={item.id}
              className={`rounded-none border overflow-hidden transition-colors ${
                isActive
                  ? 'border-[#F2F5F3] bg-[#0F1311]'
                  : 'border-[#222B27] bg-[#0F1311]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveId(isActive ? '' : item.id)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="font-display text-xs text-[#F2F5F3] truncate">
                    {item.title}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-[#F2F5F3]/80">
                    {item.badge && <span>{item.badge}</span>}
                    {item.badge && <span className="text-[#5E6B65]">·</span>}
                    <span className="text-[#94A09B] truncate">{item.categoryLabel}</span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[#94A09B] transition-transform duration-300 ${
                    isActive ? 'rotate-180 text-[#F2F5F3]' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="h-[240px] bg-[#090B0A] border-t border-[#222B27]">
                      <ExpandedArtwork project={item} compact />
                    </div>
                    <div className="px-4 py-2.5 border-t border-[#222B27] flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => onSelectPrint(item)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F2F5F3] hover:text-[#34D399] transition-colors"
                      >
                        Inspect
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive Image Accordion Showcase for Print Layouts & Displays,
 * separated into Magazine Ads & Banner, Calendars & Notebook, and Calling Cards & ID.
 */
export function PrintCategoryShowcase({ prints, onSelectPrint }: PrintCategoryShowcaseProps) {
  const visibleGroups = useMemo(
    () =>
      GROUP_DEFS.map((def) => ({
        def,
        items: prints.filter((p) => p.printSubCategory === def.key),
      })).filter((g) => g.items.length > 0),
    [prints]
  );

  return (
    <div className="divide-y divide-[#222B27]">
      {visibleGroups.map(({ def, items }) => (
        <AccordionGroup
          key={def.key}
          group={def}
          items={items}
          onSelectPrint={onSelectPrint}
        />
      ))}
    </div>
  );
}
