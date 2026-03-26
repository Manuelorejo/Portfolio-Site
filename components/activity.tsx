"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GitCommit, GitPullRequest, FolderGit2, Activity, TrendingUp, Code2 } from "lucide-react"

// Simulated contribution data for the graph
const contributionData = Array.from({ length: 52 }, () =>
  Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
)

const stats = [
  { label: "Public Repos", value: "39", icon: FolderGit2 },
  { label: "Followers", value: "5", icon: Activity },
  { label: "Following", value: "5", icon: GitPullRequest },
  { label: "Since", value: "2022", icon: GitCommit },
]

const recentActivity = [
  { type: "commit", repo: "Dyslexia-Detector", message: "Updated CNN model architecture", time: "Recent" },
  { type: "commit", repo: "AI-Image-detector", message: "Integrated SightEngine API", time: "Oct 2025" },
  { type: "commit", repo: "AI-Powered-BI-Dashboard", message: "Added LLM Q&A feature", time: "Jun 2025" },
  { type: "commit", repo: "hustlr", message: "Initial React + Vite setup", time: "Mar 2025" },
  { type: "commit", repo: "AI-Powered-Job-Portal", message: "Resume analysis feature", time: "Aug 2025" },
]

function getIntensityColor(level: number) {
  switch (level) {
    case 0:
      return "bg-secondary"
    case 1:
      return "bg-primary/20"
    case 2:
      return "bg-primary/40"
    case 3:
      return "bg-primary/60"
    case 4:
      return "bg-primary"
    default:
      return "bg-secondary"
  }
}

function getActivityIcon(type: string) {
  switch (type) {
    case "commit":
      return <GitCommit className="h-4 w-4 text-primary" />
    case "pr":
      return <GitPullRequest className="h-4 w-4 text-chart-2" />
    default:
      return <Code2 className="h-4 w-4 text-muted-foreground" />
  }
}

export function ActivitySection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24" id="activity">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-primary font-mono text-sm tracking-wider mb-4 block">
            {"// GitHub Activity"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            @Manuelorejo
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Data Analyst, Data Scientist and AI Engineer passionate about using data and AI to solve problems.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-5 w-5 text-primary" />
                  <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-mono">
                    GitHub
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground font-mono">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contribution Graph */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Contribution Graph
                </CardTitle>
                <span className="text-xs text-muted-foreground font-mono">Last 52 weeks</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="flex gap-1 min-w-max">
                  {contributionData.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1">
                      {week.map((day, dayIndex) => (
                        <div
                          key={`${weekIndex}-${dayIndex}`}
                          className={`w-3 h-3 rounded-sm ${getIntensityColor(day)} transition-colors hover:ring-1 hover:ring-primary/50`}
                          title={`${day} contributions`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
                <span>Less</span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`w-3 h-3 rounded-sm ${getIntensityColor(level)}`}
                    />
                  ))}
                </div>
                <span>More</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Recent Repos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <div className="mt-0.5">
                      {getActivityIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">
                        {item.message}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-primary font-mono truncate">
                          {item.repo}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
