/**
 * Central configuration file for the Targeted Routing Strategy.
 * All per-route copy, filtering logic, and nav definitions live here.
 */

import { ViewMode } from '../context/RouteContext';
import { SkillCategory, CodingProject, Project, ProjectCategoryKey } from '../types';
import {
  skillCategories,
  devSkillCategories,
  codingProjects as allCodingProjects,
  projects as allProjects,
} from '../data';

export interface StatCard {
  value: string;
  label: string;
}

export interface HeroCTA {
  label: string;
  href: string;
  style: 'primary' | 'secondary' | 'ghost';
  iconName: 'Palette' | 'Code2' | 'Mail' | 'User';
}

export interface HeroConfig {
  eyebrow: string;
  headlineLead: string;
  summary: string;
  stats: StatCard[];
  ctas: HeroCTA[];
  availability: string;
  previewProjectIds: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavConfig {
  links: NavLink[];
}

export interface PortfolioConfig {
  hero: HeroConfig;
  nav: NavConfig;
  allowedProjectCategories: ProjectCategoryKey[];
  skillCategoryNames: string[];
  aboutTitle: string;
  aboutProfileSummary: string;
  aboutProfileHighlights: string[];
  contactTagline: string;
  showPortfolioSection: boolean;
  showCodingSection: boolean;
}

const hybridHero: HeroConfig = {
  eyebrow: 'Design Technologist',
  headlineLead: 'Crafting minimalist brand systems & interactive React experiences.',
  summary:
    '7+ years bridging commercial design—brochures, brand identities, 3D mockups—with fast, type-safe React engineering.',
  stats: [
    { value: '7+ yrs', label: 'Commercial design & ops' },
    { value: '27', label: 'T-shirt designs in 3D' },
    { value: '26', label: 'Brochures & catalogs' },
  ],
  ctas: [
    { label: 'Explore Projects', href: '#work', style: 'primary', iconName: 'Palette' },
    { label: 'Engineering', href: '#coding', style: 'secondary', iconName: 'Code2' },
    { label: 'Contact', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Available for Design Technologist & React roles',
  previewProjectIds: ['apparel-pickleball-icons', 'catalog-ei-farm', 'brochure-altrimo'],
};

const devHero: HeroConfig = {
  eyebrow: 'Front-End React Developer',
  headlineLead: 'Translating sharp visual design into fast, scalable React code.',
  summary:
    'Focused on React 19, TypeScript, Tailwind CSS, Vite, and Atomic Design architecture—grounded by 7+ years of visual design literacy.',
  stats: [
    { value: '5 apps', label: 'React & systems builds' },
    { value: 'Core', label: 'React · TS · Vite · Tailwind' },
    { value: 'Focus', label: 'Atomic Design & API / AI' },
  ],
  ctas: [
    { label: 'Engineering Projects', href: '#coding', style: 'primary', iconName: 'Code2' },
    { label: 'Tech Stack', href: '#about', style: 'secondary', iconName: 'User' },
    { label: 'Contact', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Open to Front-End React Developer roles',
  previewProjectIds: [],
};

const designHero: HeroConfig = {
  eyebrow: 'Digital & Web Designer',
  headlineLead: 'Minimalist brand identities, print collateral & 3D mockups.',
  summary:
    '7+ years delivering corporate brochures, brand systems, apparel graphics, web UI prototypes, and 3D packaging renders for real commercial clients.',
  stats: [
    { value: '7+ yrs', label: 'Commercial design work' },
    { value: '26', label: 'Brochures & catalogs' },
    { value: '27', label: 'T-shirt designs in 3D' },
  ],
  ctas: [
    { label: 'View Portfolio', href: '#work', style: 'primary', iconName: 'Palette' },
    { label: 'Design Tools', href: '#about', style: 'secondary', iconName: 'User' },
    { label: 'Contact', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Available for Brand & Digital Design roles',
  previewProjectIds: ['apparel-pickleball-icons', 'catalog-ei-farm', 'brochure-sunpro'],
};

const hybridNav: NavConfig = {
  links: [
    { label: 'Work', href: '#work' },
    { label: 'Engineering', href: '#coding' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
};

const devNav: NavConfig = {
  links: [
    { label: 'Engineering', href: '#coding' },
    { label: 'Experience', href: '#experience' },
    { label: 'Stack', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
};

const designNav: NavConfig = {
  links: [
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Tools', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const portfolioConfigs: Record<ViewMode, PortfolioConfig> = {
  hybrid: {
    hero: hybridHero,
    nav: hybridNav,
    allowedProjectCategories: ['all'],
    skillCategoryNames: ['Design & Prototyping', 'Engineering', 'AI & Infrastructure'],
    aboutTitle: 'Design Technologist',
    aboutProfileSummary:
      'Combining 7+ years of commercial graphic design & digital media creation with front-end React engineering and IT operations.',
    aboutProfileHighlights: [
      'Design & Prototyping: Web layouts, brand systems, print & 3D mockups',
      'Engineering & Ops: React applications, workflow automation & IT hosting',
      'Atomic Design architecture & high-performance UI execution',
    ],
    contactTagline:
      'Whether you need a Design Technologist, Front-End React Developer, brand system designer, or IT operations support, reach out anytime.',
    showPortfolioSection: true,
    showCodingSection: true,
  },

  dev: {
    hero: devHero,
    nav: devNav,
    allowedProjectCategories: [],
    skillCategoryNames: [
      'Frontend Engineering',
      'Architecture & Logic',
      'AI & Development Infrastructure',
      'Design Interpretation',
    ],
    aboutTitle: 'Front-End Engineering & Systems',
    aboutProfileSummary:
      'Building clean, responsive web applications with React, TypeScript, and Vite—backed by deep commercial design literacy for pixel-accurate execution.',
    aboutProfileHighlights: [
      'React, TypeScript, Tailwind CSS — modular production-grade web apps',
      'Atomic Design components translated accurately from visual systems',
      'Google Gen AI SDK, REST APIs, Vite tooling & Git workflows',
    ],
    contactTagline:
      'Open to Front-End React Developer roles, engineering collaborations, and technical consulting.',
    showPortfolioSection: false,
    showCodingSection: true,
  },

  design: {
    hero: designHero,
    nav: designNav,
    allowedProjectCategories: ['all'],
    skillCategoryNames: ['Design & Prototyping', 'AI & Infrastructure'],
    aboutTitle: 'Digital & Web Designer',
    aboutProfileSummary:
      '7+ years crafting commercial brand identities, corporate print collateral, web UI prototypes, and 3D product mockups across multiple industries.',
    aboutProfileHighlights: [
      'Brand Identity Systems: logos, typography, color systems & stationery',
      'Editorial & Print: multi-page brochures, specs, banners & magazine ads',
      '3D & Web UI: Blender 3D packaging, exhibition booths & React prototypes',
    ],
    contactTagline:
      'Available for brand identity projects, digital design roles, and creative collaborations.',
    showPortfolioSection: true,
    showCodingSection: false,
  },
};

export function getFilteredSkillCategories(mode: ViewMode): SkillCategory[] {
  if (mode === 'dev') return devSkillCategories;
  const { skillCategoryNames } = portfolioConfigs[mode];
  return skillCategories.filter((cat) => skillCategoryNames.includes(cat.category));
}

export function getFilteredCodingProjects(mode: ViewMode): CodingProject[] {
  if (mode === 'design') return [];
  return allCodingProjects;
}

export function getFilteredProjects(mode: ViewMode): Project[] {
  const { allowedProjectCategories } = portfolioConfigs[mode];
  if (allowedProjectCategories.length === 0) return [];
  if (allowedProjectCategories.includes('all')) return allProjects;
  return allProjects.filter((p) => allowedProjectCategories.includes(p.categoryKey));
}

export function getPreviewProjects(mode: ViewMode): Project[] {
  const ids = portfolioConfigs[mode].hero.previewProjectIds;
  return ids
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));
}
