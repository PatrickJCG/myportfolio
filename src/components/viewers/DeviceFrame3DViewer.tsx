import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
  AnimatePresence,
} from 'motion/react';
import { ExternalLink, Lock } from 'lucide-react';
import { Project } from '../../types';

interface DeviceFrame3DViewerProps {
  project: Project;
}

/**
 * Floating 3D Dark Botanical Browser Frame for Web & UI Prototypes.
 */
export function DeviceFrame3DViewer({ project }: DeviceFrame3DViewerProps) {
  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ label: 'Platform Mockup', imageUrl: project.imageUrl }];

  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const rawTiltX = useMotionValue(3);
  const rawTiltY = useMotionValue(-5);
  const glareX = useMotionValue(35);
  const glareY = useMotionValue(25);

  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 24 });
  const glareBg = useMotionTemplate`radial-gradient(460px circle at ${glareX}% ${glareY}%, rgba(52, 211, 153, 0.12), transparent 60%)`;

  useEffect(() => {
    setActiveIdx(0);
  }, [project.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    glareX.set(px * 100);
    glareY.set(py * 100);

    if (!shouldReduceMotion) {
      rawTiltY.set((px - 0.5) * 14);
      rawTiltX.set((0.5 - py) * 10);
    }
  };

  const handleMouseLeave = () => {
    rawTiltX.set(3);
    rawTiltY.set(-5);
  };

  const displayUrl = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `${project.id}.preview`;

  return (
    <div className="flex flex-col h-full w-full justify-between p-4 sm:p-6 gap-4 select-none">
      {/* Top View Switcher */}
      <div className="flex items-center justify-between gap-2 z-20">
        <div className="inline-flex items-center bg-[#0F1311] border border-[#222B27] rounded-none">
          {gallery.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
                activeIdx === idx
                  ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                  : 'text-[#94A09B] hover:text-[#F2F5F3]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#F2F5F3] text-[#090B0A] hover:bg-white transition-colors font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            Live Site
          </a>
        )}
      </div>

      {/* Floating 3D Browser Window */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex-1 flex items-center justify-center min-h-[280px] sm:min-h-[380px] perspective-stage overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute bottom-6 w-4/5 h-12 rounded-full blur-2xl bg-black/75 pointer-events-none"
        />

        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="w-full max-w-[560px] rounded-none overflow-hidden border border-[#2C3732] bg-[#0F1311] will-change-transform"
        >
          {/* Minimal Dark Browser Chrome */}
          <div className="flex items-center gap-3 px-4 py-2.5 bg-[#09100E] border-b border-emerald-200/[0.08]">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-200/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-200/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            </div>

            <div className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1 rounded-md bg-[#0E1613] border border-emerald-200/[0.07] text-[10px] font-mono text-[#8EA49A] truncate">
              <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
              <span className="truncate">{displayUrl}</span>
            </div>

            <div className="w-8 shrink-0" />
          </div>

          {/* Viewport Content */}
          <div className="relative aspect-[16/10] w-full bg-[#080D0B] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={gallery[activeIdx].imageUrl}
                src={gallery[activeIdx].imageUrl}
                alt={`${project.title} — ${gallery[activeIdx].label}`}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="w-full h-full object-contain bg-[#0A110E]"
              />
            </AnimatePresence>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: glareBg }}
            />
          </div>
        </motion.div>
      </div>

      {/* Caption */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#5C7368]">
        <span>Move cursor to tilt 3D viewport · Switch tabs above</span>
        <span className="hidden sm:inline text-emerald-400/70">Interactive Browser</span>
      </div>
    </div>
  );
}
