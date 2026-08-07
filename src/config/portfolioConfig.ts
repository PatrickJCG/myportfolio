/**
 * Central configuration file for the Targeted Routing Strategy.
 * All per-route copy, filtering logic, and nav definitions live here.
 * No UI logic — pure data. Zero component duplication.
 */

import { ViewMode } from '../context/RouteContext';
import { SkillCategory, CodingProject, Project } from '../types';
import {
  skillCategories,
  devSkillCategories,
  codingProjects as allCodingProjects,
  projects as allProjects,
} from '../data';

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────

export interface StatCard {
  value: string;
  label: string;
  colorClass: string; // Tailwind text color class e.g. 'text-teal-600'
  iconName: 'Award' | 'Wrench' | 'Briefcase';
}

export interface HeroPill {
  label: string;
  style: 'dark' | 'blue' | 'emerald';
}

export interface HeroCTA {
  label: string;
  href: string;
  style: 'primary' | 'secondary' | 'ghost';
  iconName: 'Palette' | 'Code2' | 'Mail' | 'User';
}

export interface HeroConfig {
  badge: string;
  pills: HeroPill[];
  summary: string;
  stats: StatCard[];
  ctas: HeroCTA[];
  availability: string;
}

export interface NavLink {
  label: string;
  href: string;
  iconName: 'Palette' | 'Code2' | 'Briefcase' | 'User' | 'Mail';
}

export interface NavConfig {
  desktopLinks: { label: string; href: string }[];
  mobileLinks: NavLink[];
}

export interface PortfolioConfig {
  hero: HeroConfig;
  nav: NavConfig;
  allowedProjectCategories: ('all' | 'web' | 'branding' | '3d-print')[];
  skillCategoryNames: string[];
  aboutTitle: string;
  aboutProfileSummary: string;
  aboutProfileHighlights: { text: string; color: 'teal' | 'blue' | 'emerald' }[];
  contactTagline: string;
  showPortfolioSection: boolean;
  showCodingSection: boolean;
}

// ─────────────────────────────────────────────
// HERO CONFIGS
// ─────────────────────────────────────────────

const hybridHero: HeroConfig = {
  badge: 'Design Technologist',
  pills: [
    { label: 'Digital & Web Designer', style: 'dark' },
    { label: 'React Developer', style: 'blue' },
    { label: 'IT Administrator', style: 'emerald' },
  ],
  summary:
    'I bridge the gap between design and engineering. I craft high-impact brand systems and UI layouts, seamlessly translating them into scalable, high-performance React applications.',
  stats: [
    { value: '7+ Years', label: 'Design & Technical Experience', colorClass: 'text-teal-600', iconName: 'Award' },
    { value: 'Core Stack', label: 'React, Tailwind, Figma, TypeScript', colorClass: 'text-blue-600', iconName: 'Wrench' },
    { value: 'Specializations', label: 'UI/UX Engineering, Brand Identity, System Admin', colorClass: 'text-emerald-600', iconName: 'Briefcase' },
  ],
  ctas: [
    { label: 'Explore Digital & Web Work', href: '#work', style: 'primary', iconName: 'Palette' },
    { label: 'Digital Product & AI Engineering', href: '#coding', style: 'secondary', iconName: 'Code2' },
    { label: 'Contact Me', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Available for Design Technologist & React Roles',
};

const devHero: HeroConfig = {
  badge: 'Front-End React Developer',
  pills: [
    { label: 'React & TypeScript', style: 'dark' },
    { label: 'Atomic Design Architecture', style: 'blue' },
    { label: 'API & AI Integrations', style: 'emerald' },
  ],
  summary:
    'I build fast, scalable React applications utilizing modern frontend workflows. My background in graphic design allows me to accurately interpret visual brand identities and translate them into precise, pixel-perfect UIs.',
  stats: [
    { value: '5 Apps', label: 'React & Systems Projects', colorClass: 'text-teal-600', iconName: 'Award' },
    { value: 'Core Stack', label: 'React, TypeScript, Tailwind CSS, Vite', colorClass: 'text-blue-600', iconName: 'Wrench' },
    { value: 'Expertise', label: 'Atomic Design, API Integration, Excel Logic', colorClass: 'text-emerald-600', iconName: 'Briefcase' },
  ],
  ctas: [
    { label: 'View Engineering Projects', href: '#coding', style: 'primary', iconName: 'Code2' },
    { label: 'Skills & Tech Stack', href: '#about', style: 'secondary', iconName: 'User' },
    { label: 'Contact Me', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Open to Front-End React Developer Roles',
};

const designHero: HeroConfig = {
  badge: 'Digital & Web Designer',
  pills: [
    { label: 'Brand Identity & Systems', style: 'dark' },
    { label: 'UI/UX Layout Design', style: 'blue' },
    { label: '3D & Print Production', style: 'emerald' },
  ],
  summary:
    'I craft high-impact brand systems, UI/UX layouts, and digital experiences — from concept typography to polished 3D product mockups. 7+ years of commercial design work with real clients across multiple industries.',
  stats: [
    { value: '7+ Years', label: 'Commercial Design & Brand Experience', colorClass: 'text-teal-600', iconName: 'Award' },
    { value: 'Design Stack', label: 'Figma, Illustrator, Photoshop, Blender 3D', colorClass: 'text-blue-600', iconName: 'Wrench' },
    { value: 'Expertise', label: 'Brand Systems, Layout, 3D Product Design', colorClass: 'text-emerald-600', iconName: 'Briefcase' },
  ],
  ctas: [
    { label: 'View Design Portfolio', href: '#work', style: 'primary', iconName: 'Palette' },
    { label: 'Skills & Design Tools', href: '#about', style: 'secondary', iconName: 'User' },
    { label: 'Contact Me', href: '#contact', style: 'ghost', iconName: 'Mail' },
  ],
  availability: 'Available for Design & Creative Director Roles',
};

// ─────────────────────────────────────────────
// NAV CONFIGS
// ─────────────────────────────────────────────

const hybridNav: NavConfig = {
  desktopLinks: [
    { label: 'Digital & Web Showcase', href: '#work' },
    { label: 'Engineering Projects', href: '#coding' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills & Bio', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  mobileLinks: [
    { label: 'Design Portfolio', href: '#work', iconName: 'Palette' },
    { label: 'Engineering Projects', href: '#coding', iconName: 'Code2' },
    { label: 'Work Experience', href: '#experience', iconName: 'Briefcase' },
    { label: 'Skills & Bio', href: '#about', iconName: 'User' },
    { label: 'Contact Me', href: '#contact', iconName: 'Mail' },
  ],
};

const devNav: NavConfig = {
  desktopLinks: [
    { label: 'Engineering Projects', href: '#coding' },
    { label: 'Experience', href: '#experience' },
    { label: 'Tech Stack & Skills', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  mobileLinks: [
    { label: 'Engineering Projects', href: '#coding', iconName: 'Code2' },
    { label: 'Work Experience', href: '#experience', iconName: 'Briefcase' },
    { label: 'Tech Stack & Skills', href: '#about', iconName: 'User' },
    { label: 'Contact Me', href: '#contact', iconName: 'Mail' },
  ],
};

const designNav: NavConfig = {
  desktopLinks: [
    { label: 'Design Portfolio', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Design Tools & Skills', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  mobileLinks: [
    { label: 'Design Portfolio', href: '#work', iconName: 'Palette' },
    { label: 'Work Experience', href: '#experience', iconName: 'Briefcase' },
    { label: 'Design Tools & Skills', href: '#about', iconName: 'User' },
    { label: 'Contact Me', href: '#contact', iconName: 'Mail' },
  ],
};

// ─────────────────────────────────────────────
// FULL PORTFOLIO CONFIGS
// ─────────────────────────────────────────────

export const portfolioConfigs: Record<ViewMode, PortfolioConfig> = {
  hybrid: {
    hero: hybridHero,
    nav: hybridNav,
    allowedProjectCategories: ['all'],
    skillCategoryNames: ['Design & Prototyping', 'Engineering', 'AI & Infrastructure'],
    aboutTitle: 'Design Technologist',
    aboutProfileSummary:
      'Combining 7+ years of commercial graphic design & digital media creation with front-end React engineering and IT operations background.',
    aboutProfileHighlights: [
      { text: 'Design & Prototyping: Web Layouts, Brand Systems & 3D Product Mockups', color: 'teal' },
      { text: 'Engineering & Ops: React Front-End Applications & IT Infrastructure', color: 'blue' },
      { text: 'Atomic Design Architecture & Responsive UI Engineering', color: 'emerald' },
    ],
    contactTagline:
      'Whether you have an opening for a Front-End Developer, need graphic design & branding expertise, or IT administration support, feel free to reach out.',
    showPortfolioSection: true,
    showCodingSection: true,
  },

  dev: {
    hero: devHero,
    nav: devNav,
    allowedProjectCategories: [],
    skillCategoryNames: ['Frontend Engineering', 'Architecture & Logic', 'AI & Development Infrastructure', 'Design Interpretation'],
    aboutTitle: 'Front-End Engineering & Systems',
    aboutProfileSummary:
      'On the engineering front, I build clean, fast, and responsive web applications with React, TypeScript, and Vite. My background in commercial graphic design allows me to accurately interpret visual brand identities and provided UI mockups, translating them directly into precise React components using proper state management, React hooks, and Atomic Design architecture.',
    aboutProfileHighlights: [
      { text: 'React, TypeScript, Tailwind CSS — building production-grade web apps.', color: 'teal' },
      { text: 'Interpreting design assets and mockups to build clean, modular Atomic Design components.', color: 'blue' },
      { text: 'Google Gen AI SDK & API integrations, Vite environment setup, Git version control.', color: 'emerald' },
    ],
    contactTagline:
      'Open to Front-End React Developer roles, engineering collaborations, and technical consulting. Let\'s build something great together.',
    showPortfolioSection: false,
    showCodingSection: true,
  },

  design: {
    hero: designHero,
    nav: designNav,
    allowedProjectCategories: ['branding', '3d-print'],
    skillCategoryNames: ['Design & Prototyping', 'AI & Infrastructure'],
    aboutTitle: 'Digital & Web Designer',
    aboutProfileSummary:
      '7+ years crafting commercial design systems, brand identities, and 3D product mockups for real clients across multiple industries.',
    aboutProfileHighlights: [
      { text: 'Brand Identity Systems: logo design, typography, color, stationery', color: 'teal' },
      { text: 'UI/UX Layout Design: web interfaces, digital marketing assets, pitch decks', color: 'blue' },
      { text: '3D Product Design & Merchandise: Blender 3D modeling and print production', color: 'emerald' },
    ],
    contactTagline:
      'Available for branding projects, creative design roles, and agency collaborations. Let\'s create something visually exceptional.',
    showPortfolioSection: true,
    showCodingSection: false,
  },
};

// ─────────────────────────────────────────────
// FILTER HELPERS
// ─────────────────────────────────────────────

/**
 * Returns the skill categories visible for a given view mode.
 */
export function getFilteredSkillCategories(mode: ViewMode): SkillCategory[] {
  if (mode === 'dev') return devSkillCategories;
  const { skillCategoryNames } = portfolioConfigs[mode];
  return skillCategories.filter((cat) => skillCategoryNames.includes(cat.category));
}

/**
 * Returns the coding projects for a given view mode.
 * On 'dev', all coding projects are shown.
 * On 'hybrid', all coding projects are shown.
 * On 'design', coding projects section is hidden entirely (returns empty — not used).
 */
export function getFilteredCodingProjects(mode: ViewMode): CodingProject[] {
  if (mode === 'design') return [];
  return allCodingProjects;
}

/**
 * Returns the visual projects for a given view mode.
 * 'hybrid' — all projects.
 * 'design' — branding and 3d-print only.
 * 'dev'    — portfolio section is hidden (returns empty — not used).
 */
export function getFilteredProjects(mode: ViewMode): Project[] {
  const { allowedProjectCategories } = portfolioConfigs[mode];
  if (allowedProjectCategories.length === 0 || allowedProjectCategories.includes('all')) {
    return allProjects;
  }
  return allProjects.filter((p) => allowedProjectCategories.includes(p.categoryKey));
}
