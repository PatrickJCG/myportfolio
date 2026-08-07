import { Briefcase, Calendar, Building2, CheckCircle2, Shield, Palette, Layers, Terminal, Sparkles } from 'lucide-react';
import { workExperiences } from '../data';
import { useParallax } from '../hooks/useParallax';
import { useViewMode } from '../context/RouteContext';

export function Experience() {
  const mode = useViewMode();
  const parallaxOffset = useParallax(0.08);

  return (
    <section id="experience" className="py-20 px-6 md:px-12 max-w-6xl mx-auto border-t border-zinc-200/60 relative overflow-hidden">
      {/* Parallax Background Accent */}
      <div 
        className="absolute top-1/2 -left-20 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      />

      <div className="mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
          <Palette className="w-4 h-4" />
          Professional Career
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-900 mb-3">Work Experience</h2>
        <p className="text-zinc-600 max-w-2xl text-base md:text-lg">
          7+ years of experience simultaneously driving commercial design, brand systems, front-end development, and IT infrastructure operations.
        </p>
      </div>

      <div className="space-y-12 relative z-10">
        {workExperiences.map((exp, index) => (
          <div 
            key={index}
            className="bg-white border border-zinc-200/80 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            {/* Header / Company Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-zinc-100">
              <div>
                <div className="flex items-center gap-2 text-zinc-500 font-medium text-sm mb-1">
                  <Building2 className="w-4 h-4 text-zinc-700" />
                  <span>{exp.company}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-zinc-900">
                    {exp.role}
                  </h3>
                  <span className="px-3 py-1 bg-teal-50 text-teal-800 border border-teal-200/80 rounded-full text-xs font-semibold">
                    UI/UX & Technical Operations
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-700 rounded-full text-sm font-semibold self-start md:self-auto">
                <Calendar className="w-4 h-4 text-zinc-500" />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Combined Dual Operations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
              
              {/* Design & Creative Engineering */}
              <div className="lg:col-span-2 bg-teal-50/60 rounded-3xl p-7 border border-teal-100 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-teal-900 font-bold font-display text-xl">
                    <Sparkles className="w-6 h-6 text-teal-600" />
                    <span>{mode === 'dev' ? 'Visual Asset Management & Layouts' : 'Design & Visual Systems'}</span>
                  </div>
                  <span className="hidden sm:inline-block px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-semibold">
                    7+ Years
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {exp.designResponsibilities.map((item, i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl border border-teal-100/80 shadow-2xs hover:shadow-xs transition-shadow">
                      <div className="font-bold text-zinc-900 text-sm flex items-center gap-2 mb-1">
                        <Palette className="w-3.5 h-3.5 text-teal-600" />
                        {item.title}
                      </div>
                      <div className="text-zinc-600 text-xs leading-relaxed">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical & Systems Operations */}
              <div className="lg:col-span-1 bg-zinc-50/90 rounded-3xl p-6 border border-zinc-200/80 space-y-4">
                <div className="flex items-center gap-2 text-zinc-900 font-bold font-display text-base">
                  <Terminal className="w-4 h-4 text-blue-600" />
                  <span>Technical & IT Operations</span>
                </div>
                <ul className="space-y-3">
                  {exp.itResponsibilities.map((item, i) => {
                    const parts = item.split(': ');
                    const hasTitle = parts.length > 1;
                    return (
                      <li key={i} className="flex items-start gap-2 text-zinc-600 text-xs leading-relaxed">
                        <Shield className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span>
                          {hasTitle ? (
                            <>
                              <strong className="font-semibold text-zinc-900">{parts[0]}: </strong>
                              {parts.slice(1).join(': ')}
                            </>
                          ) : (
                            item
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

            </div>

            {/* Strategic Operations & Project Management */}
            <div className="mt-8 pt-6 border-t border-zinc-100">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-600" />
                Cross-Functional Strategy & Campaign Operations
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm text-zinc-600">
                {exp.generalResponsibilities.map((resp, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
