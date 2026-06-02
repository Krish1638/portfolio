export interface PersonalInfo {
  name: string
  firstName: string
  title: string
  tagline: string
  bio: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  resumeUrl: string
  openToWork: boolean
}

export interface Stat {
  label: string
  value: string
  suffix: string
  description: string
}

export interface Differentiator {
  emoji: string
  title: string
  description: string
}

export interface SkillItem {
  name: string
  level: number
}

export interface SkillCategory {
  category: string
  color: string
  items: SkillItem[]
}

export interface ProjectMetric {
  label: string
  value: string
  sub: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  techStack: string[]
  metrics: ProjectMetric[]
  challenges: string[]
  solutions: string[]
  github: string
  liveUrl: string | null
  featured: boolean
  type: string
  duration: string
  gradient: string
}

export interface Experience {
  company: string
  role: string
  duration: string
  type: string
  highlights: string[]
}

export interface Education {
  institution: string
  degree: string
  duration: string
  location: string
  cgpa: number
  current: boolean
}

export interface Certification {
  title: string
  issuer: string
  color: string
}

export interface CodingProfile {
  platform: string
  stats: string
  detail: string
  url: string
  color: string
}

export interface PipelineStep {
  id: string
  label: string
  sub: string
  color: string
  x: number
}

export interface AIArchitecture {
  title: string
  subtitle: string
  keyInsight: string
  pipeline: PipelineStep[]
  languages: string[]
  trainedOn: string
  personas: number
  steps: number
}

export interface RecruiterStrength {
  icon: string
  title: string
  detail: string
}

export interface RecruiterSummary {
  headline: string
  topLine: string
  strengths: RecruiterStrength[]
  closingLine: string
}

export interface ResumeData {
  personal: PersonalInfo
  stats: Stat[]
  differentiation: Differentiator[]
  skills: SkillCategory[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  certifications: Certification[]
  codingProfiles: CodingProfile[]
  aiArchitecture: AIArchitecture
  recruiterSummary: RecruiterSummary
}
