import { Code2, Palette, ShieldCheck, Cpu, CheckCircle2, Languages } from 'lucide-react';
import { personalInfo } from '../data';
import { useViewMode } from '../context/RouteContext';
import { getFilteredSkillCategories, portfolioConfigs } from '../config/portfolioConfig';
import { CalmFadeIn } from './motion/MotionPrimitives';

export function About() {
  const mode = useViewMode();
  const config = portfolioConfigs[mode];
  const visibleSkillCategories = getFilteredSkillCategories(mode);

  const getCategoryIcon = (category: string) => {
    if (category.includes('Engineering')) return <Code2 className="w-4 h-4 text-[#94A09B]" />;
    if (category.includes('Design')) return <Palette className="w-4 h-4 text-[#94A09B]" />;
    if (category.includes('Infrastructure')) return <ShieldCheck className="w-4 h-4 text-[#94A09B]" />;
    return <Cpu className="w-4 h-4 text-[#94A09B]" />;
  };

  return (
    <section
      id="about"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <CalmFadeIn className="space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-1 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
                About & Capabilities
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
                {config.aboutTitle}
              </h2>
            </div>

            <div className="space-y-4">
              {(mode === 'hybrid' || mode === 'design') && (
                <div className="p-6 rounded-none bg-[#0F1311] border border-[#222B27] space-y-2.5">
                  <div className="flex items-center gap-2 font-display text-xs sm:text-sm text-[#F2F5F3]">
                    <Palette className="w-4 h-4 text-[#94A09B]" />
                    Design & Visual Systems
                  </div>
                  <p className="text-sm text-[#94A09B] leading-relaxed">
                    {personalInfo.designBio}
                  </p>
                </div>
              )}

              {(mode === 'hybrid' || mode === 'dev') && (
                <div className="p-6 rounded-none bg-[#0F1311] border border-[#222B27] space-y-2.5">
                  <div className="flex items-center gap-2 font-display text-xs sm:text-sm text-[#F2F5F3]">
                    <Code2 className="w-4 h-4 text-[#94A09B]" />
                    Front-End Engineering
                  </div>
                  <p className="text-sm text-[#94A09B] leading-relaxed">
                    {personalInfo.devBio}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-7 rounded-none bg-[#0F1311] border border-[#2C3732] space-y-5">
              <div className="space-y-2.5">
                <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-[#94A09B]">
                  Profile Summary
                </span>
                <h3 className="font-display text-base sm:text-lg text-[#F2F5F3] leading-snug">
                  Design meets technical execution.
                </h3>
                <p className="text-xs sm:text-sm text-[#94A09B] leading-relaxed">
                  {config.aboutProfileSummary}
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-[#222B27]">
                {config.aboutProfileHighlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D0D8D4]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#94A09B] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-none bg-[#0F1311] border border-[#222B27] space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#5E6B65] flex items-center gap-2">
                <Languages className="w-3.5 h-3.5 text-[#94A09B]" />
                Languages & Strengths
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'English (Fluent)',
                  'Filipino (Native)',
                  'Creative',
                  'Proactive',
                  'Problem Solving',
                  'Versatile',
                ].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-none bg-[#151B18] border border-[#222B27] font-mono text-[10px] text-[#D0D8D4]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-[#222B27] space-y-8">
          <div className="space-y-2">
            <h3 className="font-display text-lg sm:text-xl text-[#F2F5F3]">
              {mode === 'dev'
                ? 'Engineering Stack'
                : mode === 'design'
                  ? 'Design Software'
                  : 'Technical Skills & Tools'}
            </h3>
            <p className="text-sm text-[#94A09B]">
              Core software, frameworks, and operational tools used across commercial work.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              visibleSkillCategories.length >= 3 ? 'lg:grid-cols-3' : ''
            } gap-5`}
          >
            {visibleSkillCategories.map((cat) => (
              <div
                key={cat.category}
                className="p-6 rounded-none bg-[#0F1311] border border-[#222B27] space-y-4"
              >
                <div className="flex items-center gap-2 pb-3 border-b border-[#222B27]">
                  {getCategoryIcon(cat.category)}
                  <h4 className="font-display text-xs text-[#F2F5F3]">
                    {cat.category}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2.5 py-1 rounded-none bg-[#151B18] border border-[#222B27] font-mono text-[10px] text-[#D0D8D4] inline-flex items-center gap-1.5"
                    >
                      <span>{skill.name}</span>
                      {skill.badge && (
                        <span className="text-[9px] text-[#5E6B65]">
                          {skill.badge}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CalmFadeIn>
    </section>
  );
}
