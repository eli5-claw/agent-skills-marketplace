import { skills, categories, frameworks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Star, Download, Zap, Search, Code, ShoppingBag } from "lucide-react";

export default function Home() {
  const featuredSkills = skills.slice(0, 4);
  const topRated = [...skills].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-slate-950/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">AgentSkills</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-violet-600">Browse</a>
            <a href="#" className="text-sm font-medium hover:text-violet-600">Categories</a>
            <a href="#" className="text-sm font-medium hover:text-violet-600">Developers</a>
            <a href="#" className="text-sm font-medium hover:text-violet-600">Docs</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Code className="w-4 h-4 mr-2" />
              Submit Skill
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="secondary" className="mb-4">
            The App Store for AI Agents
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Supercharge Your{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              AI Agent
            </span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Discover, buy, and sell reusable skills for OpenClaw, Bankr, Claude, and more. 
            Build powerful agents in minutes, not months.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-violet-600 hover:bg-violet-700">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Browse Skills
            </Button>
            <Button size="lg" variant="outline">
              <Code className="w-5 h-5 mr-2" />
              Become a Developer
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Skills", value: "120+" },
            { label: "Developers", value: "45" },
            { label: "Downloads", value: "10K+" },
            { label: "Categories", value: "8" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="pb-2 text-center">
                <CardTitle className="text-3xl">{stat.value}</CardTitle>
                <CardDescription>{stat.label}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              size="sm"
              className={category === "All" ? "bg-violet-600" : ""}
            >
              {category}
            </Button>
          ))}
        </div>
      </section>

      {/* Featured Skills */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Skills</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSkills.map((skill) => (
            <Card key={skill.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{skill.framework}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{skill.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-lg mt-2">{skill.name}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {skill.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  {skill.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">${skill.price}</span>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Download className="w-4 h-4" />
                    {skill.downloads}
                  </div>
                </div>
                
                <Button className="w-full mt-4 bg-violet-600 hover:bg-violet-700">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Top Rated */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Top Rated</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topRated.map((skill, index) => (
            <Card key={skill.id} className="relative">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold">
                #{index + 1}
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge>{skill.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{skill.rating}</span>
                    <span className="text-sm text-muted-foreground">({skill.reviews})</span>
                  </div>
                </div>
                <CardTitle className="mt-2">{skill.name}</CardTitle>
                <CardDescription>{skill.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    by {skill.author}
                  </div>
                  <span className="text-xl font-bold">${skill.price}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Build and Sell Your Own Skills</h2>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Have a great agent skill? Package it up and sell it to thousands of AI agent builders. 
              Keep 70% of every sale.
            </p>
            <Button size="lg" variant="secondary">
              Start Developing
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-slate-50 dark:bg-slate-950 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">AgentSkills</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built by Eli5DeFi • Powered by OpenClaw
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Twitter</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">GitHub</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Docs</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
