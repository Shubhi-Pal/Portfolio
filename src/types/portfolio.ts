export type SkillLevel = 'Beginner' | 'Intermediate';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export type ProjectStatus = 'Completed' | 'In Progress' | 'Repo Pending';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  note?: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string | null;
  githubPlaceholderLabel?: string;
  liveUrl?: string | null;
  status: ProjectStatus;
  category: 'Java & Backend' | 'AI & Python' | 'Web Development';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  graduationYear: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  credentialUrl?: string | null;
  dateLabel?: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  headline: string;
  greeting: string;
  intro: string;
  careerGoal: string;
  location: string;
  email: string;
  isEmailPlaceholder: boolean;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string | null;
  linkedinPlaceholder: string;
  resumeNote?: string;
}
