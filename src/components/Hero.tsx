import React from 'react';
import { MapPin, Code2, Palette, ShieldCheck, Mail, Award, Wrench, Briefcase, User } from 'lucide-react';
import { personalInfo } from '../data';
import { useParallax } from '../hooks/useParallax';
import { useViewMode } from '../context/RouteContext';
import { portfolioConfigs, HeroPill, HeroCTA, StatCard } from '../config/portfolioConfig';

// ─────────────────────────────────────────────
// Sub-components (atoms) — no duplication, purely presentational
// ─────────────────────────────────────────────

function RolePill({ pill }: { pill: HeroPill }) {
  const styleMap = {
    dark: 'inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-zinc-50 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider shadow-md ring-2 ring-teal-500/30',
    blue: 'inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-50 text-blue-800 border border-blue-200/80 rounded-full text-xs font-semibold uppercase tracking-wider',
    emerald: 'inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 rounded-full text-xs font-semibold uppercase tracking-wider',
  };
  const iconMap = {
    dark: <Palette className="w-4 h-4 text-teal-400" />,
    blue: <Code2 className="w-3.5 h-3.5 text-blue-600" />,
    emerald: <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />,
  };
  return (
    <span className={styleMap[pill.style]}>
      {iconMap[pill.style]}
      {pill.label}
    </span>
  );
}

function StatCardItem({ stat }: { stat: StatCard }) {
  const iconMap = {
    Award: <Award className="w-6 h-6 shrink-0" style={{ color: 'inherit' }} />,
    Wrench: <Wrench className="w-6 h-6 shrink-0" style={{ color: 'inherit' }} />,
    Briefcase: <Briefcase className="w-6 h-6 shrink-0" style={{ color: 'inherit' }} />,
  };
  return (
    <div className="bg-white p-5 rounded-2xl border border-zinc-200/80 shadow-2xs hover:shadow-xs transition-shadow">
      <div className={`flex items-center gap-3 font-bold text-xl md:text-2xl font-display ${stat.colorClass}`}>
        {iconMap[stat.iconName]}
        {stat.value}
      </div>
      <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1">{stat.label}</p>
    </div>
  );
}

function CTAButton({ cta }: { cta: HeroCTA }) {
  const iconMap = {
    Palette: <Palette className="w-4 h-4 text-teal-400" />,
    Code2: <Code2 className="w-4 h-4 text-blue-600" />,
    Mail: <Mail className="w-4 h-4 text-red-500" />,
    User: <User className="w-4 h-4 text-blue-500" />,
  };
  const styleMap = {
    primary: 'inline-flex items-center gap-2 bg-zinc-900 text-white font-medium px-6 py-3.5 rounded-full hover:bg-zinc-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5',
    secondary: 'inline-flex items-center gap-2 bg-white text-zinc-900 font-medium px-6 py-3.5 rounded-full border border-zinc-300 hover:border-zinc-900 transition-all shadow-xs hover:shadow-md hover:-translate-y-0.5',
    ghost: 'inline-flex items-center gap-2 text-zinc-600 font-medium px-4 py-3.5 hover:text-zinc-900 transition-colors',
  };
  return (
    <a href={cta.href} className={styleMap[cta.style]}>
      {iconMap[cta.iconName]}
      {cta.label}
    </a>
  );
}

// ─────────────────────────────────────────────
// Main Hero component
// ─────────────────────────────────────────────

export function Hero() {
  const mode = useViewMode();
  const { hero } = portfolioConfigs[mode];

  const parallaxBgFast = useParallax(-0.15);
  const parallaxBgSlow = useParallax(0.08);

  return (
    <section className="min-h-[80vh] flex flex-col justify-center px-6 md:px-12 py-20 max-w-6xl mx-auto relative overflow-hidden">
      {/* Parallax Background Glowing Orbs */}
      <div
        className="absolute -top-12 -right-12 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxBgFast}px)` }}
      />
      <div
        className="absolute top-1/2 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxBgSlow}px)` }}
      />

      <div className="space-y-8 relative z-10">

        {/* Role Pill Badges — driven by config */}
        <div className="flex flex-wrap items-center gap-3">
          {hero.pills.map((pill, idx) => (
            <React.Fragment key={idx}><RolePill pill={pill} /></React.Fragment>
          ))}
        </div>

        {/* Headline */}
        <div className="space-y-4 max-w-4xl">
          <div className="inline-block px-3 py-1 bg-teal-50 border border-teal-200 text-teal-800 rounded-full text-xs font-bold uppercase tracking-widest">
            {hero.badge}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-zinc-900 leading-[1.1] tracking-tight">
            Hi, I'm <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">{personalInfo.name}</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 leading-relaxed font-normal">
            {hero.summary}
          </p>
        </div>

        {/* Location & Availability Status */}
        <div className="flex flex-wrap items-center gap-4 text-zinc-600 text-sm font-medium">
          <div className="flex items-center gap-2 bg-zinc-100/80 px-3.5 py-1.5 rounded-full border border-zinc-200/60">
            <MapPin className="w-4 h-4 text-red-500 shrink-0" />
            <span>{personalInfo.location}</span>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full border border-emerald-200/60 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{hero.availability}</span>
          </div>
        </div>

        {/* Stats Grid — driven by config */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-3xl">
          {hero.stats.map((stat, idx) => (
            <React.Fragment key={idx}><StatCardItem stat={stat} /></React.Fragment>
          ))}
        </div>

        {/* CTA Buttons — driven by config */}
        <div className="pt-4 flex flex-wrap gap-4 items-center">
          {hero.ctas.map((cta, idx) => (
            <React.Fragment key={idx}><CTAButton cta={cta} /></React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}
