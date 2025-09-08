// src/components/social-links.tsx
import { Github, Linkedin, Twitter, Mail } from "lucide-react"
import { SocialIcon } from "./social-icon"
import { socialLinks } from "@/lib/portfolio-data"

export function SocialLinks() {
  return (
    <footer className="border-t border-border pt-6 sm:pt-8">
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        <SocialIcon href={socialLinks.github} label="GitHub">
          <Github className="w-4 h-4 text-muted-foreground" />
        </SocialIcon>
        
        <SocialIcon href={socialLinks.linkedin} label="LinkedIn">
          <Linkedin className="w-4 h-4 text-muted-foreground" />
        </SocialIcon>
        
        <SocialIcon href={socialLinks.twitter} label="Twitter">
          <Twitter className="w-4 h-4 text-muted-foreground" />
        </SocialIcon>
        
        <SocialIcon href={socialLinks.email} label="Email">
          <Mail className="w-4 h-4 text-muted-foreground" />
        </SocialIcon>
      </div>
      
      <div className="text-center mt-4">
        <p className="text-xs text-muted-foreground">
          © 2024 Samir Maity. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
