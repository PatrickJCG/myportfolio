import { Wrench, Languages, Code2, Palette, ShieldCheck, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { personalInfo, skillCategories } from '../data';

export function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 bg-white/60 border-y border-zinc-200/60">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Balanced Bios & Overview Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Role Overview & Dual Bios */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Palette className="w-4 h-4" />
                About Patrick
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-900 leading-tight">
                Digital / Web Designer & Specialist
              </h2>
            </div>

            <div className="space-y-4 text-zinc-600 leading-relaxed text-sm md:text-base">
              {/* Primary Role Bio */}
              <div className="bg-purple-50/70 p-6 rounded-3xl border border-purple-100/90 text-zinc-800 space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-purple-900 text-sm md:text-base">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>Digital & Web Design Focus (Primary Role)</span>
                </div>
                <p className="text-zinc-700 leading-relaxed text-sm">
                  {personalInfo.designBio}
                </p>
              </div>

              {/* Secondary Role Bio */}
              <div className="bg-blue-50/70 p-6 rounded-3xl border border-blue-100/90 text-zinc-800 space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-blue-900 text-sm md:text-base">
                  <Code2 className="w-4 h-4 text-blue-600" />
                  <span>Front-End Development & IT Capabilities (Secondary Roles)</span>
                </div>
                <p className="text-zinc-700 leading-relaxed text-sm">
                  {personalInfo.devBio}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Summary Card + Languages & Attributes (Fills & Balances Vertical Height) */}
          <div className="space-y-6 flex flex-col justify-between">
            
            {/* Key Professional Profile Highlights Card */}
            <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 text-white p-7 rounded-3xl shadow-xl border border-zinc-800 flex-1 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-6 -mr-6 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider mb-3">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Professional Profile Summary
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                  Design Aesthetics Meets Technical Execution
                </h3>
                <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">
                  Combining 7+ years of graphic design & digital media creation with front-end React capabilities and IT operations background.
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-zinc-800 text-xs text-zinc-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Primary: Digital & Web Layouts, Brand Systems & 3D Product Mockups</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Secondary: React Front-End Interfaces & IT Administration</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Atomic Design Architecture & Responsive UI Engineering</span>
                </div>
              </div>
            </div>

            {/* Languages & Personal Attributes Card */}
            <div className="bg-zinc-50/90 p-6 rounded-3xl border border-zinc-200/80 shadow-2xs">
              <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3 flex items-center gap-2">
                <Languages className="w-4 h-4 text-zinc-700" />
                Languages & Attributes
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-semibold text-zinc-800 shadow-2xs">
                  English (Fluent)
                </span>
                <span className="px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-semibold text-zinc-800 shadow-2xs">
                  Filipino (Native)
                </span>
                <span className="px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-medium text-zinc-600 shadow-2xs">
                  Creative
                </span>
                <span className="px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-medium text-zinc-600 shadow-2xs">
                  Proactive
                </span>
                <span className="px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-medium text-zinc-600 shadow-2xs">
                  Problem Solving
                </span>
                <span className="px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-medium text-zinc-600 shadow-2xs">
                  Versatile
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Technical Skills & Software Tools Grid */}
        <div className="pt-6 border-t border-zinc-200/60">
          <div className="mb-8">
            <h3 className="font-display text-2xl font-bold text-zinc-900 mb-2 flex items-center gap-2">
              <Wrench className="w-6 h-6 text-zinc-800" />
              Technical Skills & Software Tools
            </h3>
            <p className="text-zinc-600 text-sm md:text-base">Comprehensive skill set spanning design software, web development, IT infrastructure, and AI tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => (
              <div key={idx} className="bg-zinc-50/90 p-6 rounded-2xl border border-zinc-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-base font-bold text-zinc-900 mb-4 pb-2 border-b border-zinc-200 flex items-center gap-2">
                    {cat.category.includes('Code') && <Code2 className="w-4 h-4 text-blue-600" />}
                    {cat.category.includes('Design') && <Palette className="w-4 h-4 text-purple-600" />}
                    {cat.category.includes('IT') && <ShieldCheck className="w-4 h-4 text-emerald-600" />}
                    {cat.category.includes('AI') && <Cpu className="w-4 h-4 text-amber-600" />}
                    <span>{cat.category}</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx} 
                        className="px-3 py-1 bg-white border border-zinc-200/90 rounded-lg text-xs font-medium text-zinc-700 flex items-center gap-1.5 shadow-2xs"
                      >
                        {skill.name}
                        {skill.badge && (
                          <span className="text-[10px] text-zinc-400 font-normal">({skill.badge})</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
