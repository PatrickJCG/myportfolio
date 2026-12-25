import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
  AnimatePresence,
} from 'motion/react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { Project } from '../../types';

interface StudioStage3DViewerProps {
  project: Project;
}

/**
 * 3D Studio Depth Stage for Brand Identity Systems, 3D Packaging/Spatial Booths & Print Displays.
 * Features cursor 3D tilt, rim-light sheen, multi-asset gallery switcher, and 1.8× zoom-and-pan inspector.
 */
export function StudioStage3DViewer({ project }: StudioStage3DViewerProps) {
  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ label: project.badge || 'Primary View', imageUrl: project.imageUrl }];

  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const zoomTargetRef = useRef<HTMLImageElement>(null);
  const rawTiltX = useMotionValue(2);
  const rawTiltY = useMotionValue(-3);
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(35);

  const tiltX = useSpring(rawTiltX, { stiffness: 190, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 190, damping: 24 });
  const rimLight = useMotionTemplate`radial-gradient(420px circle at ${lightX}% ${lightY}%, rgba(52, 211, 153, 0.14), transparent 62%)`;

  useEffect(() => {
    setActiveIdx(0);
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

    lightX.set(px * 100);
    lightY.set(py * 100);

    if (zoomed) {
      if (zoomTargetRef.current) {
        zoomTargetRef.current.style.transformOrigin = `${px * 100}% ${py * 100}%`;
      }
      return;
    }

    if (!shouldReduceMotion) {
      rawTiltY.set((px - 0.5) * 14);
      rawTiltX.set((0.5 - py) * 10);
    }
  };

  const handleMouseLeave = () => {
    rawTiltX.set(2);
    rawTiltY.set(-3);
  };

  const activeItem = gallery[activeIdx] || gallery[0];
  const isLightSurface = activeItem.surface === 'light';
  const isDarkLogoSurface = activeItem.surface === 'dark';

  return (
    <div className="flex flex-col h-full w-full justify-between p-4 sm:p-6 gap-4 select-none">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-2 z-20">
        <span className="font-mono text-[10px] uppercase text-[#F2F5F3] truncate">
          {activeItem.label}
          {gallery.length > 1 && ` · ${activeIdx + 1}/${gallery.length}`}
        </span>

        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#0F1311] border border-[#222B27] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] transition-colors shrink-0"
        >
          {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
          {zoomed ? 'Reset' : 'Zoom 1.8×'}
        </button>
      </div>

      {/* 3D Studio Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setZoomed((z) => !z)}
        className={`relative flex-1 flex items-center justify-center min-h-[280px] sm:min-h-[380px] perspective-stage overflow-hidden rounded-none ${
          zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
        }`}
      >
        <div
          aria-hidden="true"
          className="hidden"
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
          className="relative flex items-center justify-center max-w-full max-h-full"
        >
          <div
            className={`min-w-[260px] rounded-none border border-[#222B27] transition-colors duration-300 relative overflow-hidden ${
              isLightSurface
                ? 'bg-[#F2F5F3] p-6 sm:p-10'
                : isDarkLogoSurface
                  ? 'bg-[#090B0A] p-6 sm:p-10'
                  : 'bg-[#0F1311]'
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.img
                ref={zoomTargetRef}
                key={activeItem.imageUrl}
                src={activeItem.imageUrl}
                alt={`${project.title} — ${activeItem.label}`}
                decoding="async"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: zoomed ? 1.85 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="max-h-[360px] sm:max-h-[395px] w-auto object-contain mx-auto will-change-transform"
              />
            </AnimatePresence>

            {!zoomed && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: rimLight }}
              />
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom Multi-Asset Thumbnail Strip (if gallery has 2+ items) */}
      {gallery.length > 1 ? (
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-0.5 scrollbar-none z-20">
          {gallery.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setActiveIdx(idx);
                }}
                className={`group flex items-center gap-2 p-1.5 pr-3 rounded-none border transition-colors shrink-0 ${
                  isActive
                    ? 'bg-[#151B18] border-emerald-500 text-[#F2F5F3]'
                    : 'bg-[#0F1311] border-[#222B27] text-[#94A09B] hover:border-[#94A09B]'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt=""
                  aria-hidden="true"
                  className={`w-9 h-7 rounded-none ${
                    item.surface === 'light'
                      ? 'bg-[#F2F5F3] p-1 object-contain'
                      : item.surface === 'dark'
                        ? 'bg-[#090B0A] p-1 object-contain'
                        : 'object-cover bg-[#182621]'
                  }`}
                />
                <span className="text-[11px] font-medium whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex items-center justify-between text-[11px] font-mono text-[#5C7368]">
          <span>Move cursor for 3D tilt · Click image to inspect at 1.8×</span>
          <span className="hidden sm:inline text-emerald-400/70">Studio Stage</span>
        </div>
      )}
    </div>
  );
}
