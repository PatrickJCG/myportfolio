import { useMemo, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BrochureSubCategory, Project } from '../types';
import { Flipbook3DViewer } from './viewers/Flipbook3DViewer';

interface BrochureFlipbookShowcaseProps {
  brochures: Project[];
  onOpenFullscreen: (project: Project) => void;
}

interface BrochureChapterDef {
  key: BrochureSubCategory;
  title: string;
  description: string;
  defaultLeadId: string;
}

const CHAPTER_DEFS: BrochureChapterDef[] = [
  {
    key: 'catalogs',
    title: 'Catalogs & Manuals',
    description:
      'Multi-page B2B product catalogs and technical manuals built from print-ready spreads, featuring full 3D page turns and quick catalog scrubbing.',
    defaultLeadId: 'catalog-ei-farm',
  },
  {
    key: 'bifold-4p',
    title: 'Bi-Fold Brochures (4P)',
    description:
      'Four-page commercial sales brochures pairing custom infographic diagrams, trial charts, and crisp chemical specification tables.',
    defaultLeadId: 'brochure-sunpro',
  },
  {
    key: 'double-sided-2p',
    title: 'Double-Sided Technical (2P)',
    description:
      'Compact front-and-back technical sheets engineered for trade shows and distributor binders—flip smoothly in 3D to inspect both faces.',
    defaultLeadId: 'brochure-betaine',
  },
  {
    key: 'spec-sheets',
    title: 'Single-Page Spec Sheets',
    description:
      'Individual single-page product flyers and commodity specs with clear dosage callouts, quality seals, and high-res zoom inspection.',
    defaultLeadId: 'brochure-actmix-broiler',
  },
];

/**
 * Scroll-driven 3D Flipbook Showcase mirroring the T-Shirt scrollytelling architecture.
 * Scrolling past the 4 chapters subtly pivots the sticky 3D Flipbook stage
 * and automatically switches the loaded publication.
 */
export function BrochureFlipbookShowcase({
  brochures,
  onOpenFullscreen,
}: BrochureFlipbookShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const chapters = useMemo(
    () =>
      CHAPTER_DEFS.map((def) => {
        const items = brochures.filter((b) => b.brochureSubCategory === def.key);
        const leadIdx = Math.max(
          0,
          items.findIndex((b) => b.id === def.defaultLeadId)
        );
        return { ...def, items, defaultIdx: leadIdx };
      }).filter((ch) => ch.items.length > 0),
    [brochures]
  );

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [selectedIdxByChapter, setSelectedIdxByChapter] = useState<Record<number, number>>({});

  const count = Math.max(chapters.length, 1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 20%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Gentle horizontal-only scroll pivot applied to the sticky 3D flipbook stage
  const stageRotateY = useTransform(
    smoothProgress,
    [0, 0.33, 0.66, 1],
    [-4.5, 4.5, -4, 4]
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    if (idx !== activeChapterIdx) {
      setActiveChapterIdx(idx);
    }
  });

  const activeChapter = chapters[activeChapterIdx] ?? chapters[0];
  const activeItemIdx =
    selectedIdxByChapter[activeChapterIdx] ?? activeChapter?.defaultIdx ?? 0;
  const activeBrochure = activeChapter?.items[activeItemIdx] ?? activeChapter?.items[0];

  const pickChapterAndItem = (chIdx: number, itemIdx: number) => {
    setActiveChapterIdx(chIdx);
    setSelectedIdxByChapter((prev) => ({ ...prev, [chIdx]: itemIdx }));
  };

  if (!activeChapter || !activeBrochure) return null;

  return (
    <div ref={trackRef} className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT (sticky): Live Scroll-Driven 3D Flipbook Stage */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 sticky top-[64px] z-20">
          <div className="rounded-none bg-[#0F1311] border border-[#222B27] p-4 sm:p-5 flex flex-col justify-between gap-3">
            {/* Top HUD */}
            <div className="flex items-center min-w-0 z-10">
              <span className="font-mono text-[11px] text-[#F2F5F3] truncate uppercase tracking-wide">
                {activeBrochure.title}
              </span>
            </div>

            {/* Scroll-Pivoting 3D Flipbook Frame */}
            <div className="perspective-stage">
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateY: stageRotateY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="will-change-transform"
              >
                <Flipbook3DViewer
                  project={activeBrochure}
                  embedded
                  onOpenFullscreen={() => onOpenFullscreen(activeBrochure)}
                />
              </motion.div>
            </div>

            {/* Bottom Scroll Progress Hairline */}
            <div className="h-[2px] w-full bg-[#222B27] overflow-hidden mt-1">
              <motion.div
                className="h-full origin-left bg-emerald-500"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>

          <p className="hidden lg:block text-center font-mono text-[10px] uppercase tracking-wider text-[#5E6B65] mt-3">
            Scroll chapters to switch publications · Click preview for next page
          </p>
        </div>

        {/* RIGHT: 4 Flat Sharp Scroll Chapters (all 26 brochures & catalogs clickable!) */}
        <div className="lg:col-span-6 space-y-5 py-1">
          {chapters.map((chapter, chIdx) => {
            const isActive = chIdx === activeChapterIdx;
            const chSelectedIdx = selectedIdxByChapter[chIdx] ?? chapter.defaultIdx;

            return (
              <div
                key={chapter.key}
                onClick={() => {
                  if (!isActive) setActiveChapterIdx(chIdx);
                }}
                className={`rounded-none border p-5 sm:p-6 transition-colors duration-200 lg:min-h-[32vh] flex flex-col justify-between gap-5 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F1311] border-[#F2F5F3] opacity-100'
                    : 'bg-[#0D110F] border-[#222B27] opacity-70 hover:opacity-100 hover:border-[#3A4842]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#94A09B] inline-flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-none ${
                          isActive ? 'bg-emerald-500' : 'bg-[#2A3530]'
                        }`}
                      />
                      Group {String(chIdx + 1).padStart(2, '0')}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-none font-mono text-[10px] uppercase tracking-wider ${
                        isActive
                          ? 'bg-[#0B291E] border border-[#1D6B4C] text-[#34D399]'
                          : 'bg-[#151B18] border border-[#222B27] text-[#94A09B]'
                      }`}
                    >
                      {chapter.items.length} {chapter.items.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl text-[#F2F5F3] leading-snug">
                    {chapter.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#94A09B] leading-relaxed">
                    {chapter.description}
                  </p>
                </div>

                {/* Clickable Cover Thumbnail Grid */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {chapter.items.map((item, idx) => {
                      const isItemSelected = isActive && idx === chSelectedIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            pickChapterAndItem(chIdx, idx);
                          }}
                          title={item.title}
                          className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-none border transition-colors text-left ${
                            isItemSelected
                              ? 'bg-[#151B18] border-emerald-500'
                              : 'bg-[#090B0A] border-[#222B27] hover:border-[#94A09B]'
                          }`}
                        >
                          <div className="relative w-full aspect-[3/4] bg-[#0F1311] flex items-center justify-center p-1 overflow-hidden">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain"
                            />
                            {item.badge && (
                              <span
                                className={`absolute bottom-1 right-1 px-1 py-0.5 font-mono text-[8px] leading-none ${
                                  isItemSelected
                                    ? 'bg-emerald-500 text-[#04110B] font-medium'
                                    : 'bg-[#090B0A] border border-[#222B27] text-[#94A09B]'
                                }`}
                              >
                                {item.badge.replace(' Pages', 'P').replace(' Page', 'P')}
                              </span>
                            )}
                          </div>
                          <span
                            className={`font-mono text-[9px] truncate w-full text-center uppercase ${
                              isItemSelected ? 'text-[#34D399]' : 'text-[#94A09B]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#222B27]">
                    <span className="font-mono text-[10px] uppercase text-[#5E6B65]">
                      Click cover to load in flipbook
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenFullscreen(chapter.items[chSelectedIdx] ?? chapter.items[0]);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F2F5F3] hover:text-[#34D399] transition-colors"
                    >
                      Fullscreen
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
