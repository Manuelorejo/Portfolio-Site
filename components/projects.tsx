"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Layers, Brain, Eye, BarChart3 } from "lucide-react"

const projects = [
  {
    title: "Dyslexia Detector",
    icon: Brain,
    problem: "Early dyslexia detection in children requires expensive specialist assessments, limiting accessibility for many families.",
    solution: "Built a web application using a CNN model to classify handwriting samples into 3 categories (Normal, Reversal, Corrected), each significant for dyslexia screening.",
    tech: ["Python", "TensorFlow", "CNN", "Jupyter Notebook", "Streamlit"],
    links: { 
      github: "https://github.com/Manuelorejo/Dyslexia-Detector", 
      demo: null 
    },
  },
  {
    title: "AI Image Detector",
    icon: Eye,
    problem: "With the rise of AI-generated images, distinguishing real from synthetic content has become increasingly difficult.",
    solution: "Developed a hybrid detection system combining SightEngine API with local forensic checks to accurately identify AI-generated images.",
    tech: ["Python", "SightEngine API", "Image Forensics", "Flask"],
    links: { 
      github: "https://github.com/Manuelorejo/AI-Image-detector", 
      demo: null 
    },
  },
  {
    title: "AI-Powered BI Dashboard",
    icon: BarChart3,
    problem: "Non-technical users struggle to extract insights from complex datasets without specialized data analysis skills.",
    solution: "Created an interactive analytics dashboard using Streamlit with LLMs, enabling natural language Q&A, automated visualizations, and data profiling from CSV, Excel, PDF, and DOCX files.",
    tech: ["Python", "Streamlit", "LLMs", "SQL", "Pandas", "Plotly"],
    links: { 
      github: "https://github.com/Manuelorejo/AI-Powered-Business-Intelligence-Dashboard", 
      demo: null 
    },
  },
  {
    title: "Hustlr",
    icon: Layers,
    problem: "Job seekers need a streamlined platform to discover opportunities and manage their job search efficiently.",
    solution: "Built a modern web application with React and TypeScript, deployed on Vercel, providing a clean interface for job discovery and tracking.",
    tech: ["TypeScript", "React", "Vite", "CSS", "Vercel"],
    links: { 
      github: "https://github.com/Manuelorejo/hustlr", 
      demo: "https://hustlr-mu.vercel.app" 
    },
  },
]

export function Projects() {
  console.log("[v0] Projects component rendering with", projects.length, "projects")
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 bg-secondary/30" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-primary font-mono text-sm tracking-wider mb-4 block">
            {"// Featured Projects"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Projects & Applications
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A selection of data science, machine learning, and web development projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 flex flex-col group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded bg-primary/10">
                    <project.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    Project {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col gap-5">
                {/* Problem & Solution */}
                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-mono text-primary mb-1 block">PROBLEM</span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-primary mb-1 block">SOLUTION</span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="outline" 
                      className="text-xs font-mono border-border text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto pt-4 border-t border-border">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-muted-foreground hover:text-primary font-mono text-xs"
                    asChild
                  >
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-1.5" />
                      Code
                    </a>
                  </Button>
                  {project.links.demo && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-muted-foreground hover:text-primary font-mono text-xs"
                      asChild
                    >
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-1.5" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
