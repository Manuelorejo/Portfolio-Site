"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Mail, FileText, Download } from "lucide-react"

const roles = ["Data & AI Engineer", "ML Scientist", "Problem Solver"]

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    const typeSpeed = isDeleting ? 50 : 100
    const pauseTime = 2000

    if (!isDeleting && displayText === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
      }
    }, typeSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRoleIndex])

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-4xl">
        <div className="mb-6">
          <span className="text-primary font-mono text-sm tracking-wider">
            {"// Hello, I'm"}
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight">
          Oreoluwa Ojo
        </h1>
        
        <div className="flex items-center gap-2 mb-8">
          <span className="text-muted-foreground font-mono text-lg md:text-xl">{">"}</span>
          <span className="text-primary font-mono text-xl md:text-2xl lg:text-3xl">
            {displayText}
          </span>
          <span className="w-0.5 h-6 md:h-8 bg-primary animate-pulse" />
        </div>
        
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          {"I'm always interested in hearing about new projects, opportunities, or just having a chat about data and ML."}
        </p>
        
        <div className="flex flex-wrap gap-4 mb-12">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
            onClick={() => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Pipeline
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-border hover:bg-secondary font-mono"
            asChild
          >
            <a href="/Ojo Oreoluwa Emmanuel(CV).pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </a>
          </Button>        </div>
        
        <div className="flex items-center gap-6">
          <a 
            href="https://github.com/Manuelorejo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
          </a>
          <a 
            href="https://substack.com/@manuelorejo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <FileText className="h-5 w-5" />
          </a>
          <a 
            href="mailto:manuelorejo@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
      
      {/* Decorative grid pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>
    </section>
  )
}
