import React, { useState } from 'react';
import { Menu, X, Code2, Palette, Briefcase, User, Mail } from 'lucide-react';
import { useViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';

type MobileIconName = 'Palette' | 'Code2' | 'Briefcase' | 'User' | 'Mail';

function MobileIcon({ name }: { name: MobileIconName }): React.ReactElement {
  const icons: Record<MobileIconName, React.ReactElement> = {
    Palette: <Palette className="w-4 h-4 text-teal-600" />,
    Code2: <Code2 className="w-4 h-4 text-blue-600" />,
    Briefcase: <Briefcase className="w-4 h-4 text-emerald-600" />,
    User: <User className="w-4 h-4 text-amber-600" />,
    Mail: <Mail className="w-4 h-4 text-red-500" />,
  };
  return icons[name];
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mode = useViewMode();
  const { nav } = portfolioConfigs[mode];

  return (
    <header className="py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 bg-white/85 backdrop-blur-md z-40 border-b border-zinc-200/60 shadow-2xs">
      <a href="#" className="flex items-center gap-2 group">
        <div className="font-display font-bold text-xl tracking-tight text-zinc-900 group-hover:text-teal-600 transition-colors">
          Patrick John <span className="text-zinc-500 font-normal group-hover:text-teal-500">Galang</span>
        </div>
      </a>

      {/* Desktop Navigation — driven by mode config */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
        {nav.desktopLinks.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-zinc-900 transition-colors">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <a
          href="mailto:patrickgalang.2024@gmail.com"
          className="hidden sm:inline-flex text-xs md:text-sm font-medium bg-zinc-900 text-zinc-50 px-5 py-2.5 rounded-full hover:bg-zinc-800 transition-all shadow-sm hover:shadow"
        >
          Let's Talk
        </a>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation — driven by mode config */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-white/95 backdrop-blur-xl border-b border-zinc-200/80 p-6 space-y-4 shadow-xl z-50 animate-fade-in">
          <nav className="flex flex-col gap-3 font-medium text-sm text-zinc-700">
            {nav.mobileLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 hover:bg-zinc-100 rounded-2xl transition-colors"
              >
                <MobileIcon name={link.iconName} />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
