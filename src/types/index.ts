export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export interface Stat {
  value: string
  label: string
}

export interface Highlight {
  text: string
}

export interface Project {
  title: string
  subtitle: string
  description: string
  highlights: string[]
  stack: string
  gradient: string
  icon: string
}

export interface SubProject {
  name: string
  description: string
}

export interface Experience {
  company: string
  role: string
  period: string
  description: string
  projects: SubProject[]
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface Education {
  institution: string
  degree: string
  gpa: string
  coursework: string[]
  involvements: string[]
}

export interface PortfolioData {
  name: string
  tagline: string
  bio: string
  hero: {
    headline: string
    subheadline: string
    primaryCTA: string
    secondaryCTA: string
  }
  navLinks: NavLink[]
  socials: SocialLink[]
  stats: Stat[]
  banner: {
    title: string
    description: string
  }
  projects: Project[]
  experience: Experience[]
  skillCategories: SkillCategory[]
  about: {
    paragraphs: string[]
    explorations: string[]
  }
  education: Education
  contact: {
    email: string
    github: string
    linkedin: string
    portfolio: string
    cta: string
  }
  posts?: BlogPost[]
}

export interface BlogPost {
  title: string
  description: string
  date: string
  readTime: string
  category: string
  href: string
  highlights?: string[]
  stack?: string
}
