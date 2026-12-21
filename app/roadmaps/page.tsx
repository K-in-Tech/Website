"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Layers3,
  Map,
  Rocket,
  Search,
  Signal,
  Code2,
  Server,
  Brain,
  GitBranch,
  Binary,
  Sparkles,
  Flame,
  Database,
  ShieldCheck,
  Smartphone,
  Cloud,
  Palette,
  Link2,
  LucideIcon,
} from "lucide-react";
import { roadmaps } from "@/data/roadmaps";
import { roadmapSteps } from "@/data/roadmap-steps";
import Container from "@/components/layout/container";

const categoryIcons: Record<string, LucideIcon> = {
  "Frontend Development": Code2,
  Backend: Server,
  Fullstack: Layers3,
  "Artificial Intelligence": Brain,
  DevOps: GitBranch,
  Programming: Binary,
  Beginner: Sparkles,
  Advanced: Flame,
  "Data Science & Engineering": Database,
  Cybersecurity: ShieldCheck,
  "Mobile Development": Smartphone,
  "Cloud Computing": Cloud,
  Design: Palette,
  Web3: Link2,
};

function getCategoryIcon(category: string): LucideIcon {
  return categoryIcons[category] || Map;
}

function getDifficultyStyle(difficulty: string) {
  if (difficulty.includes("Advanced")) {
    return "bg-purple-500/10 text-purple-300 border-purple-500/20";
  }
  if (difficulty.includes("Intermediate")) {
    return "bg-blue-500/10 text-blue-300 border-blue-500/20";
  }
  return "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
}

const accents = [
  "from-indigo-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-purple-500 to-fuchsia-400",
  "from-pink-500 to-rose-400",
  "from-amber-500 to-orange-400",
];

export default function RoadmapsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    return ["all", ...Array.from(new Set(roadmaps.map((r) => r.category)))];
  }, []);

  const totalTopics = useMemo(
    () => roadmaps.reduce((sum, r) => sum + r.topics.length, 0),
    []
  );

  const totalModules = useMemo(
    () =>
      Object.values(roadmapSteps).reduce(
        (sum, steps) => sum + steps.length,
        0
      ),
    []
  );

  const totalProjects = useMemo(
    () =>
      Object.values(roadmapSteps).reduce(
        (sum, steps) =>
          sum +
          steps.reduce(
            (s, step) => s + ("projects" in step ? step.projects.length : 0),
            0
          ),
        0
      ),
    []
  );

  const filtered = useMemo(() => {
    return roadmaps.filter((roadmap) => {
      const matchesSearch =
        roadmap.title.toLowerCase().includes(search.toLowerCase()) ||
        roadmap.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        category === "all" || roadmap.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[140px]" />

        <Container className="relative py-24 text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-indigo-300 uppercase">
            <Map className="size-3.5" />
            Career Roadmaps
          </span>

          <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
            Structured paths to{" "}
            <span className="text-gradient">become job-ready</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
            Follow curated, step-by-step learning paths built from real
            industry skills — each with hands-on projects, not just a list of
            topics.
          </p>
        </Container>
      </section>

      {/* STATS */}
      <section className="border-b border-white/8">
        <Container className="grid grid-cols-2 gap-5 py-12 md:grid-cols-4">
          <StatCard
            icon={<Map className="size-5" />}
            title="Roadmaps"
            value={`${roadmaps.length}`}
          />
          <StatCard
            icon={<Layers3 className="size-5" />}
            title="Topics Covered"
            value={`${totalTopics}`}
          />
          <StatCard
            icon={<Signal className="size-5" />}
            title="Learning Modules"
            value={`${totalModules}`}
          />
          <StatCard
            icon={<Rocket className="size-5" />}
            title="Hands-on Projects"
            value={`${totalProjects}`}
          />
        </Container>
      </section>

      {/* FILTERS */}
      <Container className="py-10">
        <div className="grid gap-4 md:grid-cols-[1fr_260px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search roadmaps..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="card-surface w-full py-3 pl-11 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-indigo-500/40"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="card-surface px-4 py-3 text-sm outline-none focus:border-indigo-500/40"
          >
            {categories.map((c) => (
              <option key={c} value={c} className="bg-background">
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>
        </div>
      </Container>

      {/* ROADMAP GRID */}
      <Container className="pb-24">
        {filtered.length === 0 ? (
          <div className="card-surface py-20 text-center">
            <h2 className="text-xl font-semibold">No roadmaps found</h2>
            <p className="mt-2 text-muted-foreground">
              Try a different search term or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((roadmap, i) => {
              const Icon = getCategoryIcon(roadmap.category);
              return (
                <Link
                  key={roadmap.slug}
                  href={`/roadmaps/${roadmap.slug}`}
                  className="card-surface card-surface-hover group relative flex flex-col overflow-hidden p-7"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                      accents[i % accents.length]
                    }`}
                  />

                  <div className="flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-indigo-300">
                      <Icon className="size-6" />
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${getDifficultyStyle(
                        roadmap.difficulty
                      )}`}
                    >
                      {roadmap.difficulty}
                    </span>
                  </div>

                  <h2 className="mt-6 text-2xl font-bold tracking-tight transition group-hover:text-indigo-300">
                    {roadmap.title}
                  </h2>

                  <p className="mt-3 flex-1 text-sm text-muted-foreground line-clamp-3">
                    {roadmap.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="size-3.5" />
                      {roadmap.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Layers3 className="size-3.5" />
                      {roadmap.topics.length} Topics
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-indigo-300">
                    Explore Roadmap
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Container>
    </main>
  );
}

function StatCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="card-surface p-6">
      <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-indigo-300">
        {icon}
      </div>
      <p className="text-sm text-muted-foreground">{title}</p>
      <h3 className="mt-1 text-3xl font-bold tracking-tight">{value}</h3>
    </div>
  );
}
