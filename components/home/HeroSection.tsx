import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection({
  codingProblems,
  projects,
}: {
  codingProblems: string;
  projects: string;
}) {
  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300 backdrop-blur-sm">
        <Sparkles className="size-3.5 text-indigo-400" />
        Built by students, for students
      </div>

      <h1 className="relative mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
        Learn Coding,
        <br />
        <span className="text-gradient">AI &amp; Full Stack</span>
      </h1>

      <p className="relative mt-6 max-w-xl text-lg text-muted-foreground">
        Build real-world projects, master DSA, and become a job-ready
        developer with K in Tech.
      </p>

      <div className="relative mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/blogs"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-zinc-200"
        >
          Start Learning
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <Link
          href="/projects"
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.02] px-6 py-3 font-medium transition hover:bg-white/10"
        >
          Explore Projects
        </Link>
      </div>

      <div className="relative mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-6">
        {[
          { value: "10K+", label: "YouTube Subs" },
          { value: codingProblems, label: "Problems Solved" },
          { value: projects, label: "Projects Shipped" },
        ].map((stat) => (
          <div key={stat.label} className="px-4">
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
