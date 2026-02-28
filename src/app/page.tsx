"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Loader2, Star, GitFork, ExternalLink, Search } from "lucide-react";

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  owner: { login: string; avatar_url: string };
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  topics: string[];
  updated_at: string;
}

export default function SkillsMarketplace() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [filteredRepos, setFilteredRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchOpenClawSkills();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = repos.filter(repo =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredRepos(filtered);
    } else {
      setFilteredRepos(repos);
    }
  }, [repos, searchQuery]);

  async function fetchOpenClawSkills() {
    try {
      setLoading(true);
      setError(null);

      // Search for OpenClaw-related repos on GitHub
      const queries = [
        'openclaw skill',
        'openclaw agent',
        'bankr skill',
        'ai agent tool',
      ];

      const allRepos: GitHubRepo[] = [];

      for (const query of queries) {
        const response = await fetch(
          `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=25`
        );

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error('GitHub API rate limit exceeded. Please try again later.');
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        allRepos.push(...data.items);
      }

      // Remove duplicates and sort by stars
      const uniqueRepos = Array.from(new Map(allRepos.map(r => [r.id, r])).values());
      uniqueRepos.sort((a, b) => b.stargazers_count - a.stargazers_count);

      setRepos(uniqueRepos.slice(0, 50));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch skills');
      console.error('Error fetching GitHub repos:', err);
    } finally {
      setLoading(false);
    }
  }

  const formatStars = (count: number) => {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return count.toString();
  };

  const getCategoryFromTopics = (topics: string[]) => {
    if (topics.some(t => t.includes('trading') || t.includes('crypto'))) return 'Trading';
    if (topics.some(t => t.includes('defi') || t.includes('yield'))) return 'DeFi';
    if (topics.some(t => t.includes('social') || t.includes('twitter'))) return 'Social';
    if (topics.some(t => t.includes('data') || t.includes('analytics'))) return 'Analytics';
    return 'Tools';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-violet-600" />
          <p className="text-muted-foreground">Loading skills from GitHub...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error Loading Skills</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={fetchOpenClawSkills} className="w-full">
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xl">Agent Skills Marketplace</span>
            <Badge variant="secondary">Live from GitHub</Badge>
          </div>
          <div className="text-sm text-muted-foreground">
            {repos.length} skills found
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search skills by name, description, or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 max-w-md"
          />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRepos.map((repo) => (
            <Card key={repo.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <Badge>{getCategoryFromTopics(repo.topics)}</Badge>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {formatStars(repo.stargazers_count)}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      {formatStars(repo.forks_count)}
                    </span>
                  </div>
                </div>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <CardTitle className="text-lg mt-2">{repo.name}</CardTitle>
                </a>

                <CardDescription className="line-clamp-2">
                  {repo.description || "No description available"}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {repo.topics.slice(0, 4).map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    by {repo.owner.login}
                  </span>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredRepos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No skills match your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
