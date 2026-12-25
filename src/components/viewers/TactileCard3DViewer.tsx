import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, useReducedMotion } from 'motion/react';
import { Repeat, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { Project } from '../../types';

interface TactileCard3DViewerProps {
  project: Project;
}

/**
 * Tactile 3D Card Viewer:
 * - 'card-flip' (Apparel T-Shirts): 180° 3D spring flip between Studio Mockup & Isolated Vector Artwork
 * - 'tactile-card' (Business Cards): Cursor-tilted 3D matte card with dynamic specular sheen & zoom
 */
export function TactileCard3DViewer({ project }: TactileCard3DViewerProps) {
  const canFlip = project.viewerType === 'card-flip' && Boolean(project.flipBackImageUrl);
  const [isFlipped, setIsFlipped] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const zoomTargetRef = useRef<HTMLImageElement>(null);
  const rawTiltX = useMotionValue(4);
  const rawTiltY = useMotionValue(-6);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const tiltX = useSpring(rawTiltX, { stiffness: 200, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 200, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(380px circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.16), transparent 60%)`;

  useEffect(() => {
    setIsFlipped(false);
    setZoomed(false);
    if (zoomTargetRef.current) zoomTargetRef.current.style.transformOrigin = '50% 50%';
  }, [project.id]);

  useEffect(() => {
    if (!zoomed && zoomTargetRef.current) {
      zoomTargetRef.current.style.transformOrigin = '50% 50%';
    }
  }, [zoomed]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    sheenX.set(px * 100);
    sheenY.set(py * 100);

    if (zoomed) {
      if (zoomTargetRef.current) {
        zoomTargetRef.current.style.transformOrigin = `${px * 100}% ${py * 100}%`;
      }
      return;
    }

    if (!shouldReduceMotion) {
      rawTiltY.set((px - 0.5) * 20);
      rawTiltX.set((0.5 - py) * 14);
    }
  };

  const handleMouseLeave = () => {
    rawTiltX.set(4);
    rawTiltY.set(-6);
  };

  const handleCardAction = () => {
    if (canFlip) {
      setIsFlipped((f) => !f);
    } else {
      setZoomed((z) => !z);
    }
  };

  return (
    <div className="flex flex-col h-full w-full justify-between p-4 sm:p-6 gap-4 select-none">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-2 z-20">
        {canFlip ? (
          <div className="inline-flex items-center bg-[#0F1311] border border-[#222B27] rounded-none">
            <button
              type="button"
              onClick={() => setIsFlipped(false)}
              className={`px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
                !isFlipped
                  ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                  : 'text-[#94A09B] hover:text-[#F2F5F3]'
              }`}
            >
              Mockup
            </button>
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className={`px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
                isFlipped
                  ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                  : 'text-[#94A09B] hover:text-[#F2F5F3]'
              }`}
            >
              Vector Art
            </button>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#F2F5F3]">
            <Sparkles className="w-3 h-3" />
            3D Card Finish
          </span>
        )}

        {canFlip ? (
          <button
            type="button"
            onClick={() => setIsFlipped((f) => !f)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#F2F5F3] text-[#090B0A] hover:bg-white transition-colors font-medium"
          >
            <Repeat className="w-3.5 h-3.5" />
            Flip 180°
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#0F1311] border border-[#222B27] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] transition-colors"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            {zoomed ? 'Reset' : 'Inspect'}
          </button>
        )}
      </div>

      {/* 3D Card Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardAction}
        className={`relative flex-1 flex items-center justify-center min-h-[300px] sm:min-h-[400px] perspective-stage overflow-hidden ${
          canFlip ? 'cursor-pointer' : zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
        }`}
      >
        {/* Ground shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 w-2/3 h-10 rounded-full blur-2xl bg-black/70 pointer-events-none"
        />

        <motion.div
          style={
            shouldReduceMotion || zoomed
              ? undefined
              : {
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative flex items-center justify-center w-full max-w-[440px]"
        >
          {canFlip ? (
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 150, damping: 22 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full aspect-square max-h-[390px] will-change-transform"
            >
              {/* Front Face: Studio Apparel Mockup */}
              <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-[#121D19] ring-1 ring-emerald-200/15 shadow-[0_28px_60px_rgba(0,0,0,0.6)] flex items-center justify-center p-2">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-contain rounded-xl"
                />
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: sheenBg }}
                />
              </div>

              {/* Back Face: Isolated Vector Print Artwork (light mat so dark outlines pop) */}
              <div
                className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-[#F5F7F6] ring-1 ring-emerald-400/30 shadow-[0_28px_60px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center p-6"
                style={{ transform: 'rotateY(180deg)' }}
              >
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-none bg-[#090B0A] text-[#34D399] font-mono text-[10px] tracking-wider uppercase">
                  Print Vector Art
                </span>
                <img
                  src={project.flipBackImageUrl}
                  alt={`${project.title} flat vector artwork`}
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
            </motion.div>
          ) : (
            <div className="relative w-full overflow-hidden rounded-2xl ring-1 ring-emerald-200/15 shadow-[0_28px_60px_rgba(0,0,0,0.62)] bg-[#0E1613]">
              <motion.img
                ref={zoomTargetRef}
                src={project.imageUrl}
                alt={project.title}
                decoding="async"
                animate={{ scale: zoomed ? 1.85 : 1 }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                className="w-full max-h-[390px] object-contain"
              />
              {!zoomed && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: sheenBg }}
                />
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#5C7368]">
        <span>
          {canFlip
            ? 'Click garment to flip 180° · Move cursor for 3D tilt'
            : 'Move cursor for specular sheen · Click card to zoom'}
        </span>
        <span className="hidden sm:inline text-emerald-400/70">
          {canFlip ? 'Front / Back' : '3D Card'}
        </span>
      </div>
    </div>
  );
}
