import { Building2, Calendar } from 'lucide-react';
import { workExperiences } from '../data';
import { useViewMode, ViewMode } from '../context/RouteContext';
import { CalmFadeIn } from './motion/MotionPrimitives';

const EXPERIENCE_SUBTITLE: Record<ViewMode, string> = {
  hybrid: '7+ years in marketing design, print production, and digital support.',
  dev: '7+ years in IT support and internal tools, building practical React web apps and workflow automations.',
  design: '7+ years in commercial graphic design, print production, brand assets, and 3D mockups.',
};

export function Experience() {
  const mode = useViewMode();

  return (
    <section
      id="experience"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <CalmFadeIn>
        <div className="mb-12 space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
            Experience
          </h2>
          <p className="text-sm md:text-base text-[#94A09B] max-w-2xl">
            {EXPERIENCE_SUBTITLE[mode]}
          </p>
        </div>

        <div className="divide-y divide-[#222B27] border-t border-[#222B27]">
          {workExperiences.map((exp, index) => (
            <div key={index} className="pt-8 space-y-8">
              {/* Role & Company Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#222B27]">
                <div className="space-y-1.5">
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
                    {exp.roleByMode?.[mode] ?? exp.role}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#F2F5F3] self-start md:self-auto">
                  <Calendar className="w-3.5 h-3.5 text-[#94A09B]" />
                  {exp.period}
                </span>
              </div>

              {/* Mode-Specific Responsibility Content */}
              {mode === 'dev' && exp.devFocusItems ? (
                <div className="space-y-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                    Systems, Web & Automation
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {exp.devFocusItems.map((item, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="font-display text-xs sm:text-sm text-[#F2F5F3]">
                          {item.title}
                        </div>
                        <p className="text-xs sm:text-[13px] text-[#94A09B] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : mode === 'design' && exp.designFocusItems ? (
                <div className="space-y-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                    Design, Print & 3D
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                    {exp.designFocusItems.map((item, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="font-display text-xs sm:text-sm text-[#F2F5F3]">
                          {item.title}
                        </div>
                        <p className="text-xs sm:text-[13px] text-[#94A09B] leading-relaxed max-w-xl">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                  <div className="lg:col-span-7 space-y-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                      Design & Visual Systems
                    </h4>

                    <div className="space-y-5">
                      {exp.designResponsibilities.map((item, i) => (
                        <div key={i} className="space-y-1">
                          <div className="font-display text-xs sm:text-sm text-[#F2F5F3]">
                            {item.title}
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#94A09B] leading-relaxed max-w-xl">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#222B27] space-y-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                      Digital & Marketing Ops
                    </h4>

                    <ul className="space-y-3.5">
                      {exp.itResponsibilities.map((item, i) => {
                        const parts = item.split(': ');
                        const hasTitle = parts.length > 1;
                        return (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#94A09B] leading-relaxed"
                          >
                            <span className="text-[#5E6B65] font-mono shrink-0">—</span>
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
              )}

              {/* Cross-Functional Delivery (only rendered if populated) */}
              {exp.generalResponsibilities.length > 0 && (
                <div className="pt-6 border-t border-[#222B27] space-y-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                    Cross-Functional Delivery
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.generalResponsibilities.map((resp, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D0D8D4] leading-relaxed"
                      >
                        <span className="text-[#5E6B65] font-mono shrink-0">—</span>
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CalmFadeIn>
    </section>
  );
}
