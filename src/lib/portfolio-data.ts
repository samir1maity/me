import { WorkExperience, Education, Project, Hackathon, Skill, PersonalInfo } from "@/types"

export const personalInfo: PersonalInfo = {
  name: "Samir Maity",
  title: "Software Engineer & Full-Stack Developer",
  description: "Passionate about building innovative solutions and creating exceptional user experiences. I love turning complex problems into simple, beautiful designs.",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  email: "samir@example.com",
  location: "India"
}

export const aboutText = `I'm a passionate software engineer with expertise in full-stack development. I love building innovative solutions that make a real impact. With experience in modern web technologies and a keen eye for design, I create applications that are both functional and beautiful.`

export const workExperience: WorkExperience[] = [
  {
    company: "TechCorp Solutions",
    position: "Senior Full-Stack Developer",
    period: "2022 - Present",
    description: "Led development of scalable web applications using React, Node.js, and cloud technologies. Implemented microservices architecture and improved system performance by 40%.",
    logo: "T",
    logoColor: "bg-blue-500"
  },
  {
    company: "StartupXYZ",
    position: "Frontend Developer",
    period: "2021 - 2022",
    description: "Developed responsive web applications using React and TypeScript. Collaborated with design team to implement pixel-perfect UIs and optimized application performance.",
    logo: "S",
    logoColor: "bg-green-500"
  },
  {
    company: "Digital Agency",
    position: "Junior Developer",
    period: "2020 - 2021",
    description: "Built client websites using modern web technologies. Gained experience in responsive design, API integration, and version control systems.",
    logo: "D",
    logoColor: "bg-purple-500"
  }
]

export const education: Education[] = [
  {
    institution: "University of Technology",
    degree: "Bachelor of Computer Science",
    period: "2016 - 2020",
    logo: "U"
  },
  {
    institution: "Online Learning Platform",
    degree: "Full-Stack Web Development",
    period: "2020 - 2021",
    logo: "O"
  }
]

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
    period: "2023 - Present",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    website: "#",
    source: "#"
  },
  {
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team collaboration features.",
    period: "2022 - 2023",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Material-UI"],
    website: "#",
    source: "#"
  },
  {
    title: "Weather Dashboard",
    description: "A responsive weather application with location-based forecasts and interactive maps.",
    period: "2021 - 2022",
    technologies: ["Vue.js", "Express.js", "OpenWeather API", "Chart.js"],
    website: "#",
    source: "#"
  }
]

export const skills: Skill[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "language" },
  { name: "Node.js", category: "backend" },
  { name: "Python", category: "language" },
  { name: "PostgreSQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "Docker", category: "devops" },
  { name: "AWS", category: "devops" },
  { name: "Git", category: "devops" }
]

export const hackathons: Hackathon[] = [
  {
    name: "Tech Innovation Hackathon",
    location: "Virtual",
    date: "March 2023",
    description: "Developed a real-time collaboration tool for remote teams using WebRTC and React.",
    links: { github: "#", website: "#" },
    logo: "T"
  },
  {
    name: "AI/ML Challenge",
    location: "Online",
    date: "January 2023",
    description: "Built an AI-powered content recommendation system using machine learning algorithms.",
    links: { github: "#" },
    logo: "A"
  }
]

export const socialLinks = {
  github: "https://github.com/samirmaity",
  linkedin: "https://linkedin.com/in/samirmaity",
  twitter: "https://twitter.com/samirmaity",
  email: "mailto:samir@example.com"
} as const
