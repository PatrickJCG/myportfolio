import { useState } from 'react';
import { Menu, X, Code2, Palette, Briefcase, User, Mail } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 bg-white/85 backdrop-blur-md z-40 border-b border-zinc-200/60 shadow-2xs">
      <a href="#" className="flex items-center gap-2 group">
        <div className="font-display font-bold text-xl tracking-tight text-zinc-900 group-hover:text-purple-600 transition-colors">
          Patrick John <span className="text-zinc-500 font-normal group-hover:text-purple-500">Galang</span>
        </div>
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
        <a href="#work" className="hover:text-zinc-900 transition-colors">Digital & Web Showcase</a>
        <a href="#coding" className="hover:text-zinc-900 transition-colors">Web Development</a>
        <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
        <a href="#about" className="hover:text-zinc-900 transition-colors">Skills & Bio</a>
        <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-white/95 backdrop-blur-xl border-b border-zinc-200/80 p-6 space-y-4 shadow-xl z-50 animate-fade-in">
          <nav className="flex flex-col gap-3 font-medium text-sm text-zinc-700">
            <a
              href="#coding"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-zinc-100 rounded-2xl transition-colors"
            >
              <Code2 className="w-4 h-4 text-blue-600" />
              <span>Coding & Web Projects</span>
            </a>
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-zinc-100 rounded-2xl transition-colors"
            >
              <Palette className="w-4 h-4 text-purple-600" />
              <span>Design Portfolio</span>
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-zinc-100 rounded-2xl transition-colors"
            >
              <Briefcase className="w-4 h-4 text-emerald-600" />
              <span>Work Experience</span>
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-zinc-100 rounded-2xl transition-colors"
            >
              <User className="w-4 h-4 text-amber-600" />
              <span>Skills & Bio</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-zinc-100 rounded-2xl transition-colors"
            >
              <Mail className="w-4 h-4 text-red-500" />
              <span>Contact Me</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}


