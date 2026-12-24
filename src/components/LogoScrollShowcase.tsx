import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Palette } from 'lucide-react';
import { LogoSubCategory, Project } from '../types';
import { ShowcaseCategoryMeta } from '../data';

interface LogoScrollShowcaseProps {
  logos: Project[];
  categoryMeta?: ShowcaseCategoryMeta;
  onSelectLogo: (project: Project) => void;
}

interface LogoGroupDef {
  key: LogoSubCategory;
  title: string;
  direction: 'left' | 'right';
}

const GROUP_DEFS: LogoGroupDef[] = [
  {
    key: 'original-marks',
    title: 'Original Marks',
    direction: 'left',
  },
  {
    key: 'vector-redraw',
    title: 'Vector Redraw',
    direction: 'right',
  },
];

const END_HOLD_PX = 280;

function OppositeLogoRail({
  group,
  items,
  direction,
  smoothProgress,
  scrollYProgress,
  clampedEnd,
  useStickyLock,
  onMeasureShift,
  onSelectLogo,
}: {
  key?: string;
  group: LogoGroupDef;
  items: Project[];
  direction: 'left' | 'right';
  smoothProgress: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  clampedEnd: number;
  useStickyLock: boolean;
  onMeasureShift: (key: LogoSubCategory, shift: number) => void;
  onSelectLogo: (project: Project) => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxShift, setMaxShift] = useState(0);
  const [atStart, setAtStart] = useState(direction === 'left');
  const [atEnd, setAtEnd] = useState(direction === 'right');

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const next = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxShift(next);
      onMeasureShift(group.key, next);
    };

    measure();
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [group.key, items.length, onMeasureShift]);

  const scrollBaseX = useTransform(
    smoothProgress,
    [0, clampedEnd, 1],
    direction === 'left' ? [0, -maxShift, -maxShift] : [-maxShift, 0, 0]
  );

  const rawManualShift = useMotionValue(0);
  const smoothManual = useSpring(rawManualShift, { stiffness: 180, damping: 28 });

  const x = useTransform(
    [scrollBaseX, smoothManual],
    ([base, manual]: number[]) =>
      maxShift <= 0 ? 0 : Math.max(-maxShift, Math.min(0, base + manual))
  );

  // When the user scrolls vertically again, clear any manual side-button nudge smoothly
  useMotionValueEvent(scrollYProgress, 'change', () => {
    if (rawManualShift.get() !== 0) {
      rawManualShift.set(0);
    }
  });

  const syncBounds = useCallback(
    (curX: number) => {
      if (maxShift <= 1) {
        setAtStart(true);
        setAtEnd(true);
        return;
      }
      setAtStart(curX >= -2);
      setAtEnd(curX <= -maxShift + 2);
    },
    [maxShift]
  );

  useEffect(() => {
    if (!useStickyLock) {
      const vp = viewportRef.current;
      if (!vp) return;
      const updateNativeBounds = () => {
        const maxNative = Math.max(0, vp.scrollWidth - vp.clientWidth);
        setAtStart(vp.scrollLeft <= 2);
        setAtEnd(vp.scrollLeft >= maxNative - 2);
      };
      updateNativeBounds();
      vp.addEventListener('scroll', updateNativeBounds, { passive: true });
      return () => vp.removeEventListener('scroll', updateNativeBounds);
    }
    syncBounds(x.get());
  }, [useStickyLock, maxShift, syncBounds, x]);

  useMotionValueEvent(x, 'change', (latest) => {
    if (useStickyLock) syncBounds(latest);
  });

  const handleNudge = (dir: 'left' | 'right') => {
    const vp = viewportRef.current;
    const step = Math.min(360, Math.round((vp?.clientWidth ?? 480) * 0.65));

    if (!useStickyLock) {
      if (!vp) return;
      vp.scrollBy({
        left: dir === 'right' ? step : -step,
        behavior: 'smooth',
      });
      return;
    }

    if (maxShift <= 0) return;
    const currentX = x.get();
    const targetX =
      dir === 'right'
        ? Math.max(-maxShift, currentX - step)
        : Math.min(0, currentX + step);
    rawManualShift.set(targetX - scrollBaseX.get());
  };

  return (
    <div className="space-y-1">
      {/* Compact Group Header (no sub-numbering) */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="shrink-0 w-1.5 h-1.5 rounded-none bg-emerald-500" />
          <h4 className="font-display text-xs sm:text-sm text-[#F2F5F3] truncate tracking-wide">
            {group.title}
          </h4>
          <span className="font-mono text-[10px] uppercase text-[#5E6B65] shrink-0">
            · {items.length}
          </span>
        </div>

        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#5E6B65] shrink-0">
          {direction === 'left' ? '← Scrolls Left' : 'Scrolls Right →'}
        </span>
      </div>

      {/* Flanking Side Navigation Buttons + Horizontal Viewport */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => handleNudge('left')}
          disabled={atStart}
          aria-label={`Scroll ${group.title} left`}
          className="shrink-0 rounded-none w-8 sm:w-10 py-4 flex items-center justify-center bg-[#0F1311] border border-[#222B27] hover:border-[#F2F5F3] text-[#D0D8D4] hover:text-[#F2F5F3] disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={viewportRef}
          className={`flex-1 min-w-0 border border-[#222B27] bg-[#0D110F] p-2 sm:p-2.5 ${
            useStickyLock ? 'overflow-hidden' : 'overflow-x-auto scrollbar-none'
          }`}
        >
          <motion.div
            ref={trackRef}
            style={useStickyLock ? { x } : undefined}
            className="flex items-stretch gap-3.5 w-max will-change-transform"
          >
            {items.map((logo) => (
              <button
                key={logo.id}
                type="button"
                onClick={() => onSelectLogo(logo)}
                className="group w-[250px] sm:w-[295px] lg:w-[320px] shrink-0 rounded-none border border-[#222B27] hover:border-[#F2F5F3] bg-[#0F1311] transition-colors flex flex-col overflow-hidden text-left"
              >
                {/* Top Full-Color Panel */}
                <div className="relative h-[68px] sm:h-[78px] w-full bg-[#F2F5F3] px-4 py-2 flex items-center justify-center">
                  <span className="absolute top-1.5 right-1.5 font-mono text-[8px] uppercase tracking-widest px-1 py-0.5 bg-white border border-[#CBD3CF] text-[#3A4842]">
                    Color
                  </span>
                  <img
                    src={logo.imageUrl}
                    alt={`${logo.title} — full color`}
                    loading="lazy"
                    draggable={false}
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Middle Monochrome Split (All-White & All-Black) */}
                <div className="grid grid-cols-2 border-t border-[#222B27]">
                  <div className="relative h-[50px] sm:h-[58px] bg-[#090B0A] p-2 sm:p-2.5 flex items-center justify-center border-r border-[#222B27]">
                    <span className="absolute top-1 left-1 font-mono text-[7px] uppercase tracking-widest px-1 py-0.5 bg-[#0F1311] border border-[#222B27] text-[#94A09B] leading-none">
                      White
                    </span>
                    <img
                      src={logo.logoWhiteUrl || logo.imageUrl}
                      alt={`${logo.title} — all-white`}
                      loading="lazy"
                      draggable={false}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="relative h-[50px] sm:h-[58px] bg-[#F2F5F3] p-2 sm:p-2.5 flex items-center justify-center">
                    <span className="absolute top-1 left-1 font-mono text-[7px] uppercase tracking-widest px-1 py-0.5 bg-white border border-[#CBD3CF] text-[#3A4842] leading-none">
                      Black
                    </span>
                    <img
                      src={logo.logoBlackUrl || logo.imageUrl}
                      alt={`${logo.title} — all-black`}
                      loading="lazy"
                      draggable={false}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </div>

                {/* Footer Strip */}
                <div className="bg-[#0F1311] border-t border-[#222B27] px-3 py-1.5 flex items-center justify-between gap-2">
                  <div className="font-display text-[11px] sm:text-xs text-[#F2F5F3] truncate leading-snug">
                    {logo.title}
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#5E6B65] group-hover:text-[#34D399] transition-colors" />
                </div>
              </button>
            ))}
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => handleNudge('right')}
          disabled={atEnd}
          aria-label={`Scroll ${group.title} right`}
          className="shrink-0 rounded-none w-8 sm:w-10 py-4 flex items-center justify-center bg-[#0F1311] border border-[#222B27] hover:border-[#F2F5F3] text-[#D0D8D4] hover:text-[#F2F5F3] disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/**
 * Unified sticky horizontal scroll-lock showcase displaying BOTH Original Marks and
 * Vector Redraw simultaneously inside one viewport. Scrolling vertically drives the two
 * rails in opposite horizontal directions with a short dwell hold at the end, and each
 * panel has clickable left/right side buttons for direct navigation.
 */
export function LogoScrollShowcase({
  logos,
  categoryMeta,
  onSelectLogo,
}: LogoScrollShowcaseProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [shifts, setShifts] = useState<Record<LogoSubCategory, number>>({
    'original-marks': 0,
    'vector-redraw': 0,
  });

  const handleMeasureShift = useCallback((key: LogoSubCategory, shift: number) => {
    setShifts((prev) => (prev[key] === shift ? prev : { ...prev, [key]: shift }));
  }, []);

  const originalLogos = useMemo(
    () => logos.filter((l) => l.logoSubCategory === 'original-marks'),
    [logos]
  );
  const redrawLogos = useMemo(
    () => logos.filter((l) => l.logoSubCategory === 'vector-redraw'),
    [logos]
  );

  const maxOverallShift = Math.max(shifts['original-marks'], shifts['vector-redraw']);
  const scrollPx = Math.round(maxOverallShift * 0.9);
  const totalScrollPx = scrollPx + END_HOLD_PX;
  const rawEndFraction = totalScrollPx > 0 ? scrollPx / totalScrollPx : 1;
  const clampedEnd = Math.min(0.95, Math.max(0.5, rawEndFraction));
  const useStickyLock = !shouldReduceMotion && maxOverallShift > 0;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const barScale = useTransform(smoothProgress, [0, clampedEnd, 1], [0, 1, 1]);

  const railItems: Record<LogoSubCategory, Project[]> = {
    'original-marks': originalLogos,
    'vector-redraw': redrawLogos,
  };

  return (
    <div
      ref={runwayRef}
      style={{ height: useStickyLock ? `calc(100vh + ${totalScrollPx}px)` : 'auto' }}
      className="relative"
    >
      <div
        className={
          useStickyLock
            ? 'sticky top-0 h-screen flex flex-col justify-center pt-[68px] pb-3 gap-2.5 sm:gap-3'
            : 'flex flex-col gap-5 py-8'
        }
      >
        {/* Pinned Category Section Header */}
        {categoryMeta && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 pb-1">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] font-medium text-[#94A09B] tracking-widest">
                  {categoryMeta.index}
                </span>
                <span className="h-px w-5 bg-[#3A4842]" />
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] uppercase tracking-wider text-[#34D399]">
                  <Palette className="w-3 h-3" />
                  {categoryMeta.viewerLabel}
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl md:text-2xl text-[#F2F5F3] leading-tight">
                {categoryMeta.label}
              </h3>
              <p className="text-xs text-[#94A09B] max-w-2xl leading-relaxed">
                {categoryMeta.description}
              </p>
            </div>

            <span className="self-start sm:self-auto shrink-0 px-3 py-1 rounded-none bg-[#0F1311] border border-[#222B27] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#94A09B]">
              2 Groups / {logos.length} Logos
            </span>
          </div>
        )}

        {GROUP_DEFS.map((group) => {
          const items = railItems[group.key];
          if (items.length === 0) return null;
          return (
            <OppositeLogoRail
              key={group.key}
              group={group}
              items={items}
              direction={group.direction}
              smoothProgress={smoothProgress}
              scrollYProgress={scrollYProgress}
              clampedEnd={clampedEnd}
              useStickyLock={useStickyLock}
              onMeasureShift={handleMeasureShift}
              onSelectLogo={onSelectLogo}
            />
          );
        })}

        {/* Shared Bottom 2px Emerald Scroll Progress Hairline */}
        <div className="space-y-1.5 pt-1">
          <div className="h-[2px] w-full bg-[#222B27] overflow-hidden">
            <motion.div
              className="h-full origin-left bg-emerald-500"
              style={{ scaleX: useStickyLock ? barScale : 1 }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#5E6B65]">
            <span>Scroll to glide both panels in opposite directions</span>
            <span className="hidden sm:inline">Use side arrows or click any card</span>
          </div>
        </div>
      </div>
    </div>
  );
}
