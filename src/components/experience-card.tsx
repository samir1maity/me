// src/components/experience-card.tsx
import { WorkExperience } from "@/types"

interface ExperienceCardProps extends WorkExperience {}

export function ExperienceCard({
  company,
  position,
  period,
  description,
  logo,
  logoColor = "bg-primary"
}: ExperienceCardProps) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors">
      <div 
        className={`w-10 h-10 sm:w-12 sm:h-12 ${logoColor} rounded-full flex items-center justify-center text-primary-foreground font-bold text-base sm:text-lg flex-shrink-0`}
      >
        {logo}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
          <h3 className="font-semibold text-card-foreground text-base sm:text-lg">
            {company}
          </h3>
          <span className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-0">
            {period}
          </span>
        </div>
        
        <p className="text-sm sm:text-base text-muted-foreground mb-2 font-medium">
          {position}
        </p>
        
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}
