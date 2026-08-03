import { MapPin, Code2, Palette, ShieldCheck, Mail, Award, Wrench, Briefcase } from 'lucide-react';
import { personalInfo, skills } from '../data';
import { useParallax } from '../hooks/useParallax';

export function Hero() {
  const parallaxBgFast = useParallax(-0.15);
  const parallaxBgSlow = useParallax(0.08);

  return (
    <section className="min-h-[80vh] flex flex-col justify-center px-6 md:px-12 py-20 max-w-6xl mx-auto relative overflow-hidden">
      {/* Parallax Background Glowing Orbs */}
      <div
        className="absolute -top-12 -right-12 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxBgFast}px)` }}
      />
      <div
        className="absolute top-1/2 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxBgSlow}px)` }}
      />

      <div className="space-y-8 relative z-10">

        {/* Role Badges: Primary Digital & Web Designer, Secondary Junior Developer & IT Staff */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-zinc-50 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider shadow-md ring-2 ring-purple-500/30">
            <Palette className="w-4 h-4 text-purple-400" />
            Digital / Web Designer (Primary)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-50 text-blue-800 border border-blue-200/80 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5 text-blue-600" />
            Entry-Level Junior Developer (Secondary)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 rounded-full text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            IT Staff (Secondary)
          </span>
        </div>

        {/* Headline */}
        <div className="space-y-4 max-w-4xl">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-zinc-900 leading-[1.1] tracking-tight">
            Hi, I'm <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">{personalInfo.name}</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-700 leading-relaxed font-normal">
            I craft clean, high-impact <strong className="text-zinc-900 font-semibold ">digital & web designs</strong>, UI/UX layouts, and brand systems, backed by hands-on <strong className="text-zinc-900 font-semibold">React front-end development</strong> and enterprise <strong className="text-zinc-900 font-semibold">IT infrastructure administration</strong>.
          </p>
        </div>

        {/* Location & Status */}
        <div className="flex flex-wrap items-center gap-4 text-zinc-600 text-sm font-medium">
          <div className="flex items-center gap-2 bg-zinc-100/80 px-3.5 py-1.5 rounded-full border border-zinc-200/60">
            <MapPin className="w-4 h-4 text-red-500 shrink-0" />
            <span>{personalInfo.location}</span>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full border border-emerald-200/60 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Front-End & Design Roles</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-3xl">
          <div className="bg-white p-5 rounded-2xl border border-zinc-200/80 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="flex items-center gap-3 text-purple-600 font-bold text-2xl md:text-3xl font-display">
              <Award className="w-6 h-6 text-purple-500" />
              7+ Years
            </div>
            <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1">Graphic Design & Marketing Experience</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-zinc-200/80 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="flex items-center gap-3 text-blue-600 font-bold text-2xl md:text-3xl font-display">
              <Wrench className="w-6 h-6 text-blue-500" />
              {skills.length}+ Skills
            </div>
            <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1">Design Software, Web Dev & IT Tools</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-zinc-200/80 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="flex items-center gap-3 text-emerald-600 font-bold text-2xl md:text-3xl font-display">
              <Briefcase className="w-6 h-6 text-emerald-500" />
              3 Domains
            </div>
            <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1">Front-End Dev, Design & IT Infrastructure</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-wrap gap-4 items-center">
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-zinc-900 text-white font-medium px-6 py-3.5 rounded-full hover:bg-zinc-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <Palette className="w-4 h-4 text-purple-400" />
            Explore Digital & Web Work
          </a>
          <a
            href="#coding"
            className="inline-flex items-center gap-2 bg-white text-zinc-900 font-medium px-6 py-3.5 rounded-full border border-zinc-300 hover:border-zinc-900 transition-all shadow-xs hover:shadow-md hover:-translate-y-0.5"
          >
            <Code2 className="w-4 h-4 text-blue-600" />
            Web Development Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-zinc-600 font-medium px-4 py-3.5 hover:text-zinc-900 transition-colors"
          >
            <Mail className="w-4 h-4 text-red-500" />
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
}


