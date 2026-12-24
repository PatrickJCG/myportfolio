import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useViewMode, ViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';

const ROUTE_SWITCHER: { mode: ViewMode; label: string; to: string }[] = [
  { mode: 'hybrid', label: 'Hybrid', to: '/' },
  { mode: 'dev', label: 'Dev', to: '/dev' },
  { mode: 'design', label: 'Design', to: '/design' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mode = useViewMode();
  const { nav } = portfolioConfigs[mode];

  return (
    <header className="sticky top-0 z-40 bg-[#090B0A] border-b border-[#222B27]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        {/* Pixel Wordmark */}
        <a href="#" className="inline-flex items-center gap-2.5 shrink-0">
          <span className="w-2 h-2 bg-emerald-500 rounded-none" />
          <span className="font-display text-sm sm:text-[15px] tracking-wide text-[#F2F5F3]">
            Patrick Galang
          </span>
        </a>

        {/* Sharp 3-Way Route Switcher (Desktop) */}
        <div
          role="tablist"
          aria-label="Portfolio view mode"
          className="hidden sm:inline-flex items-center p-0.5 bg-[#0F1311] border border-[#222B27] rounded-none"
        >
          {ROUTE_SWITCHER.map((item) => {
            const isActive = mode === item.mode;
            return (
              <Link
                key={item.mode}
                to={item.to}
                role="tab"
                aria-selected={isActive}
                className={`relative px-3 py-1 rounded-none font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-[#04110B] font-medium'
                    : 'text-[#94A09B] hover:text-[#F2F5F3]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeRoutePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-emerald-500 rounded-none"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Desktop Anchor Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#94A09B]">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F2F5F3] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="mailto:patrickgalang.2024@gmail.com"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-4 py-2 rounded-none bg-[#F2F5F3] text-[#090B0A] hover:bg-white font-medium transition-colors"
          >
            Let's Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-none border border-[#222B27] bg-[#0F1311] text-[#94A09B] hover:text-[#F2F5F3] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Flat Sharp Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#0F1311] border-b border-[#222B27]"
          >
            <div className="px-6 py-5 space-y-5">
              <div className="flex items-center p-0.5 bg-[#090B0A] border border-[#222B27] rounded-none sm:hidden">
                {ROUTE_SWITCHER.map((item) => {
                  const isActive = mode === item.mode;
                  return (
                    <Link
                      key={item.mode}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex-1 text-center py-1.5 rounded-none font-mono text-[11px] uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'bg-emerald-500 text-[#04110B] font-medium'
                          : 'text-[#94A09B]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <nav className="flex flex-col gap-1">
                {nav.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 rounded-none font-mono text-xs uppercase tracking-wider text-[#C7D0CC] hover:text-[#F2F5F3] hover:bg-[#151B18] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
