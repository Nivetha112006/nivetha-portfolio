export interface Project {
  id: string;
  title: string;
  category: 'GenAI & LLMs' | 'Computer Vision' | 'Data Engineering' | 'NLP & Deep Learning' | 'MLOps & Systems';
  shortDescription: string;
  fullDescription: string;
  impactMetrics: string[];
  techStack: string[];
  architectureSummary: string;
  githubUrl?: string;
  demoUrl?: string;
  paperUrl?: string;
  featured: boolean;
  interactiveType: 'llm-playground' | 'vision-detector' | 'pipeline-simulator' | 'neural-visualizer';
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Research' | 'Contract' | 'Internship';
  summary: string;
  bulletPoints: string[];
  skillsUsed: string[];
  metrics: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experienceYears: number;
    tags: string[];
    isHot?: boolean;
  }[];
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  date: string;
  abstract: string;
  authors: string[];
  pdfUrl?: string;
  doi?: string;
  citations: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badgeIcon: string;
  credentialUrl?: string;
  skills: string[];
}

export interface Award {
  id: string;
  title: string;
  event: string;
  place: string;
  date: string;
  description: string;
  prize?: string;
}

export interface ResumeData {
  personal: {
    fullName: string;
    title: string;
    headline: string;
    email: string;
    phone?: string;
    location: string;
    linkedin: string;
    github: string;
    leetcode?: string;
    kaggle?: string;
    huggingface?: string;
    website: string;
    summary: string;
    status: string;
    languages?: string[];
  };
  education: {
    degree: string;
    institution: string;
    period: string;
    gpa: string;
    honors: string;
    courses: string[];
  }[];
  experiences: WorkExperience[];
  projects: Project[];
  skills: SkillCategory[];
  publications: Publication[];
  certifications: Certification[];
  awards: Award[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedQuestions?: string[];
  actionLink?: {
    text: string;
    url: string;
  };
}
