import { useState, useEffect } from 'react';
import { Pencil, PenTool, Ruler, FileText, Brush, Compass, Shapes } from 'lucide-react';

export function ParallaxBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      animationFrameId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Top Right Soft Gradient Aura (-0.3x) */}
      <div
        className="absolute top-10 -right-20 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/12 via-indigo-500/10 to-transparent rounded-full blur-3xl transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.3}px)` }}
      />

      {/* 2. Middle Left Soft Blue Aura (0.25x) */}
      <div
        className="absolute top-[35%] -left-32 w-[550px] h-[550px] bg-gradient-to-tr from-blue-500/12 via-sky-400/10 to-transparent rounded-full blur-3xl transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.25}px)` }}
      />

      {/* 3. Lower Right Soft Teal Aura (-0.25x) */}
      <div
        className="absolute top-[65%] -right-28 w-[500px] h-[500px] bg-gradient-to-tl from-emerald-500/12 via-teal-500/10 to-transparent rounded-full blur-3xl transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.25}px)` }}
      />

      {/* --- SUBTLE DRAWING & SKETCHING PARALLAX ICONS --- */}

      {/* 4. Pencil Icon (Top Left - Moves UP: -0.32x) */}
      <div
        className="absolute top-48 left-[7%] hidden md:flex p-3 bg-purple-50/50 border border-purple-200/40 rounded-2xl shadow-xs text-purple-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.32}px) rotate(${12 + scrollY * 0.05}deg)` }}
      >
        <Pencil className="w-6 h-6 stroke-[1.75]" />
      </div>

      {/* 5. Pen Tool Icon (Top Right - Moves DOWN: 0.28x) */}
      <div
        className="absolute top-80 right-[8%] hidden md:flex p-3 bg-blue-50/50 border border-blue-200/40 rounded-2xl shadow-xs text-blue-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.28}px) rotate(${-15 - scrollY * 0.04}deg)` }}
      >
        <PenTool className="w-6 h-6 stroke-[1.75]" />
      </div>

      {/* 6. Ruler Icon (Mid Left - Moves UP: -0.35x) */}
      <div
        className="absolute top-[650px] left-[5%] hidden lg:flex p-3 bg-indigo-50/50 border border-indigo-200/40 rounded-2xl shadow-xs text-indigo-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.35}px) rotate(${45 + scrollY * 0.03}deg)` }}
      >
        <Ruler className="w-6 h-6 stroke-[1.75]" />
      </div>

      {/* 7. Paper Sheet Icon (Mid Right - Moves DOWN: 0.22x) */}
      <div
        className="absolute top-[1100px] right-[6%] hidden lg:flex p-3 bg-amber-50/50 border border-amber-200/40 rounded-2xl shadow-xs text-amber-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.22}px) rotate(${-8 + scrollY * 0.02}deg)` }}
      >
        <FileText className="w-6 h-6 stroke-[1.75]" />
      </div>

      {/* 8. Paintbrush Icon (Lower Left - Moves UP: -0.28x) */}
      <div
        className="absolute top-[1500px] left-[7%] hidden md:flex p-3 bg-emerald-50/50 border border-emerald-200/40 rounded-2xl shadow-xs text-emerald-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.28}px) rotate(${25 - scrollY * 0.04}deg)` }}
      >
        <Brush className="w-6 h-6 stroke-[1.75]" />
      </div>

      {/* 9. Compass Drafting Icon (Lower Right - Moves DOWN: 0.3x) */}
      <div
        className="absolute top-[1900px] right-[7%] hidden md:flex p-3 bg-purple-50/50 border border-purple-200/40 rounded-2xl shadow-xs text-purple-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.3}px) rotate(${-20 + scrollY * 0.03}deg)` }}
      >
        <Compass className="w-6 h-6 stroke-[1.75]" />
      </div>

      {/* 10. Design Shapes Icon (Bottom Left - Moves UP: -0.25x) */}
      <div
        className="absolute top-[2300px] left-[8%] hidden lg:flex p-3 bg-sky-50/50 border border-sky-200/40 rounded-2xl shadow-xs text-sky-600/70 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.25}px) rotate(${10 + scrollY * 0.02}deg)` }}
      >
        <Shapes className="w-6 h-6 stroke-[1.75]" />
      </div>
    </div>
  );
}
