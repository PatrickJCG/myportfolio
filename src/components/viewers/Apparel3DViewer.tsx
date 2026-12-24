import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Orbit,
  Pause,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { Project } from '../../types';
import { SHIRT_COLORWAYS } from './ShirtMockupCanvas';
import {
  ThreeShirtCanvas,
  CameraPreset,
  PrintFinish,
} from './ThreeShirtCanvas';

interface Apparel3DViewerProps {
  project: Project;
  initialDesignId?: string;
}

const CAMERA_TABS: { key: CameraPreset; label: string }[] = [
  { key: 'front', label: 'Front' },
  { key: 'three-quarter', label: '3/4' },
  { key: 'closeup', label: 'Close-Up' },
];

const FINISH_TABS: { key: PrintFinish; label: string }[] = [
  { key: 'matte', label: 'Matte DTG' },
  { key: 'satin', label: 'Satin' },
  { key: 'puff', label: 'Puff Ink' },
];

/**
 * Flat, sharp-edged 3D Apparel Studio Modal Viewer powered by Three.js.
 */
export function Apparel3DViewer({ project, initialDesignId }: Apparel3DViewerProps) {
  const designs = project.apparelDesigns ?? [];
  const shouldReduceMotion = useReducedMotion();

  const resolvedInitialIdx = initialDesignId
    ? Math.max(0, designs.findIndex((d) => d.id === initialDesignId))
    : 0;

  const [activeIdx, setActiveIdx] = useState(resolvedInitialIdx);
  const activeDesign = designs[activeIdx] ?? designs[0];

  const [viewMode, setViewMode] = useState<'3d' | 'art'>('3d');
  const [autoRotate, setAutoRotate] = useState(!shouldReduceMotion);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('three-quarter');
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [printFinish, setPrintFinish] = useState<PrintFinish>('matte');

  useEffect(() => {
    const nextIdx = initialDesignId
      ? Math.max(0, designs.findIndex((d) => d.id === initialDesignId))
      : 0;
    setActiveIdx(nextIdx);
    setViewMode('3d');
  }, [project.id, initialDesignId]);

  const selectDesign = (idx: number) => {
    const safeIdx = ((idx % designs.length) + designs.length) % designs.length;
    setActiveIdx(safeIdx);
  };

  useEffect(() => {
    if (designs.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') selectDesign(activeIdx + 1);
      else if (e.key === 'ArrowLeft') selectDesign(activeIdx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, designs.length]);

  if (!activeDesign) return null;

  return (
    <div className="flex flex-col h-full w-full justify-between p-4 sm:p-5 gap-3 select-none">
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 z-20 pr-10 sm:pr-0">
        <div className="inline-flex items-center bg-[#0F1311] border border-[#222B27] rounded-none">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
              viewMode === '3d'
                ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                : 'text-[#94A09B] hover:text-[#F2F5F3]'
            }`}
          >
            <Shirt className="w-3 h-3" />
            3D Model
          </button>
          <button
            type="button"
            onClick={() => setViewMode('art')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
              viewMode === 'art'
                ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                : 'text-[#94A09B] hover:text-[#F2F5F3]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Print Art
          </button>
        </div>

        {viewMode === '3d' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center bg-[#0F1311] border border-[#222B27] rounded-none">
              {CAMERA_TABS.map((tab) => {
                const isActive = cameraPreset === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setCameraPreset(tab.key);
                      setCameraTrigger((t) => t + 1);
                    }}
                    className={`px-2.5 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                        : 'text-[#94A09B] hover:text-[#F2F5F3]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() => setAutoRotate((o) => !o)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                  autoRotate
                    ? 'bg-[#0B291E] border-[#1D6B4C] text-[#34D399]'
                    : 'bg-[#0F1311] border-[#222B27] text-[#94A09B] hover:text-[#F2F5F3]'
                }`}
                title="Toggle left/right showcase swing"
              >
                {autoRotate ? (
                  <Orbit className="w-3 h-3 animate-spin" style={{ animationDuration: '9s' }} />
                ) : (
                  <Pause className="w-3 h-3" />
                )}
                <span className="hidden sm:inline">{autoRotate ? 'Spin' : 'Paused'}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Flat Main 3D Stage */}
      <div className="relative flex-1 min-h-[310px] sm:min-h-[400px] rounded-none overflow-hidden bg-[#090B0A] border border-[#222B27]">
        {viewMode === '3d' ? (
          <div className="w-full h-full cursor-grab active:cursor-grabbing">
            <ThreeShirtCanvas
              artworkUrl={activeDesign.artworkUrl}
              color="black"
              printFinish={printFinish}
              autoRotate={autoRotate}
              enableOrbit
              cameraPreset={cameraPreset}
              cameraTrigger={cameraTrigger}
            />
          </div>
        ) : (
          <div className="w-full h-full bg-[#F2F5F3] flex flex-col items-center justify-center p-8 gap-3 relative">
            <span className="absolute top-3 left-3 px-2 py-0.5 rounded-none bg-[#090B0A] text-[#34D399] font-mono text-[10px] tracking-wider uppercase">
              Transparent PNG
            </span>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeDesign.artworkUrl}
                src={activeDesign.artworkUrl}
                alt={`${activeDesign.title} isolated print artwork`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="max-h-[78%] w-auto object-contain"
              />
            </AnimatePresence>
            <div className="text-center">
              <div className="font-display text-xs text-[#090B0A]">
                {activeDesign.title}
              </div>
              <div className="font-mono text-[10px] text-[#5E6B65] mt-0.5">
                {activeDesign.subtitle}
              </div>
            </div>
          </div>
        )}

        {designs.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => selectDesign(activeIdx - 1)}
              aria-label="Previous design"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-none bg-[#0F1311] border border-[#2C3732] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectDesign(activeIdx + 1)}
              aria-label="Next design"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-none bg-[#0F1311] border border-[#2C3732] text-[#94A09B] hover:text-[#F2F5F3] hover:border-[#F2F5F3] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {viewMode === '3d' && (
          <span className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-wider text-[#94A09B] bg-[#0F1311] border border-[#222B27] px-2.5 py-0.5 rounded-none">
            Drag left/right to rotate · Scroll to zoom
          </span>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="space-y-2.5 z-20">
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <div className="min-w-0">
            <div className="font-display text-xs text-[#F2F5F3] truncate">
              {activeDesign.title}
              <span className="ml-2 px-1.5 py-0.5 bg-[#0B291E] border border-[#1D6B4C] font-mono text-[9px] text-[#34D399]">
                {activeIdx + 1}/{designs.length}
              </span>
            </div>
            <div className="font-mono text-[10px] text-[#94A09B] truncate mt-0.5">
              {activeDesign.subtitle}
            </div>
          </div>

          {viewMode === '3d' && (
            <div className="inline-flex items-center bg-[#0F1311] border border-[#222B27] rounded-none shrink-0">
              {FINISH_TABS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setPrintFinish(f.key)}
                  className={`px-2 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    printFinish === f.key
                      ? 'bg-[#F2F5F3] text-[#090B0A] font-medium'
                      : 'text-[#94A09B] hover:text-[#F2F5F3]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {designs.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            {designs.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectDesign(idx)}
                  className={`flex items-center gap-2 p-1 pr-2.5 rounded-none border transition-colors shrink-0 ${
                    isSelected
                      ? 'bg-[#151B18] border-emerald-500 text-[#F2F5F3]'
                      : 'bg-[#0F1311] border-[#222B27] text-[#94A09B] hover:border-[#94A09B]'
                  }`}
                >
                  <div
                    className="w-7 h-7 rounded-none flex items-center justify-center p-1 shrink-0"
                    style={{ backgroundColor: SHIRT_COLORWAYS[item.defaultColor].base }}
                  >
                    <img
                      src={item.artworkUrl}
                      alt=""
                      aria-hidden="true"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <span className="font-mono text-[10px] uppercase whitespace-nowrap max-w-[110px] truncate">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
