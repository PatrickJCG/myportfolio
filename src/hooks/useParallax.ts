import { useState, useEffect } from 'react';

/**
 * Custom React hook for smooth parallax scrolling offsets.
 * @param speed Speed multiplier. Positive values move elements down, negative move elements up.
 */
export function useParallax(speed: number = 0.15) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    // Throttle via requestAnimationFrame for smooth 60fps performance
    let animationFrameId: number;

    const handleScroll = () => {
      animationFrameId = requestAnimationFrame(() => {
        setOffsetY(window.scrollY * speed);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [speed]);

  return offsetY;
}
