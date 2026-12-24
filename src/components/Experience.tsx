import { Building2, Calendar, CheckCircle2, Palette, Terminal, Layers } from 'lucide-react';
import { workExperiences } from '../data';
import { useViewMode } from '../context/RouteContext';
import { CalmFadeIn } from './motion/MotionPrimitives';

export function Experience() {
  const mode = useViewMode();

  return (
    <section
      id="experience"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <CalmFadeIn>
        <div className="mb-12 space-y-3">
          <span className="inline-block px-2.5 py-1 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
            Career Timeline
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
            Work Experience
          </h2>
          <p className="text-sm md:text-base text-[#94A09B] max-w-2xl">
            7+ years simultaneously leading commercial design, brand systems, front-end
            development, and technical operations.
          </p>
        </div>

        <div className="space-y-6">
          {workExperiences.map((exp, index) => (
            <div
              key={index}
              className="rounded-none bg-[#0F1311] border border-[#222B27] p-6 sm:p-8 md:p-10"
            >
              {/* Company Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#222B27]">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#94A09B]">
                    <Building2 className="w-3.5 h-3.5 text-[#5E6B65]" />
                    <span>{exp.company}</span>
                    {exp.location && (
                      <>
                        <span className="text-[#5E6B65]">·</span>
                        <span>{exp.location}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#F2F5F3] leading-snug">
                    {exp.role}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[11px] text-[#34D399] self-start md:self-auto">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.period}
                </span>
              </div>

              {/* Dual Disciplines Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-8">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-2 font-display text-sm text-[#F2F5F3]">
                    <Palette className="w-4 h-4 text-[#94A09B]" />
                    <span>
                      {mode === 'dev'
                        ? 'Visual Asset Management'
                        : 'Design & Visual Systems'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {exp.designResponsibilities.map((item, i) => (
                      <div
                        key={i}
                        className="p-5 rounded-none bg-[#090B0A] border border-[#222B27] space-y-1.5"
                      >
                        <div className="font-display text-xs text-[#F2F5F3]">
                          {item.title}
                        </div>
                        <p className="text-xs text-[#94A09B] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#222B27] space-y-5">
                  <div className="flex items-center gap-2 font-display text-sm text-[#F2F5F3]">
                    <Terminal className="w-4 h-4 text-[#94A09B]" />
                    <span>Technical & IT Ops</span>
                  </div>

                  <ul className="space-y-3.5">
                    {exp.itResponsibilities.map((item, i) => {
                      const parts = item.split(': ');
                      const hasTitle = parts.length > 1;
                      return (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#94A09B] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-none bg-[#5E6B65] shrink-0 mt-1.5" />
                          <span>
                            {hasTitle ? (
                              <>
                                <strong className="font-medium text-[#F2F5F3]">
                                  {parts[0]}:{' '}
                                </strong>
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

              {/* Cross-Functional Strategy */}
              <div className="pt-6 border-t border-[#222B27] space-y-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#5E6B65] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#94A09B]" />
                  Cross-Functional Strategy & Delivery
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {exp.generalResponsibilities.map((resp, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D0D8D4]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#94A09B] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CalmFadeIn>
    </section>
  );
}
