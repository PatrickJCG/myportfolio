import { personalInfo } from '../data';
import { useViewMode } from '../context/RouteContext';
import { getFilteredSkillCategories, portfolioConfigs } from '../config/portfolioConfig';
import { CalmFadeIn } from './motion/MotionPrimitives';

export function About() {
  const mode = useViewMode();
  const config = portfolioConfigs[mode];
  const visibleSkillCategories = getFilteredSkillCategories(mode);

  return (
    <section
      id="about"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <CalmFadeIn className="space-y-14">
        {/* Open Editorial Bio Spread */}
        <div className="space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-tight">
            {config.aboutTitle}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              {config.aboutLeftBlocks ? (
                config.aboutLeftBlocks.map((block) => (
                  <div key={block.label} className="space-y-2">
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                      {block.label}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#D0D8D4] leading-relaxed max-w-2xl">
                      {block.text}
                    </p>
                  </div>
                ))
              ) : (
                <>
                  {(mode === 'hybrid' || mode === 'design') && (
                    <div className="space-y-2">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                        Design & Visual Systems
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#D0D8D4] leading-relaxed max-w-2xl">
                        {personalInfo.designBio}
                      </p>
                    </div>
                  )}

                  {(mode === 'hybrid' || mode === 'dev') && (
                    <div className="space-y-2">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
                        Front-End Engineering
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#D0D8D4] leading-relaxed max-w-2xl">
                        {personalInfo.devBio}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#222B27] space-y-5">
              <p className="text-sm text-[#94A09B] leading-relaxed">
                {config.aboutProfileSummary}
              </p>

              <ul className="space-y-2">
                {config.aboutProfileHighlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D0D8D4] leading-snug"
                  >
                    <span className="text-[#5E6B65] font-mono shrink-0">—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-3 border-t border-[#222B27] font-mono text-[11px] text-[#94A09B]">
                <span className="text-[#5E6B65] uppercase tracking-wider mr-2">Languages</span>
                English (Fluent) · Filipino (Native)
              </p>
            </div>
          </div>
        </div>

        {/* Unboxed Tools & Stack Columns */}
        <div className="pt-10 border-t border-[#222B27] space-y-7">
          <div className="space-y-1.5">
            <h3 className="font-display text-lg sm:text-xl text-[#F2F5F3]">
              {mode === 'dev'
                ? 'Engineering Stack'
                : mode === 'design'
                  ? 'Design Software'
                  : 'Tools & Stack'}
            </h3>
            <p className="text-sm text-[#94A09B]">
              {config.aboutToolsSubtitle ??
                'Core software, frameworks, and operational tools used across commercial work.'}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              visibleSkillCategories.length >= 3 ? 'lg:grid-cols-3' : ''
            } gap-8`}
          >
            {visibleSkillCategories.map((cat) => (
              <div key={cat.category} className="space-y-3.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5E6B65] pb-2 border-b border-[#222B27]">
                  {cat.category}
                </h4>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="font-mono text-[11px] text-[#F2F5F3]"
                    >
                      {skill.name}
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
