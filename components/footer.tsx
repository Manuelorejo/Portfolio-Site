"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Github, Mail, Download, ExternalLink, FileText } from "lucide-react"

const socialLinks = [
  { name: "GitHub", href: "https://github.com/Manuelorejo", icon: Github },
  { name: "Substack", href: "https://substack.com/@manuelorejo", icon: FileText },
  { name: "Email", href: "mailto:manuelorejo@gmail.com", icon: Mail },
]

const quickLinks = [
  { name: "Stack", href: "#stack" },
  { name: "Activity", href: "#activity" },
]

export function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-16 bg-secondary/30" id="contact">
      <div className="max-w-6xl mx-auto">
        {/* Contact CTA */}
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm tracking-wider mb-4 block">
            {"// Let's Connect"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Build Something?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            {"I'm always interested in hearing about new projects, opportunities, or just having a chat about data and ML."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
              asChild
            >
              <a href="mailto:manuelorejo@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Get in Touch
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-border hover:bg-secondary font-mono"
            >
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
          </div>
        </div>

        <Separator className="mb-12" />

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold font-mono text-sm">OE</span>
              </div>
              <span className="font-semibold text-foreground">Oreoluwa Ojo</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Data & AI Engineer building production-grade systems that turn raw data into actionable insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-primary transition-all"
                  aria-label={link.name}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} Oreoluwa Ojo. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground font-mono flex items-center gap-1">
            Built with
            <span className="text-primary">Next.js</span>
            &
            <span className="text-primary">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
