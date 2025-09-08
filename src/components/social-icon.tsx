"use client"

// src/components/social-icon.tsx
import { ReactNode } from "react"

interface SocialIconProps {
  href: string
  children: ReactNode
  label: string
}

export function SocialIcon({ href, children, label }: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={label}
    >
      {children}
    </a>
  )
}

interface SocialButtonProps {
  onClick?: () => void
  children: ReactNode
  label: string
}

export function SocialButton({ onClick, children, label }: SocialButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={label}
    >
      {children}
    </button>
  )
}
