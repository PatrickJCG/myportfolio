import { ShirtColorKey } from '../types';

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
