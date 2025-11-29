export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  github?: string;
  color: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // simpler to just use a string for icon name/svg path mapping
}
