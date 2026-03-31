// Types derived from the resume data structure
export interface Personal {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  avatar: string;
  resumeUrl: string;
  bio: string;
  shortBio: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export interface SkillsData {
  categories: SkillCategory[];
  tags: string[];
}

export interface Experience {
  id: string;
  company: string;
  logo: string;
  role: string;
  type: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  highlights: string[];
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  github: string;
  live: string;
  featured: boolean;
  stats: { stars: number; forks: number };
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  url: string;
  icon: string;
}

export interface Achievement {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface Education {
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
  gpa: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  url: string;
}

export interface ResumeData {
  personal: Personal;
  social: SocialLink[];
  skills: SkillsData;
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  education: Education[];
  blog: BlogPost[];
}

export type Template = "minimal" | "professional" | "creative";
