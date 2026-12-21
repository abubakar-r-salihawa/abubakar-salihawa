export type ThemeMode = 'light' | 'dark';

export type ProjectCategory = 'all' | 'ai' | 'data' | 'software' | 'marine';

export type ProjectVisualType =
  | 'ai-guardian'
  | 'ecocycle'
  | 'quantum'
  | 'fraud-ml'
  | 'finsuite'
  | 'zarahs'
  | 'sounding'
  | 'delta-hmi'
  | 'otto-robot'
  | 'robotic-arm'
  | 'case-studies'
  | 'eda-retail'
  | 'smart-iot'
  | 'mediasniffer'
  | 'elastic-strings';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, 'all'>;
  description: string;
  longDescription: string;
  highlights?: string[];
  metrics?: ProjectMetric[];
  technologies: string[];
  visualType: ProjectVisualType;
  imageUrl?: string;
  gallery?: string[];
  accentColor: 'cyan' | 'indigo' | 'emerald' | 'amber' | 'violet';
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  bentoSpan?: 'wide' | 'tall' | 'standard';
  status: 'live' | 'completed' | 'research' | 'prototype';
  date: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  technologies?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  achievements?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issuerGroup: 'Maritime & IMO' | 'IBM' | 'Microsoft & LinkedIn' | 'Google & HP' | 'Engineering & AI';
  date: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
    codeSnippet?: string;
  }[];
  category: string;
  date: string;
  readTime: number;
  accentColor: 'cyan' | 'indigo' | 'emerald';
}
