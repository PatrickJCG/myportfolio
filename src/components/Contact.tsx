import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Copy, Check, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data';
import { useViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';
import { CalmFadeIn } from './motion/MotionPrimitives';

export function Contact() {
  const mode = useViewMode();
  const config = portfolioConfigs[mode];
  const [copied, setCopied] = useState(false);

  const primaryEmail = personalInfo.emails[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore quietly if clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      className="py-20 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-[#222B27]"
    >
      <CalmFadeIn>
        <div className="rounded-none bg-[#0F1311] border border-[#222B27] p-8 sm:p-12 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
          <div className="space-y-5 max-w-xl">
            <span className="inline-block px-2.5 py-1 rounded-none bg-[#0B291E] border border-[#1D6B4C] font-mono text-[10px] uppercase tracking-widest text-[#34D399]">
              Let's Connect
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F2F5F3] leading-[1.15]">
              Build something sharp & purposeful.
            </h2>
            <p className="text-sm sm:text-base text-[#94A09B] leading-relaxed">
              {config.contactTagline}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#D0D8D4]">
                <Mail className="w-4 h-4 text-[#94A09B] shrink-0" />
                <a
                  href={`mailto:${primaryEmail}`}
                  className="hover:text-[#F2F5F3] transition-colors"
                >
                  {primaryEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-none border font-mono text-[10px] uppercase transition-colors ${
                    copied
                      ? 'bg-[#0B291E] border-[#1D6B4C] text-[#34D399]'
                      : 'bg-[#151B18] border-[#222B27] text-[#94A09B] hover:border-[#F2F5F3] hover:text-[#F2F5F3]'
                  }`}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {personalInfo.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#94A09B] hover:text-[#F2F5F3] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5E6B65] shrink-0" />
                  <span>{phone}</span>
                </a>
              ))}

              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#94A09B]">
                <MapPin className="w-4 h-4 text-[#5E6B65] shrink-0" />
                <span>{personalInfo.location}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-5 w-full lg:w-auto shrink-0">
            <a
              href={`mailto:${primaryEmail}`}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-none bg-[#F2F5F3] hover:bg-white text-[#090B0A] font-mono text-xs uppercase tracking-wider font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send an Email
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider text-[#5E6B65]">
              <Link to="/" className="hover:text-[#F2F5F3] transition-colors">
                Hybrid
              </Link>
              <span>/</span>
              <Link to="/dev" className="hover:text-[#F2F5F3] transition-colors">
                Dev
              </Link>
              <span>/</span>
              <Link to="/design" className="hover:text-[#F2F5F3] transition-colors">
                Design
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[#5E6B65]">
          <span>&copy; {new Date().getFullYear()} Patrick John Galang. All rights reserved.</span>
          <span>React · TypeScript · Three.js · Motion</span>
        </div>
      </CalmFadeIn>
    </footer>
  );
}
