import Image from "next/image"
import { personalInfo } from "@/lib/portfolio-data"

export function HeroSection() {
  return (
    <section className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 mb-12 sm:mb-16">
      <div className="flex-1 order-2 sm:order-1">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
          Hi, I'm {personalInfo.name} 👋
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
          {personalInfo.title}. {personalInfo.description}
        </p>
        {personalInfo.location && (
          <p className="text-sm text-muted-foreground mt-2">
            📍 {personalInfo.location}
          </p>
        )}
      </div>
      
      <div className="flex-shrink-0 order-1 sm:order-2 self-center sm:self-start">
        <div className="relative">
          <Image
            src={personalInfo.avatarUrl}
            alt={`${personalInfo.name} Avatar`}
            width={120}
            height={120}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-border"
            priority
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-background"></div>
        </div>
      </div>
    </section>
  )
}
