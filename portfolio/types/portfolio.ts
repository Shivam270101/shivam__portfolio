export type ThemeMode = "light" | "dark";

export type AccentTone = "neutral" | "accent" | "wire" | "spark" | "mint";

export type ProjectCategory = "Java / Spring" | "MERN / Next.js" | ".NET / C#";

export interface NavLink {
  href: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  tone: Exclude<AccentTone, "neutral">;
}

export interface ProfileData {
  name: string;
  role: string;
  headlineRole: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinUrl: string;
  github: string;
  githubUsername: string;
  githubUrl: string;
  summary: string;
  navLinks: NavLink[];
  heroMetrics: HeroMetric[];
}

export interface StackLayer {
  layer: string;
  note: string;
  tone: Exclude<AccentTone, "neutral">;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  commits: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  badge: string;
  period: string;
  stack: string[];
  repoName: string;
  repoUrl: string;
  featured?: boolean;
  points: string[];
}

export interface GenAIApplication {
  title: string;
  badge: string;
  repoUrl: string;
  description: string;
  highlights: string[];
}

export interface GenAITool {
  name: string;
  role: string;
}

export interface GenAIConcept {
  name: string;
  detail: string;
}

export interface GenAIData {
  applications: GenAIApplication[];
  tools: GenAITool[];
  concepts: GenAIConcept[];
}

export interface EducationItem {
  school: string;
  degree: string;
  location: string;
  period: string;
}

export interface EducationData {
  education: EducationItem[];
  achievements: string[];
}
