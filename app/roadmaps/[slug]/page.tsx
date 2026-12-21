import { notFound } from "next/navigation";
import Link from "next/link";
import { roadmaps } from "@/data/roadmaps";
import { roadmapSteps } from "@/data/roadmap-steps";
import { projectLinks } from "@/data/project-links";
import Container from "@/components/layout/container";
import EnrollButton from "./components/EnrollButton";
import {
  Clock3,
  Layers3,
  Trophy,
  Rocket,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  FolderGit2,
  Star,
} from "lucide-react";

const accents = [
  "from-indigo-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-purple-500 to-fuchsia-400",
  "from-pink-500 to-rose-400",
  "from-amber-500 to-orange-400",
];

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const roadmap = roadmaps.find((item) => item.slug === slug);

  if (!roadmap) return notFound();

  const steps = roadmapSteps[slug as keyof typeof roadmapSteps] || [];

  const allProjects = steps.flatMap((step) =>
    "projects" in step ? step.projects : []
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[140px]" />

        <Container className="relative py-20">
          <Link
            href="/roadmaps"
            className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Roadmaps
          </Link>

          <span className="mt-8 flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-indigo-300 uppercase">
            {roadmap.category}
          </span>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
            {roadmap.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {roadmap.description}
          </p>

          <div className="mt-8">
            <EnrollButton slug={roadmap.slug} />
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-4">
            <StatCard
              icon={<Clock3 className="size-5" />}
              label="Duration"
              value={roadmap.duration}
            />
            <StatCard
              icon={<Layers3 className="size-5" />}
              label="Topics"
              value={`${roadmap.topics.length}`}
            />
            <StatCard
              icon={<Trophy className="size-5" />}
              label="Difficulty"
              value={roadmap.difficulty}
            />
            <StatCard
              icon={<Rocket className="size-5" />}
              label="Projects"
              value={`${allProjects.length}`}
            />
          </div>
        </Container>
      </section>

      {/* WHAT YOU'LL LEARN */}
      <Container className="py-20">
        <div className="card-surface p-8 sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            What You&apos;ll Learn
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {roadmap.topics.map((topic) => (
              <div
                key={topic.title}
                className="rounded-2xl border border-white/8 bg-black/20 p-6"
              >
                <h3 className="font-semibold text-lg">{topic.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* LEARNING PATH */}
      {steps.length > 0 && (
        <Container className="py-16">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Learning Path
            </h2>
            <p className="mt-4 text-muted-foreground">
              Follow the roadmap module by module.
            </p>
          </div>

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-white/10" />

            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={step.title} className="relative pl-16">
                  <div
                    className={`absolute left-0 top-0 flex size-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-black ${
                      accents[index % accents.length]
                    }`}
                  >
                    {index + 1}
                  </div>

                  <div className="card-surface card-surface-hover p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl font-bold tracking-tight">
                        {step.title}
                      </h3>
                      <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                        Module {index + 1} of {steps.length}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {"subtopics" in step && step.subtopics.length > 0 && (
                      <div className="mt-5 border-t border-white/8 pt-5">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          What you&apos;ll learn
                        </p>
                        <ul className="space-y-3">
                          {step.subtopics.map((subtopic) => (
                            <li
                              key={subtopic.title}
                              className="flex items-start gap-2.5"
                            >
                              <Circle className="mt-1 size-3 shrink-0 text-indigo-400" />
                              <div>
                                <p className="text-sm font-medium text-white">
                                  {subtopic.title}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {subtopic.description}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {"projects" in step && step.projects.length > 0 && (
                      <div className="mt-5 border-t border-white/8 pt-5">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          Build along the way
                        </p>
                        <ul className="space-y-2">
                          {step.projects.map((project) => {
                            const link = projectLinks[project];

                            if (!link) {
                              return (
                                <li
                                  key={project}
                                  className="flex items-start gap-2 text-sm text-gray-300"
                                >
                                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                                  {project}
                                </li>
                              );
                            }

                            return (
                              <li key={project}>
                                <a
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/proj flex items-start justify-between gap-3 rounded-xl border border-white/5 px-2.5 py-2 text-sm text-gray-300 transition hover:border-indigo-500/30 hover:bg-white/5 hover:text-white"
                                >
                                  <span className="flex items-start gap-2">
                                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                                    {project}
                                  </span>
                                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground transition group-hover/proj:text-indigo-300">
                                    {link.stars > 0 && (
                                      <span className="flex items-center gap-0.5">
                                        <Star className="size-3" />
                                        {link.stars >= 1000
                                          ? `${(link.stars / 1000).toFixed(1)}k`
                                          : link.stars}
                                      </span>
                                    )}
                                    <FolderGit2 className="size-3.5" />
                                  </span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      )}

      {/* CTA */}
      <Container className="pb-24">
        <div className="card-surface relative overflow-hidden p-10 text-center sm:p-14">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-indigo-300 uppercase">
              <Rocket className="size-3.5" />
              Start Your Journey
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to become a{" "}
              <span className="text-gradient">{roadmap.title}</span>?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Follow every module, build real projects, and master the
              required skills to become job-ready.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-7 py-3.5 font-medium text-white transition hover:bg-indigo-400"
              >
                Start Building
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/coding"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-7 py-3.5 font-medium transition hover:bg-white/5"
              >
                Practice DSA
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="card-surface card-surface-hover p-6">
      <div className="mb-4 flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-indigo-300">
        {icon}
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <h3 className="mt-1 text-2xl font-bold tracking-tight">{value}</h3>
    </div>
  );
}
