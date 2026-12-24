import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, MapPin, Layers, Code2 } from 'lucide-react';
import { personalInfo, codingProjects } from '../data';
import { useViewMode } from '../context/RouteContext';
import { portfolioConfigs, getPreviewProjects } from '../config/portfolioConfig';
import { Project } from '../types';
import { ShirtMockupCanvas } from './viewers/ShirtMockupCanvas';

interface HeroProps {
  onSelectProject?: (project: Project) => void;
}

function PreviewMedia({ project }: { project: Project }) {
  if (project.viewerType === 'apparel-3d' && project.apparelDesigns?.[0]) {
    const first = project.apparelDesigns[0];
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#090B0A] p-2">
        <div className="h-[92%] aspect-[500/560]">
          <ShirtMockupCanvas
            artworkUrl={first.artworkUrl}
            artworkAlt={first.title}
            color={first.defaultColor}
            compact
          />
        </div>
      </div>
    );
  }
  return (
    <img
      src={project.imageUrl}
      alt={project.title}
      className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
        project.categoryKey === 'brochures' ? 'object-contain bg-[#090B0A] p-2' : 'object-cover'
      }`}
    />
  );
}

export function Hero({ onSelectProject }: HeroProps) {
  const mode = useViewMode();
  const { hero } = portfolioConfigs[mode];
  const previewProjects = getPreviewProjects(mode);
  const devVisualBuilds = codingProjects.filter((c) => Boolean(c.imageUrl));

  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const cardTopY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const cardMidY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const cardBackY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const deckRef = useRef<HTMLDivElement>(null);
  const rawPitch = useMotionValue(3);
  const rawYaw = useMotionValue(-6);
  const pitch = useSpring(rawPitch, { stiffness: 160, damping: 24 });
  const yaw = useSpring(rawYaw, { stiffness: 160, damping: 24 });

  const handleDeckMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = deckRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawYaw.set((px - 0.5) * 16 - 3);
    rawPitch.set((0.5 - py) * 10 + 2);
  };

  const handleDeckLeave = () => {
    rawPitch.set(3);
    rawYaw.set(-6);
  };

  const [lead, second, third] = previewProjects;
  const isDevDeck = previewProjects.length === 0 && devVisualBuilds.length > 0;

  return (
    <section
      ref={sectionRef}
      className="relative max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT (7 cols): Flat monochrome typography + single emerald highlight badge */}
        <div className="lg:col-span-7 space-y-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[11px] font-medium text-[#34D399] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-[#34D399] rounded-none" />
              {hero.eyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#94A09B] uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#5E6B65]" />
              Pampanga, PH
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.14] tracking-normal text-[#F2F5F3]">
              {personalInfo.name}
            </h1>
            <p className="text-lg sm:text-xl text-[#D0D8D4] font-normal leading-snug max-w-2xl">
              {hero.headlineLead}
            </p>
            <p className="text-sm sm:text-base text-[#94A09B] leading-relaxed max-w-xl">
              {hero.summary}
            </p>
          </div>

          {/* Sharp flat buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {hero.ctas.map((cta) => {
              if (cta.style === 'primary') {
                return (
                  <a
                    key={cta.label}
                    href={cta.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-xs uppercase tracking-wider font-medium transition-colors"
                  >
                    {cta.label}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                );
              }
              if (cta.style === 'secondary') {
                return (
                  <a
                    key={cta.label}
                    href={cta.href}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[#0F1311] border border-[#222B27] hover:border-[#F2F5F3] text-[#F2F5F3] font-mono text-xs uppercase tracking-wider transition-colors"
                  >
                    {cta.label}
                  </a>
                );
              }
              return (
                <a
                  key={cta.label}
                  href={cta.href}
                  className="inline-flex items-center gap-1.5 px-3 py-3 font-mono text-xs uppercase tracking-wider text-[#94A09B] hover:text-[#F2F5F3] transition-colors"
                >
                  {cta.label}
                </a>
              );
            })}
          </div>

          {/* Flat hairline metrics strip */}
          <div className="pt-6 border-t border-[#222B27] grid grid-cols-3 gap-4 max-w-lg">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-lg sm:text-xl text-[#F2F5F3]">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] sm:text-[11px] text-[#94A09B] mt-1 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT (5 cols): Flat Sharp Interactive 3D Preview Stack */}
        <div className="lg:col-span-5">
          <div
            ref={deckRef}
            onMouseMove={handleDeckMove}
            onMouseLeave={handleDeckLeave}
            className="relative h-[360px] sm:h-[420px] w-full flex items-center justify-center perspective-stage"
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: pitch,
                      rotateY: yaw,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative w-full max-w-[400px] h-full preserve-3d"
            >
              {isDevDeck ? (
                <>
                  {devVisualBuilds[1] && (
                    <motion.a
                      href={devVisualBuilds[1].demoUrl || '#coding'}
                      target={devVisualBuilds[1].demoUrl ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      style={{ y: shouldReduceMotion ? 0 : cardBackY, transform: 'translateZ(-40px)' }}
                      className="hidden sm:block absolute right-0 top-8 w-[70%] aspect-[16/10] rounded-none overflow-hidden bg-[#0F1311] border border-[#222B27]"
                    >
                      <img
                        src={devVisualBuilds[1].imageUrl}
                        alt={devVisualBuilds[1].title}
                        className="w-full h-full object-cover opacity-80"
                      />
                    </motion.a>
                  )}
                  {devVisualBuilds[0] && (
                    <motion.a
                      href={devVisualBuilds[0].demoUrl || '#coding'}
                      target={devVisualBuilds[0].demoUrl ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      style={{ y: shouldReduceMotion ? 0 : cardTopY, transform: 'translateZ(30px)' }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-4 sm:top-[28%] sm:translate-x-0 sm:translate-y-0 w-[86%] sm:w-[82%] rounded-none overflow-hidden bg-[#0F1311] border border-[#3A4842] group"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#090B0A] relative border-b border-[#222B27]">
                        <img
                          src={devVisualBuilds[0].imageUrl}
                          alt={devVisualBuilds[0].title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] text-[#34D399]">
                          <Code2 className="w-3 h-3" />
                          React Build
                        </span>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A09B]">
                            {devVisualBuilds[0].tag}
                          </div>
                          <div className="font-display text-xs text-[#F2F5F3] truncate mt-1">
                            {devVisualBuilds[0].title}
                          </div>
                        </div>
                        <span className="font-mono text-[10px] text-[#F2F5F3] shrink-0">Live →</span>
                      </div>
                    </motion.a>
                  )}
                </>
              ) : (
                <>
                  {third && (
                    <motion.button
                      type="button"
                      onClick={() => onSelectProject?.(third)}
                      style={{
                        y: shouldReduceMotion ? 0 : cardBackY,
                        transform: 'translateZ(-50px)',
                      }}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.45, delay: 0.14 }}
                      className="hidden sm:block absolute right-0 top-4 w-[62%] aspect-[4/3] rounded-none overflow-hidden bg-[#0F1311] border border-[#222B27] hover:border-[#3A4842] group text-left cursor-pointer"
                    >
                      <PreviewMedia project={third} />
                      <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[9px] text-[#34D399]">
                        {third.badge || third.viewerBadge}
                      </span>
                    </motion.button>
                  )}

                  {second && (
                    <motion.button
                      type="button"
                      onClick={() => onSelectProject?.(second)}
                      style={{
                        y: shouldReduceMotion ? 0 : cardMidY,
                        transform: 'translateZ(-10px)',
                      }}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.45, delay: 0.08 }}
                      className="hidden sm:block absolute left-0 bottom-4 w-[66%] aspect-[16/10] rounded-none overflow-hidden bg-[#0F1311] border border-[#222B27] hover:border-[#3A4842] group text-left cursor-pointer"
                    >
                      <PreviewMedia project={second} />
                      <div className="absolute inset-x-0 bottom-0 p-2 bg-[#0F1311] border-t border-[#222B27] flex items-center justify-between gap-2">
                        <span className="font-display text-[10px] text-[#F2F5F3] truncate">
                          {second.title}
                        </span>
                        <span className="px-1.5 py-0.5 bg-[#0B291E] border border-[#1D6B4C] font-mono text-[9px] text-[#34D399] shrink-0">
                          {second.badge || '3D'}
                        </span>
                      </div>
                    </motion.button>
                  )}

                  {lead && (
                    <motion.button
                      type="button"
                      onClick={() => onSelectProject?.(lead)}
                      style={{
                        y: shouldReduceMotion ? 0 : cardTopY,
                        transform: 'translateZ(35px)',
                      }}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-8 sm:top-[22%] sm:translate-x-0 sm:translate-y-0 w-[86%] sm:w-[78%] rounded-none overflow-hidden bg-[#0F1311] border border-[#3A4842] hover:border-[#F2F5F3] group text-left cursor-pointer will-change-transform transition-colors"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#090B0A] relative border-b border-[#222B27]">
                        <PreviewMedia project={lead} />
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] text-[#34D399]">
                          <Layers className="w-3 h-3" />
                          {lead.viewerBadge}
                        </span>
                      </div>
                      <div className="p-3.5 bg-[#0F1311] flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A09B]">
                            {lead.badge || lead.categoryLabel}
                          </div>
                          <div className="font-display text-xs text-[#F2F5F3] truncate mt-1">
                            {lead.title}
                          </div>
                        </div>
                        <span className="font-mono text-[10px] uppercase text-[#F2F5F3] shrink-0">
                          Open →
                        </span>
                      </div>
                    </motion.button>
                  )}
                </>
              )}
            </motion.div>
          </div>

          <p className="text-center font-mono text-[10px] text-[#5E6B65] mt-1 tracking-wide uppercase">
            Hover deck to tilt · Click any card to inspect
          </p>
        </div>
      </div>
    </section>
  );
}
