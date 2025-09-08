// src/components/about-section.tsx
import { aboutText } from "@/lib/portfolio-data"

export function AboutSection() {
  return (
    <section className="mb-12 sm:mb-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
        About
      </h2>
      <div className="prose prose-sm sm:prose-base max-w-none">
        <p className="text-muted-foreground leading-relaxed">
          {aboutText}
        </p>
        <p className="text-muted-foreground leading-relaxed mt-4">
          I'm passionate about creating digital experiences that make a difference. 
          Whether it's building scalable web applications, designing intuitive user interfaces, 
          or solving complex technical challenges, I approach every project with enthusiasm and attention to detail.
        </p>
        <p className="text-muted-foreground leading-relaxed mt-4">
          When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
          or sharing knowledge with the developer community.
        </p>
      </div>
    </section>
  )
}
