export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  role: string;
  year: string;
  challenges?: string;
  solutions?: string;
  techStack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  type: 'education' | 'work' | 'certification';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Technical' | 'Software' | 'Soft Skills';
}