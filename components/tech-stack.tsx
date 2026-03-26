"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Database, Cloud, Code2, BarChart3 } from "lucide-react"

const techCategories = [
  {
    title: "Modeling & Stats",
    icon: Brain,
    description: "Building and deploying ML models",
    technologies: [
      { name: "Scikit-Learn", level: "Expert" },
      { name: "PyTorch", level: "Advanced" },
      { name: "TensorFlow", level: "Advanced" },
      { name: "XGBoost", level: "Expert" },
      { name: "statsmodels", level: "Advanced" },
    ],
    gradient: "from-primary/20 to-primary/5",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Data Engineering",
    icon: Database,
    description: "Scalable data infrastructure",
    technologies: [
      { name: "SQL", level: "Expert" },
      { name: "Apache Spark", level: "Advanced" },
      { name: "Airflow", level: "Expert" },
    ],
    gradient: "from-chart-2/20 to-chart-2/5",
    span: "md:col-span-2",
  },
  {
    title: "Deployment",
    icon: Cloud,
    description: "Production infrastructure",
    technologies: [
      { name: "Docker", level: "Expert" },
    ],
    gradient: "from-chart-3/20 to-chart-3/5",
    span: "md:col-span-2",
  },
  {
    title: "Languages",
    icon: Code2,
    description: "Core programming",
    technologies: [
      { name: "Python", level: "Expert" },
      { name: "R", level: "Advanced" },
    ],
    gradient: "from-chart-4/20 to-chart-4/5",
    span: "md:col-span-2",
  },
  {
    title: "Visualization",
    icon: BarChart3,
    description: "Data storytelling",
    technologies: [
      { name: "Plotly", level: "Expert" },
      { name: "Microsoft BI", level: "Advanced" },
      { name: "Seaborn", level: "Expert" },
      { name: "Matplotlib", level: "Expert" },
    ],
    gradient: "from-chart-5/20 to-chart-5/5",
    span: "md:col-span-2",
  },
]

function getLevelColor(level: string) {
  switch (level) {
    case "Expert":
      return "bg-primary/20 text-primary border-primary/30"
    case "Advanced":
      return "bg-chart-2/20 text-chart-2 border-chart-2/30"
    case "Intermediate":
      return "bg-chart-3/20 text-chart-3 border-chart-3/30"
    default:
      return "bg-muted text-muted-foreground border-border"
  }
}

export function TechStack() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24" id="stack">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-primary font-mono text-sm tracking-wider mb-4 block">
            {"// Tech Stack"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tools of the Trade
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A curated collection of technologies I use to build production-ready ML systems and data pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {techCategories.map((category) => (
            <Card 
              key={category.title} 
              className={`${category.span} bg-gradient-to-br ${category.gradient} border-border/50 hover:border-primary/30 transition-all duration-300 group`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-secondary">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-foreground">
                      {category.title}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">{category.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <Badge 
                      key={tech.name} 
                      variant="outline" 
                      className={`${getLevelColor(tech.level)} text-xs font-mono`}
                    >
                      {tech.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
