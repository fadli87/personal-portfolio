export type ProjectCategory = 'all' | 'web_app' | 'graphic_design';

export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'web_app' | 'graphic_design';
  subCategory: string; // e.g. "SaaS Platform", "E-Commerce", "Brand Identity", "UI/UX Design", "Poster & Print", "Social Media Kit"
  description: string;
  fullDescription: string;
  image: string;
  galleryImages?: string[];
  tags: string[]; // e.g. ["React", "Tailwind", "Node.js"] or ["Illustrator", "Photoshop", "Figma"]
  year: string;
  client?: string;
  role: string;
  featured?: boolean;
  
  // Web app specific fields
  demoUrl?: string;
  githubUrl?: string;
  features?: string[];
  architectureNotes?: string;
  
  // Graphic design specific fields
  colorPalette?: ColorSwatch[];
  typography?: string[];
  deliverables?: string[];
  designToolbox?: string[];
  
  // Case study
  challenge?: string;
  solution?: string;
  results?: string[];
}

export interface SkillCategory {
  title: string;
  type: 'dev' | 'design';
  skills: {
    name: string;
    level: number; // 0 - 100
    iconName: string;
    description: string;
    experience: string;
  }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: 'work' | 'freelance' | 'education';
  description: string;
  achievements: string[];
  skills: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  projectType: 'web_app' | 'graphic_design' | 'both' | 'consultation';
  budget: string;
  message: string;
  date: string;
}
