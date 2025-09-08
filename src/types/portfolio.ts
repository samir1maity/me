export interface WorkExperience {
  company: string
  position: string
  period: string
  description: string
  logo: string
  logoColor?: string
}

export interface Education {
  institution: string
  degree: string
  period: string
  logo: string
}

export interface Project {
  title: string
  description: string
  period: string
  technologies: string[]
  website?: string
  source?: string
}

export interface Hackathon {
  name: string
  location: string
  date: string
  description: string
  links?: {
    github?: string
    devpost?: string
    website?: string
    article?: string
    youtube?: string
  }
  logo: string
}

export interface Skill {
  name: string
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'language'
}

export interface SocialLink {
  href: string
  label: string
  icon: string
}

export interface PersonalInfo {
  name: string
  title: string
  description: string
  avatarUrl: string
  email?: string
  location?: string
}
