import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { TechStack } from "@/components/tech-stack"
import { Projects } from "@/components/projects"
import { ActivitySection } from "@/components/activity"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <TechStack />
      <Projects />
      <ActivitySection />
      <Footer />
    </main>
  )
}
