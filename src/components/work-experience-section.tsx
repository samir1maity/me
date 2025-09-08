// src/components/work-experience-section.tsx
import { ExperienceCard } from "./experience-card"
import { workExperience } from "@/lib/portfolio-data"

export function WorkExperienceSection() {
  return (
    <section className="mb-12 sm:mb-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
        Work Experience
      </h2>
      
      <div className="space-y-6 sm:space-y-8">
        {workExperience.map((experience, index) => (
          <ExperienceCard
            key={`${experience.company}-${index}`}
            {...experience}
          />
        ))}
      </div>
    </section>
  )
}
