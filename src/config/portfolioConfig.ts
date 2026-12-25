/**
 * Central configuration file for the Targeted Routing Strategy.
 * All per-route copy, filtering logic, and nav definitions live here.
 */

import { ViewMode } from '../context/RouteContext';
import { SkillCategory, CodingProject, Project, ProjectCategoryKey } from '../types';
import {
  skillCategories,
  devSkillCategories,
  hybridSkillCategories,
  codingProjects as allCodingProjects,
  hybridCodingProjects,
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
  aboutLeftBlocks?: { label: string; text: string }[];
  aboutProfileSummary: string;
  aboutProfileHighlights: string[];
  aboutToolsSubtitle?: string;
  contactTagline: string;
  showPortfolioSection: boolean;
  showCodingSection: boolean;
}

const hybridHero: HeroConfig = {
  eyebrow: 'MARKETING DESIGN & WEB SUPPORT',
  headlineLead: 'Marketing visuals, print collateral & simple web pages.',
  summary:
    '7+ years supporting B2B marketing and sales teams with catalogs, pitch decks, 3D mockups, and responsive web pages.',
  stats: [
    { value: '7+ yrs', label: 'Marketing & design' },
    { value: '26', label: 'Sales brochures & catalogs' },
    { value: '27', label: '3D apparel mockups' },
  ],
  ctas: [
    { label: 'Explore Projects', href: '#work', style: 'primary', iconName: 'Palette' },
    { label: 'Web Tools', href: '#coding', style: 'secondary', iconName: 'Code2' },
    { label: 'Contact', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Open to roles in graphic design, marketing support, multimedia VA, and web design.',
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
  eyebrow: 'GRAPHIC & MARKETING DESIGNER',
  headlineLead: 'Brand assets, print collateral & 3D product mockups.',
  summary:
    '7+ years designing logos, B2B catalogs, and pitch decks from concept to print-ready files.',
  stats: [
    { value: '7+ yrs', label: 'Commercial design work' },
    { value: '26', label: 'Brochures & catalogs' },
    { value: '27', label: '3D apparel mockups' },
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
    { label: 'Web Tools', href: '#coding' },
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
    skillCategoryNames: ['DESIGN & 3D', 'WEB & DIGITAL', 'MARKETING & WORKFLOW'],
    aboutTitle: 'MARKETING & DESIGN SUPPORT',
    aboutLeftBlocks: [
      {
        label: 'PRINT, BRAND & 3D',
        text: 'I have 7+ years of experience creating print-ready brochures, catalogs, logos, marketing visuals, and 3D product mockups for B2B brands.',
      },
      {
        label: 'DIGITAL & WEB SUPPORT',
        text: 'I also turn designs into responsive web pages using React and CSS, and use AI tools and simple automations to speed up day-to-day marketing work.',
      },
    ],
    aboutProfileSummary:
      'Helping marketing and sales teams stay on-brand across print, 3D, and the web.',
    aboutProfileHighlights: [
      'Print & Branding: Catalogs, brochures, logos, and pitch decks',
      'Digital & 3D: Social visuals, photo retouching, and Blender mockups',
      'Web & Workflow: Simple React sites, Trello tracking, and AI tools',
    ],
    aboutToolsSubtitle:
      'Software and tools I use across print, digital marketing, and web projects.',
    contactTagline:
      'Open to roles in graphic design, marketing support, multimedia VA, and web design.',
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
  if (mode === 'hybrid') return hybridSkillCategories;
  if (mode === 'dev') return devSkillCategories;
  const { skillCategoryNames } = portfolioConfigs[mode];
  return skillCategories.filter((cat) => skillCategoryNames.includes(cat.category));
}

export function getFilteredCodingProjects(mode: ViewMode): CodingProject[] {
  if (mode === 'design') return [];
  if (mode === 'hybrid') return hybridCodingProjects;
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
