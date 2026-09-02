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

export type ProjectCategoryKey = 'all' | 'web' | 'branding' | '3d-print';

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

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  location?: string;
  itResponsibilities: string[];
  designResponsibilities: {
    title: string;
    description: string;
  }[];
  generalResponsibilities: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; icon?: string; badge?: string }[];
}

export interface Project {
  id: string;
  title: string;
  categoryKey: ProjectCategoryKey;
  deliverableType?: DeliverableTypeKey;
  categoryLabel: string;
  description: string;
  highlights?: string[];
  imageUrl: string;
  span?: 'col-span-1' | 'col-span-2' | 'col-span-1 md:col-span-2' | 'col-span-1 md:row-span-2';
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  badge?: string;
}


