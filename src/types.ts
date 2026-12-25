export interface PersonalInfo {
  name: string;
  titles: string[];
  location: string;
  emails: string[];
  phones: string[];
  education?: {
    degree: string;
    field: string;
    institution: string;
    period: string;
  };
  summary: string;
  devBio: string;
  designBio: string;
}

export type ProjectCategoryKey =
  | 'all'
  | 'brochures'
  | 'brand-identity'
  | 'stationery'
  | 'apparel'
  | 'packaging-3d'
  | 'print-displays'
  | 'web-ui';

export type MockupViewerType =
  | 'flipbook-spread'
  | 'flipbook-sheet'
  | 'card-flip'
  | 'tactile-card'
  | 'browser-3d'
  | 'studio-stage'
  | 'apparel-3d';

export type ShirtColorKey = 'white' | 'black' | 'pine' | 'slate' | 'sand';

export interface ApparelDesignItem {
  id: string;
  title: string;
  subtitle: string;
  artworkUrl: string;
  defaultColor: ShirtColorKey;
}

export interface ProjectGalleryItem {
  label: string;
  imageUrl: string;
  surface?: 'dark' | 'light';
}

export interface FlipbookSpreadData {
  outerSpreadUrl: string; // Left half = Back Cover, Right half = Front Cover
  innerSpreadUrl: string; // Left half = Inside Left, Right half = Inside Right
  mockupUrl?: string;
}

export interface CodingProject {
  id: string;
  title: string;
  subtitle: string;
  techStack: string[];
  description: string;
  highlights: string[];
  tag: string;
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface ExperienceRoleItem {
  title: string;
  description: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  roleByMode?: {
    hybrid: string;
    dev: string;
    design: string;
  };
  period: string;
  location?: string;
  itResponsibilities: string[];
  designResponsibilities: ExperienceRoleItem[];
  devFocusItems?: ExperienceRoleItem[];
  designFocusItems?: ExperienceRoleItem[];
  generalResponsibilities: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; icon?: string; badge?: string }[];
}

export type BrochureSubCategory =
  | 'catalogs'
  | 'bifold-4p'
  | 'double-sided-2p'
  | 'spec-sheets';

export type LogoSubCategory = 'original-marks' | 'vector-redraw';

export type PrintSubCategory = 'ads-banners' | 'calendars-notebooks' | 'cards-id';

export interface Project {
  id: string;
  title: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  brochureSubCategory?: BrochureSubCategory;
  logoSubCategory?: LogoSubCategory;
  printSubCategory?: PrintSubCategory;
  categoryLabel: string;
  viewerType: MockupViewerType;
  viewerBadge: string;
  description: string;
  highlights?: string[];
  imageUrl: string;
  logoWhiteUrl?: string;
  logoBlackUrl?: string;
  flipbookSpreads?: FlipbookSpreadData;
  flipbookPages?: string[];
  pageAspectRatio?: number;
  flipBackImageUrl?: string;
  apparelDesigns?: ApparelDesignItem[];
  gallery?: ProjectGalleryItem[];
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  badge?: string;
}
