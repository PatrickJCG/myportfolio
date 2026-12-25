import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Repeat,
  ChevronsLeft,
  ChevronsRight,
  Maximize2,
} from 'lucide-react';
import { Project } from '../../types';

interface Flipbook3DViewerProps {
  project: Project;
  embedded?: boolean;
  onOpenFullscreen?: () => void;
}

interface SpreadPair {
  left: string | null;
  right: string | null;
  label: string;
}

interface FlipAnimState {
  id: number;
  dir: 'next' | 'prev';
  toIndex: number;
  frontImg: string | null;
  backImg: string | null;
}

function buildSpreads(pages: string[]): SpreadPair[] {
  if (pages.length === 0) return [];
  const total = pages.length;
  const spreads: SpreadPair[] = [
    { left: null, right: pages[0], label: `Cover · 1/${total}` },
  ];

  let i = 1;
  while (i < total) {
    const left = pages[i];
    const right = i + 1 < total ? pages[i + 1] : null;
    if (left && right) {
      spreads.push({
        left,
        right,
        label: `Pages ${i + 1}–${i + 2} / ${total}`,
      });
    } else {
      spreads.push({
        left,
        right: null,
        label: `Back · ${total}/${total}`,
      });
    }
    i += 2;
  }

  return spreads;
}

function FloatingSideControls({
  zoomed,
  onToggleZoom,
  onOpenFullscreen,
  onFlip,
}: {
  zoomed: boolean;
  onToggleZoom: () => void;
  onOpenFullscreen?: () => void;
  onFlip?: () => void;
}) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="shrink-0 flex flex-col items-center gap-2.5 self-center z-20"
    >
      {onOpenFullscreen && (
        <button
          type="button"
          onClick={onOpenFullscreen}
          title="Fullscreen viewer"
          aria-label="Open fullscreen viewer"
          className="w-11 sm:w-12 py-2.5 flex flex-col items-center justify-center gap-1 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] border border-[#F2F5F3] font-mono text-[8px] uppercase tracking-wider font-medium transition-colors"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Full</span>
        </button>
      )}
      <button
        type="button"
        onClick={onToggleZoom}
        title={zoomed ? 'Reset zoom' : 'Zoom 1.8×'}
        aria-label={zoomed ? 'Reset zoom' : 'Zoom in'}
        className={`w-11 sm:w-12 py-2.5 flex flex-col items-center justify-center gap-1 rounded-none border font-mono text-[8px] uppercase tracking-wider transition-colors ${
          zoomed
            ? 'bg-[#0B291E] border-[#1D6B4C] text-[#34D399]'
            : 'bg-[#151B18] border-[#2C3732] text-[#D0D8D4] hover:text-[#F2F5F3] hover:border-[#F2F5F3]'
        }`}
      >
        {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
        <span>{zoomed ? 'Reset' : 'Zoom'}</span>
      </button>
      {onFlip && (
        <button
          type="button"
          onClick={onFlip}
          title="Flip sheet"
          aria-label="Flip front and back"
          className="w-11 sm:w-12 py-2.5 flex flex-col items-center justify-center gap-1 rounded-none bg-[#151B18] border border-[#2C3732] text-[#D0D8D4] hover:text-[#F2F5F3] hover:border-[#F2F5F3] font-mono text-[8px] uppercase tracking-wider transition-colors"
        >
          <Repeat className="w-3.5 h-3.5" />
          <span>Flip</span>
        </button>
      )}
    </div>
  );
}

/**
 * Interactive N-Page 3D Flipbook Viewer.
 * - pages.length >= 3: True multi-page 3D page-turning book (catalogs, bi-folds, 3-page series)
 * - pages.length === 2: Interactive 180° double-sided 3D sheet flip
 * - pages.length <= 1: Single-page zoomable sheet stage
 */
export function Flipbook3DViewer({
  project,
  embedded = false,
  onOpenFullscreen,
}: Flipbook3DViewerProps) {
  const pages = project.flipbookPages ?? [];
  const aspect = project.pageAspectRatio ?? 0.73;

  if (pages.length === 2) {
    return (
      <DoubleSidedFlip3D
        project={project}
        pages={pages}
        aspect={aspect}
        embedded={embedded}
        onOpenFullscreen={onOpenFullscreen}
      />
    );
  }

  if (pages.length >= 3) {
    return (
      <MultiPageFlipbook3D
        project={project}
        pages={pages}
        aspect={aspect}
        embedded={embedded}
        onOpenFullscreen={onOpenFullscreen}
      />
    );
  }

  return (
    <SinglePageSheetViewer
      project={project}
      embedded={embedded}
      onOpenFullscreen={onOpenFullscreen}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MODE A: True Multi-Page 3D Book (3p, 4p Bi-Fold, 16p, 68p, 74p Catalogs!)
// ─────────────────────────────────────────────────────────────────────────────

function MultiPageFlipbook3D({
  project,
  pages,
  aspect,
  embedded = false,
  onOpenFullscreen,
}: {
  project: Project;
  pages: string[];
  aspect: number;
  embedded?: boolean;
  onOpenFullscreen?: () => void;
}) {
  const spreads = useMemo(() => buildSpreads(pages), [pages]);
  const totalSpreads = spreads.length;
  const shouldReduceMotion = useReducedMotion();

  const [spreadIdx, setSpreadIdx] = useState(0);
  const [flip, setFlip] = useState<FlipAnimState | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const flipCounterRef = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomTargetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSpreadIdx(0);
    setFlip(null);
    setZoomed(false);
    if (zoomTargetRef.current) zoomTargetRef.current.style.transformOrigin = '50% 50%';
  }, [project.id]);

  useEffect(() => {
    if (!zoomed && zoomTargetRef.current) {
      zoomTargetRef.current.style.transformOrigin = '50% 50%';
    }
  }, [zoomed]);

  // Preload neighboring spreads so turning pages feels instantaneous
  useEffect(() => {
    const candidates = [spreadIdx - 1, spreadIdx, spreadIdx + 1, spreadIdx + 2];
    candidates.forEach((idx) => {
      const s = spreads[idx];
      if (!s) return;
      [s.left, s.right].forEach((src) => {
        if (!src) return;
        const img = new Image();
        img.src = src;
      });
    });
  }, [spreadIdx, spreads]);

  const goToSpread = (target: number) => {
    const clamped = Math.max(0, Math.min(totalSpreads - 1, target));
    if (clamped === spreadIdx || flip) return;
    setZoomed(false);

    // Adjacent page turn -> animate real 3D turning leaf!
    if (!shouldReduceMotion && Math.abs(clamped - spreadIdx) === 1) {
      const dir = clamped > spreadIdx ? 'next' : 'prev';
      const cur = spreads[spreadIdx];
      const nxt = spreads[clamped];
      flipCounterRef.current += 1;
      setFlip({
        id: flipCounterRef.current,
        dir,
        toIndex: clamped,
        frontImg: dir === 'next' ? cur.right : nxt.right,
        backImg: dir === 'next' ? nxt.left : cur.left,
      });
      return;
    }

    // Scrubber jump -> instant switch
    setSpreadIdx(clamped);
  };

  const advanceNext = () => {
    if (flip) return;
    if (spreadIdx < totalSpreads - 1) {
      goToSpread(spreadIdx + 1);
    } else {
      goToSpread(0);
    }
  };

  // Keyboard ← / → navigation (only in fullscreen modal to avoid hijacking inline scroll/keys)
  useEffect(() => {
    if (embedded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goToSpread(spreadIdx + 1);
      else if (e.key === 'ArrowLeft') goToSpread(spreadIdx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedded, spreadIdx, flip, totalSpreads]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed || !zoomTargetRef.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    zoomTargetRef.current.style.transformOrigin = `${px}% ${py}%`;
  };

  const current = spreads[spreadIdx] ?? spreads[0];
  const target = flip ? spreads[flip.toIndex] : current;

  // Base static pages visible underneath the animated turning leaf
  const baseLeft = flip
    ? flip.dir === 'next'
      ? current.left
      : target.left
    : current.left;
  const baseRight = flip
    ? flip.dir === 'next'
      ? target.right
      : current.right
    : current.right;

  // Determine visual horizontal shift so closed Front Cover / Back Cover sit dead-center
  const displaySpread = flip ? target : current;
  const isClosedFront = !displaySpread.left && Boolean(displaySpread.right);
  const isClosedBack = Boolean(displaySpread.left) && !displaySpread.right;
  const shiftX = isClosedFront ? '-25%' : isClosedBack ? '25%' : '0%';

  // Match open 2-page spread aspect ratio precisely without flex-height collapse
  const spreadAspect = aspect * 2;
  const maxBookWidth = Math.min(600, Math.round(410 * spreadAspect));

  return (
    <div
      className={`flex flex-col h-full w-full justify-between select-none ${
        embedded ? 'gap-2.5' : 'p-4 sm:p-5 gap-3'
      }`}
    >
      {/* Main 3D Book Stage + Floating Side Controls */}
      <div className="flex items-stretch gap-4 sm:gap-5 flex-1 min-h-0">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onClick={() => {
            if (zoomed) setZoomed(false);
            else advanceNext();
          }}
          className={`relative flex-1 min-w-0 flex items-center justify-center perspective-stage overflow-hidden bg-[#090B0A] border border-[#222B27] ${
            embedded
              ? 'min-h-[210px] sm:min-h-[310px] lg:min-h-[350px] p-2.5 sm:p-4'
              : 'min-h-[290px] sm:min-h-[400px] p-3 sm:p-6'
          } ${zoomed ? 'cursor-zoom-out' : 'cursor-pointer'}`}
        >
        <motion.div
          ref={zoomTargetRef}
          animate={{
            x: zoomed ? '0%' : shiftX,
            scale: zoomed ? 1.85 : 1,
          }}
          transition={{ type: 'spring', stiffness: 170, damping: 26 }}
          style={{
            aspectRatio: `${spreadAspect}`,
            maxWidth: `${maxBookWidth}px`,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full preserve-3d will-change-transform"
        >
          {/* BASE LEFT PAGE (clicks bubble to stage to advance next) */}
          <div
            className={`absolute inset-y-0 left-0 w-1/2 overflow-hidden ${
              baseLeft
                ? 'bg-white border border-[#222B27] border-r-0'
                : 'pointer-events-none'
            }`}
          >
            {baseLeft && (
              <>
                <img
                  src={baseLeft}
                  alt={`${project.title} left page`}
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-fill"
                />
                {/* Center spine gutter crease */}
                <div className="absolute inset-y-0 right-0 w-6 pointer-events-none bg-gradient-to-l from-black/25 via-black/5 to-transparent" />
              </>
            )}
          </div>

          {/* BASE RIGHT PAGE (clicks bubble to stage to advance next) */}
          <div
            className={`absolute inset-y-0 left-1/2 w-1/2 overflow-hidden ${
              baseRight
                ? 'bg-white border border-[#222B27]'
                : 'pointer-events-none'
            }`}
          >
            {baseRight && (
              <>
                <img
                  src={baseRight}
                  alt={`${project.title} right page`}
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-fill"
                />
                {/* Center spine gutter crease */}
                <div className="absolute inset-y-0 left-0 w-6 pointer-events-none bg-gradient-to-r from-black/25 via-black/5 to-transparent" />
                {spreadIdx === 0 && !flip && (
                  <span className="absolute bottom-3 right-3 px-2 py-1 rounded-none bg-[#090B0A] font-mono text-[9px] uppercase tracking-wider text-[#F2F5F3]">
                    Click to open →
                  </span>
                )}
              </>
            )}
          </div>

          {/* ANIMATED 3D TURNING LEAF */}
          {flip && (
            <motion.div
              key={flip.id}
              initial={{ rotateY: flip.dir === 'next' ? 0 : -180 }}
              animate={{ rotateY: flip.dir === 'next' ? -180 : 0 }}
              transition={{ duration: 0.48, ease: [0.32, 0.72, 0, 1] }}
              onAnimationComplete={() => {
                const nextIdx = flip.toIndex;
                setSpreadIdx(nextIdx);
                setFlip(null);
              }}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                zIndex: 30,
              }}
              className="absolute inset-y-0 left-1/2 w-1/2 pointer-events-none will-change-transform"
            >
              {/* Leaf Front Face (right side when flat at 0°) */}
              <div className="absolute inset-0 backface-hidden overflow-hidden bg-white border border-[#222B27]">
                {flip.frontImg && (
                  <img
                    src={flip.frontImg}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-fill"
                  />
                )}
                <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/28 via-black/8 to-transparent" />
              </div>

              {/* Leaf Back Face (left side when flipped to -180°) */}
              <div
                className="absolute inset-0 backface-hidden overflow-hidden bg-white border border-[#222B27]"
                style={{ transform: 'rotateY(180deg)' }}
              >
                {flip.backImg && (
                  <img
                    src={flip.backImg}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-fill"
                  />
                )}
                <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black/28 via-black/8 to-transparent" />
              </div>
            </motion.div>
          )}
        </motion.div>
        </div>

        <FloatingSideControls
          zoomed={zoomed}
          onToggleZoom={() => setZoomed((z) => !z)}
          onOpenFullscreen={onOpenFullscreen}
        />
      </div>

      {/* Bottom Controls + Catalog Page Scrubber */}
      <div className="space-y-2.5 z-20">
        {totalSpreads > 4 && (
          <div className="flex items-center gap-2.5 px-0.5">
            <span className="font-mono text-[9px] uppercase text-[#5E6B65] shrink-0">
              Jump
            </span>
            <input
              type="range"
              min={0}
              max={totalSpreads - 1}
              value={flip ? flip.toIndex : spreadIdx}
              onChange={(e) => goToSpread(Number(e.target.value))}
              aria-label="Scrub catalog pages"
              className="flex-1 h-1 accent-emerald-500 bg-[#222B27] appearance-none cursor-pointer"
            />
            <span className="font-mono text-[9px] text-[#94A09B] shrink-0 tabular-nums">
              {spreadIdx + 1}/{totalSpreads}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {totalSpreads > 4 && (
              <button
                type="button"
                disabled={spreadIdx === 0 || Boolean(flip)}
                onClick={() => goToSpread(0)}
                aria-label="Jump to cover"
                className="p-2 rounded-none bg-[#0F1311] border border-[#222B27] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] disabled:opacity-30 transition-colors"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              disabled={spreadIdx === 0 || Boolean(flip)}
              onClick={() => goToSpread(spreadIdx - 1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#0F1311] border border-[#222B27] text-[#F2F5F3] hover:border-[#F2F5F3] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
          </div>

          {totalSpreads <= 8 ? (
            <div className="flex items-center gap-1.5">
              {spreads.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSpread(idx)}
                  aria-label={`Go to ${s.label}`}
                  className={`h-1.5 rounded-none transition-all duration-200 ${
                    spreadIdx === idx
                      ? 'w-6 bg-emerald-500'
                      : 'w-2 bg-[#222B27] hover:bg-[#3A4842]'
                  }`}
                />
              ))}
            </div>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#5E6B65] hidden sm:inline">
              Click preview for next page · ← / → to navigate
            </span>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={spreadIdx === totalSpreads - 1 || Boolean(flip)}
              onClick={() => goToSpread(spreadIdx + 1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#F2F5F3] text-[#090B0A] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {spreadIdx === 0 ? 'Open' : 'Next'}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            {totalSpreads > 4 && (
              <button
                type="button"
                disabled={spreadIdx === totalSpreads - 1 || Boolean(flip)}
                onClick={() => goToSpread(totalSpreads - 1)}
                aria-label="Jump to back cover"
                className="p-2 rounded-none bg-[#0F1311] border border-[#222B27] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] disabled:opacity-30 transition-colors"
              >
                <ChevronsRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MODE B: Double-Sided 2-Page 3D Flipper (Betaine, Montcare, CSP, etc.)
// ─────────────────────────────────────────────────────────────────────────────

function DoubleSidedFlip3D({
  project,
  pages,
  aspect,
  embedded = false,
  onOpenFullscreen,
}: {
  project: Project;
  pages: string[];
  aspect: number;
  embedded?: boolean;
  onOpenFullscreen?: () => void;
}) {
  const [isBack, setIsBack] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomTargetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsBack(false);
    setZoomed(false);
    if (zoomTargetRef.current) zoomTargetRef.current.style.transformOrigin = '50% 50%';
  }, [project.id]);

  useEffect(() => {
    if (!zoomed && zoomTargetRef.current) {
      zoomTargetRef.current.style.transformOrigin = '50% 50%';
    }
  }, [zoomed]);

  useEffect(() => {
    if (embedded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        setZoomed(false);
        setIsBack((b) => !b);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedded]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed || !zoomTargetRef.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    zoomTargetRef.current.style.transformOrigin = `${px}% ${py}%`;
  };

  return (
    <div
      className={`flex flex-col h-full w-full justify-between select-none ${
        embedded ? 'gap-2.5' : 'p-4 sm:p-5 gap-3'
      }`}
    >
      {/* Center 3D Double-Sided Sheet + Floating Side Controls */}
      <div className="flex items-stretch gap-4 sm:gap-5 flex-1 min-h-0">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onClick={() => {
            if (zoomed) setZoomed(false);
            else setIsBack((b) => !b);
          }}
          className={`relative flex-1 min-w-0 flex items-center justify-center perspective-stage overflow-hidden bg-[#090B0A] border border-[#222B27] ${
            embedded
              ? 'min-h-[220px] sm:min-h-[320px] lg:min-h-[360px] p-3'
              : 'min-h-[300px] sm:min-h-[410px] p-4'
          } ${zoomed ? 'cursor-zoom-out' : 'cursor-pointer'}`}
        >
        <motion.div
          ref={zoomTargetRef}
          animate={{
            rotateY: isBack ? 180 : 0,
            scale: zoomed ? 1.85 : 1,
          }}
          transition={{ type: 'spring', stiffness: 150, damping: 22 }}
          style={{
            aspectRatio: `${aspect}`,
            transformStyle: 'preserve-3d',
          }}
          className={`relative preserve-3d will-change-transform ${
            aspect > 1.1
              ? embedded
                ? 'w-[240px] sm:w-[320px]'
                : 'w-[280px] sm:w-[440px]'
              : embedded
                ? 'w-[155px] sm:w-[225px] lg:w-[250px]'
                : 'w-[225px] sm:w-[295px]'
          }`}
        >
          {/* Front Face */}
          <div className="absolute inset-0 backface-hidden bg-white border border-[#222B27] overflow-hidden">
            <img
              src={pages[0]}
              alt={`${project.title} front`}
              decoding="async"
              draggable={false}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Back Face */}
          <div
            className="absolute inset-0 backface-hidden bg-white border border-[#222B27] overflow-hidden"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <img
              src={pages[1]}
              alt={`${project.title} back`}
              decoding="async"
              draggable={false}
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>
        </div>

        <FloatingSideControls
          zoomed={zoomed}
          onToggleZoom={() => setZoomed((z) => !z)}
          onOpenFullscreen={onOpenFullscreen}
          onFlip={() => {
            setZoomed(false);
            setIsBack((b) => !b);
          }}
        />
      </div>

      {/* Caption */}
      <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#5E6B65]">
        <span>Click sheet or press ← / → to flip front & back</span>
        <span>{isBack ? 'Back · 2/2' : 'Front · 1/2'}</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MODE C: Single-Page Spec Sheet Viewer
// ─────────────────────────────────────────────────────────────────────────────

function SinglePageSheetViewer({
  project,
  embedded = false,
  onOpenFullscreen,
}: {
  project: Project;
  embedded?: boolean;
  onOpenFullscreen?: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomTargetRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setZoomed(false);
    if (zoomTargetRef.current) zoomTargetRef.current.style.transformOrigin = '50% 50%';
  }, [project.id]);

  useEffect(() => {
    if (!zoomed && zoomTargetRef.current) {
      zoomTargetRef.current.style.transformOrigin = '50% 50%';
    }
  }, [zoomed]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed || !zoomTargetRef.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    zoomTargetRef.current.style.transformOrigin = `${px}% ${py}%`;
  };

  return (
    <div
      className={`flex flex-col h-full w-full justify-between select-none ${
        embedded ? 'gap-2.5' : 'p-4 sm:p-5 gap-3'
      }`}
    >
      <div className="flex items-stretch gap-4 sm:gap-5 flex-1 min-h-0">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onClick={() => {
            if (zoomed) setZoomed(false);
            else if (onOpenFullscreen) onOpenFullscreen();
            else setZoomed(true);
          }}
          className={`relative flex-1 min-w-0 flex items-center justify-center overflow-hidden bg-[#090B0A] border border-[#222B27] ${
            embedded
              ? 'min-h-[220px] sm:min-h-[320px] lg:min-h-[360px] p-4'
              : 'min-h-[300px] sm:min-h-[410px] p-4'
          } ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
        >
          <motion.img
            ref={zoomTargetRef}
            src={project.imageUrl}
            alt={project.title}
            decoding="async"
            draggable={false}
            animate={{ scale: zoomed ? 1.85 : 1 }}
            transition={{ type: 'spring', stiffness: 170, damping: 26 }}
            className={`${
              embedded ? 'max-h-[340px]' : 'max-h-[420px]'
            } w-auto object-contain will-change-transform`}
          />
        </div>

        <FloatingSideControls
          zoomed={zoomed}
          onToggleZoom={() => setZoomed((z) => !z)}
          onOpenFullscreen={onOpenFullscreen}
        />
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#5E6B65]">
        <span>Click sheet to inspect</span>
        <span>Single Sheet</span>
      </div>
    </div>
  );
}
