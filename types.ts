export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export interface ProjectItem {
  name: string;
  year: string;
  description: string;
  role: string;
}

export interface CertCategory {
  vendor: string;
  logo: string; // Using text/icon placeholder logic
  certs: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
