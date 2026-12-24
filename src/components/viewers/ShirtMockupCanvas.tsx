import React, { useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShirtColorKey } from '../../types';

export interface ShirtColorway {
  key: ShirtColorKey;
  label: string;
  base: string;
  highlight: string;
  shadow: string;
  innerNeck: string;
  stitch: string;
  swatchHex: string;
  isDark: boolean;
}

export const SHIRT_COLORWAYS: Record<ShirtColorKey, ShirtColorway> = {
  white: {
    key: 'white',
    label: 'Alabaster',
    base: '#EEF1EE',
    highlight: '#FFFFFF',
    shadow: '#C6CEC8',
    innerNeck: '#B8C1BB',
    stitch: 'rgba(20, 30, 26, 0.14)',
    swatchHex: '#EEF1EE',
    isDark: false,
  },
  black: {
    key: 'black',
    label: 'Obsidian',
    base: '#161B19',
    highlight: '#2A3330',
    shadow: '#090C0B',
    innerNeck: '#070A09',
    stitch: 'rgba(255, 255, 255, 0.11)',
    swatchHex: '#161B19',
    isDark: true,
  },
  pine: {
    key: 'pine',
    label: 'Botanical Pine',
    base: '#112E24',
    highlight: '#1E4A3A',
    shadow: '#081813',
    innerNeck: '#06120E',
    stitch: 'rgba(167, 243, 208, 0.14)',
    swatchHex: '#112E24',
    isDark: true,
  },
  slate: {
    key: 'slate',
    label: 'Charcoal Slate',
    base: '#2B3431',
    highlight: '#414E4A',
    shadow: '#161B1A',
    innerNeck: '#121615',
    stitch: 'rgba(255, 255, 255, 0.12)',
    swatchHex: '#2B3431',
    isDark: true,
  },
  sand: {
    key: 'sand',
    label: 'Warm Sand',
    base: '#DDD4C3',
    highlight: '#EFE9DC',
    shadow: '#B6AB97',
    innerNeck: '#A89D88',
    stitch: 'rgba(55, 45, 30, 0.16)',
    swatchHex: '#DDD4C3',
    isDark: false,
  },
};

export const SHIRT_COLORWAY_LIST: ShirtColorway[] = [
  SHIRT_COLORWAYS.black,
  SHIRT_COLORWAYS.white,
  SHIRT_COLORWAYS.pine,
  SHIRT_COLORWAYS.slate,
  SHIRT_COLORWAYS.sand,
];

interface ShirtMockupCanvasProps {
  artworkUrl: string;
  artworkAlt: string;
  color: ShirtColorKey;
  compact?: boolean;
  className?: string;
}

/**
 * Multi-layered heavyweight crewneck T-shirt mockup rig.
 * Uses unique SVG gradient IDs via useId() so multiple shirts can render safely in one grid.
 */
export function ShirtMockupCanvas({
  artworkUrl,
  artworkAlt,
  color,
  compact = false,
  className = '',
}: ShirtMockupCanvasProps) {
  const uid = useId().replace(/:/g, '');
  const palette = SHIRT_COLORWAYS[color];

  const torsoGradId = `torso-${uid}`;
  const leftSleeveGradId = `lsleeve-${uid}`;
  const rightSleeveGradId = `rsleeve-${uid}`;
  const collarGradId = `collar-${uid}`;
  const shirtClipId = `clip-${uid}`;
  const printShadowId = `pshadow-${uid}`;

  // Tailored heavyweight crewneck silhouette path (viewBox 0 0 500 560)
  const SHIRT_PATH =
    'M184 52 C210 66, 290 66, 316 52 L372 74 C402 88, 434 118, 472 184 L412 222 C394 194, 378 176, 366 164 L366 502 C366 510, 360 515, 352 516 L148 516 C140 515, 134 510, 134 502 L134 164 C122 176, 106 194, 88 222 L28 184 C66 118, 98 88, 128 74 Z';

  return (
    <div
      className={`relative select-none aspect-[500/560] w-full ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Base Volumetric Garment SVG */}
      <svg
        viewBox="0 0 500 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_22px_34px_rgba(0,0,0,0.48)]"
      >
        <defs>
          {/* Cylindrical torso lighting gradient */}
          <linearGradient id={torsoGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.shadow} />
            <stop offset="16%" stopColor={palette.base} />
            <stop offset="44%" stopColor={palette.highlight} />
            <stop offset="56%" stopColor={palette.highlight} />
            <stop offset="84%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.shadow} />
          </linearGradient>

          <linearGradient id={leftSleeveGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.highlight} />
            <stop offset="55%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.shadow} />
          </linearGradient>

          <linearGradient id={rightSleeveGradId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.highlight} />
            <stop offset="55%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.shadow} />
          </linearGradient>

          <linearGradient id={collarGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.shadow} />
            <stop offset="50%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.highlight} />
          </linearGradient>

          <clipPath id={shirtClipId}>
            <path d={SHIRT_PATH} />
          </clipPath>

          <filter id={printShadowId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="3"
              floodColor="#000000"
              floodOpacity={palette.isDark ? '0.28' : '0.12'}
            />
          </filter>
        </defs>

        {/* Inside back neck scoop (adds 3D collar cavity depth) */}
        <path
          d="M180 50 Q250 112 320 50 L312 80 Q250 132 188 80 Z"
          fill={palette.innerNeck}
          style={{ transition: 'fill 320ms ease' }}
        />

        {/* Subtle inner neck size-tag detail */}
        {!compact && (
          <rect
            x="236"
            y="67"
            width="28"
            height="14"
            rx="2"
            fill={palette.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)'}
          />
        )}

        {/* Main Garment Silhouette */}
        <path
          d={SHIRT_PATH}
          fill={`url(#${torsoGradId})`}
          style={{ transition: 'fill 320ms ease' }}
        />

        {/* Shaded Sleeve Overlays + Soft Armhole Depth */}
        <g clipPath={`url(#${shirtClipId})`}>
          <path
            d="M20 185 L128 70 L144 166 L90 230 Z"
            fill={`url(#${leftSleeveGradId})`}
            opacity="0.72"
          />
          <path
            d="M480 185 L372 70 L356 166 L410 230 Z"
            fill={`url(#${rightSleeveGradId})`}
            opacity="0.72"
          />

          {/* Vertical shoulder/torso soft drape folds */}
          <path
            d="M158 148 Q168 310 156 516"
            stroke={palette.shadow}
            strokeWidth="12"
            strokeLinecap="round"
            opacity={palette.isDark ? '0.45' : '0.32'}
            fill="none"
          />
          <path
            d="M342 148 Q332 310 344 516"
            stroke={palette.shadow}
            strokeWidth="12"
            strokeLinecap="round"
            opacity={palette.isDark ? '0.45' : '0.32'}
            fill="none"
          />
          <path
            d="M206 165 Q214 315 204 516"
            stroke={palette.highlight}
            strokeWidth="16"
            opacity={palette.isDark ? '0.16' : '0.36'}
            fill="none"
          />
          <path
            d="M294 165 Q286 315 296 516"
            stroke={palette.highlight}
            strokeWidth="16"
            opacity={palette.isDark ? '0.12' : '0.28'}
            fill="none"
          />

          {/* Gentle chest overhead ambient gradient */}
          <radialGradient id={`chestglow-${uid}`} cx="50%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={palette.isDark ? '0.09' : '0.25'} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <rect x="0" y="0" width="500" height="560" fill={`url(#chestglow-${uid})`} />

          {/* Bottom hem gradient shadow */}
          <linearGradient id={`hemshade-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity={palette.isDark ? '0.35' : '0.11'} />
          </linearGradient>
          <rect x="120" y="438" width="260" height="90" fill={`url(#hemshade-${uid})`} />

          {/* Twin-needle stitch lines (sleeves + bottom hem) */}
          <path
            d="M36 176 L94 214"
            stroke={palette.stitch}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <path
            d="M464 176 L406 214"
            stroke={palette.stitch}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <line
            x1="136"
            y1="498"
            x2="364"
            y2="498"
            stroke={palette.stitch}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* Subtle armhole seam curves */}
          <path
            d="M134 164 C138 122, 134 92, 128 74"
            stroke={palette.stitch}
            strokeWidth="1.1"
            fill="none"
          />
          <path
            d="M366 164 C362 122, 366 92, 372 74"
            stroke={palette.stitch}
            strokeWidth="1.1"
            fill="none"
          />
        </g>

        {/* Ribbed Front Crewneck Collar Ring */}
        <path
          d="M180 51 C198 110, 302 110, 320 51 C316 48, 309 47, 305 51 C292 92, 208 92, 195 51 C191 47, 184 48, 180 51 Z"
          fill={`url(#${collarGradId})`}
        />
        <path
          d="M184 54 C202 104, 298 104, 316 54"
          stroke={palette.stitch}
          strokeWidth="1.2"
          fill="none"
        />
      </svg>

      {/* Composite Chest Print Zone (transparent PNG integrated onto fabric!) */}
      <div
        className="absolute flex items-center justify-center pointer-events-none"
        style={{
          top: '23.5%',
          left: '28%',
          width: '44%',
          height: '44%',
          transform: 'translateZ(8px)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={artworkUrl}
            src={artworkUrl}
            alt={artworkAlt}
            initial={compact ? false : { opacity: 0, scale: 0.9, y: 6 }}
            animate={{ opacity: 0.96, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -4 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            draggable={false}
            className="max-w-full max-h-full object-contain will-change-transform"
            style={{
              filter: palette.isDark
                ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.28))'
                : 'drop-shadow(0 1px 2px rgba(0,0,0,0.08))',
            }}
          />
        </AnimatePresence>
      </div>

      {/* Subtle Fabric-Fold Shading Overlay above Print (sells real ink-in-cotton wrap) */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: '23%',
          left: '28%',
          width: '44%',
          height: '45%',
          background: palette.isDark
            ? 'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, transparent 18%, rgba(255,255,255,0.06) 46%, transparent 66%, rgba(0,0,0,0.24) 100%)'
            : 'linear-gradient(90deg, rgba(0,0,0,0.07) 0%, transparent 18%, rgba(255,255,255,0.12) 48%, transparent 68%, rgba(0,0,0,0.08) 100%)',
          mixBlendMode: 'overlay',
        }}
      />
    </div>
  );
}
