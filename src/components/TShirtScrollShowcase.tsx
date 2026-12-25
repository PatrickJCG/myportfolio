import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { Project } from '../types';
import { SHIRT_COLORWAYS } from '../constants/shirtColorways';
import type { CameraPreset } from './viewers/ThreeShirtCanvas';

const ThreeShirtCanvas = lazy(() =>
  import('./viewers/ThreeShirtCanvas').then((m) => ({ default: m.ThreeShirtCanvas }))
);

interface TShirtScrollShowcaseProps {
  collections: Project[];
  onOpenStudio: (project: Project, initialDesignId?: string) => void;
}

const QUICK_VIEWS: { key: CameraPreset; label: string }[] = [
  { key: 'front', label: 'Front' },
  { key: 'three-quarter', label: '3/4' },
];

/**
 * Flat, sharp-edged scroll-driven WebGL 3D T-Shirt Showcase.
 */
export function TShirtScrollShowcase({
  collections,
  onOpenStudio,
}: TShirtScrollShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [selectedDesignByChapter, setSelectedDesignByChapter] = useState<Record<number, number>>({});
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('three-quarter');
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [shouldMount3D, setShouldMount3D] = useState(false);

  const scrollAngleYRef = useRef(0);
  const scrollTiltXRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || shouldMount3D) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shouldMount3D]);

  const count = Math.max(collections.length, 1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 20%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!shouldReduceMotion) {
      // Horizontal-only left/right scroll rotation across the 4 collections
      scrollAngleYRef.current = Math.sin(latest * Math.PI * 2) * 0.48;
      scrollTiltXRef.current = 0;
    }

    const idx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    if (idx !== activeChapterIdx) {
      setActiveChapterIdx(idx);
    }
  });

  const activeCollection = collections[activeChapterIdx] ?? collections[0];
  const chapterDesigns = activeCollection?.apparelDesigns ?? [];
  const activeDesignIdx = selectedDesignByChapter[activeChapterIdx] ?? 0;
  const activeDesign = chapterDesigns[activeDesignIdx] ?? chapterDesigns[0];

  const pickChapterAndDesign = (chIdx: number, designIdx: number) => {
    setActiveChapterIdx(chIdx);
    setSelectedDesignByChapter((prev) => ({ ...prev, [chIdx]: designIdx }));
  };

  if (!activeCollection || !activeDesign) return null;

  return (
    <div ref={trackRef} className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT (sticky): Flat Sharp WebGL 3D Stage */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 sticky top-[64px] z-20">
          <div className="rounded-none bg-[#0F1311] border border-[#222B27] p-4 sm:p-5 flex flex-col justify-between gap-3 sm:gap-4">
            {/* Top HUD */}
            <div className="flex items-center justify-between gap-2 z-10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="shrink-0 font-mono text-[10px] font-medium text-[#F2F5F3]">
                  {String(activeChapterIdx + 1).padStart(2, '0')} / {String(collections.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] text-[#F2F5F3] truncate uppercase tracking-wide">
                  {activeDesign.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenStudio(activeCollection, activeDesign.id)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-[10px] uppercase tracking-wider font-medium transition-colors"
              >
                <Maximize2 className="w-3 h-3" />
                <span className="hidden sm:inline">3D Studio</span>
                <span className="sm:hidden">Open</span>
              </button>
            </div>

            {/* Real WebGL 3D T-Shirt Canvas */}
            <div className="relative w-full h-[240px] sm:h-[380px] lg:h-[430px] bg-[#090B0A] border border-[#222B27] cursor-grab active:cursor-grabbing">
              {shouldMount3D ? (
                <Suspense
                  fallback={
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 pointer-events-none">
                      <div className="w-7 h-7 rounded-none border-2 border-[#222B27] border-t-[#F2F5F3] animate-spin" />
                      <span className="font-mono text-[10px] tracking-widest uppercase text-[#94A09B]">
                        Loading 3D Model…
                      </span>
                    </div>
                  }
                >
                  <ThreeShirtCanvas
                    artworkUrl={activeDesign.artworkUrl}
                    color="black"
                    printFinish="matte"
                    enableDragSpin
                    scrollAngleYRef={scrollAngleYRef}
                    scrollTiltXRef={scrollTiltXRef}
                    cameraPreset={cameraPreset}
                    cameraTrigger={cameraTrigger}
                  />
                </Suspense>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 pointer-events-none">
                  <div className="w-7 h-7 rounded-none border-2 border-[#222B27] border-t-[#F2F5F3] animate-spin" />
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[#94A09B]">
                    Loading 3D Model…
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Controls: Sharp Camera Angles + Flat Progress */}
            <div className="space-y-3 z-10">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center bg-[#090B0A] border border-[#222B27] rounded-none">
                  {QUICK_VIEWS.map((view) => {
                    const isActive = cameraPreset === view.key;
                    return (
                      <button
                        key={view.key}
                        type="button"
                        onClick={() => {
                          setCameraPreset(view.key);
                          setCameraTrigger((t) => t + 1);
                        }}
                        className={`px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          isActive
                            ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                            : 'text-[#94A09B] hover:text-[#F2F5F3]'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>

                <span className="hidden sm:inline font-mono text-[10px] uppercase text-[#5E6B65] truncate">
                  {activeDesign.subtitle}
                </span>
              </div>

              <div className="h-[2px] w-full bg-[#222B27] overflow-hidden">
                <motion.div
                  className="h-full origin-left bg-emerald-500"
                  style={{ scaleX: smoothProgress }}
                />
              </div>
            </div>
          </div>

          <p className="hidden lg:block text-center font-mono text-[10px] uppercase tracking-wider text-[#5E6B65] mt-3">
            Scroll chapters to rotate left/right & morph · Drag horizontally to inspect
          </p>
        </div>

        {/* RIGHT: 4 Flat Sharp Scroll Chapters */}
        <div className="lg:col-span-6 space-y-5 py-1">
          {collections.map((collection, chIdx) => {
            const isActive = chIdx === activeChapterIdx;
            const designs = collection.apparelDesigns ?? [];
            const chSelectedIdx = selectedDesignByChapter[chIdx] ?? 0;

            return (
              <div
                key={collection.id}
                onClick={() => {
                  if (!isActive) {
                    setActiveChapterIdx(chIdx);
                  }
                }}
                className={`rounded-none border p-5 sm:p-6 transition-colors duration-200 lg:min-h-[32vh] flex flex-col justify-between gap-5 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F1311] border-[#F2F5F3] opacity-100'
                    : 'bg-[#0D110F] border-[#222B27] opacity-70 hover:opacity-100 hover:border-[#3A4842]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg sm:text-xl text-[#F2F5F3] leading-snug">
                      {collection.title}
                    </h3>

                    <span
                      className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                        isActive ? 'text-[#F2F5F3]' : 'text-[#94A09B]'
                      }`}
                    >
                      {designs.length} Designs
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#94A09B] leading-relaxed">
                    {collection.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {designs.map((design, dIdx) => {
                      const isDesignSelected = isActive && dIdx === chSelectedIdx;
                      return (
                        <button
                          key={design.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            pickChapterAndDesign(chIdx, dIdx);
                          }}
                          title={design.title}
                          className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-none border transition-colors text-left ${
                            isDesignSelected
                              ? 'bg-[#151B18] border-emerald-500'
                              : 'bg-[#090B0A] border-[#222B27] hover:border-[#94A09B]'
                          }`}
                        >
                          <div
                            className="w-full aspect-square rounded-none flex items-center justify-center p-1.5"
                            style={{ backgroundColor: SHIRT_COLORWAYS[design.defaultColor].base }}
                          >
                            <img
                              src={design.artworkUrl}
                              alt={design.title}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                          <span
                            className={`font-mono text-[9px] truncate w-full text-center uppercase ${
                              isDesignSelected ? 'text-[#34D399]' : 'text-[#94A09B]'
                            }`}
                          >
                            {design.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#222B27]">
                    <span className="font-mono text-[10px] uppercase text-[#5E6B65]">
                      Click graphic to apply
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenStudio(collection, designs[chSelectedIdx]?.id);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F2F5F3] hover:text-[#34D399] transition-colors"
                    >
                      3D Studio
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
