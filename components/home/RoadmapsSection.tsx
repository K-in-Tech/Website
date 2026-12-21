import Link from "next/link";
import { ArrowRight, Clock, Signal } from "lucide-react";
import { roadmaps } from "@/data/roadmaps";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

const accents = [
  "from-blue-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-purple-500 to-fuchsia-400",
  "from-pink-500 to-rose-400",
];

export default function RoadmapsSection() {
  const featured = roadmaps.slice(0, 4);

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Guided paths"
          title="Learning Roadmaps"
          description="Step-by-step paths to become a job-ready developer."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {featured.map((roadmap, i) => (
            <Link
              key={roadmap.slug}
              href={`/roadmaps/${roadmap.slug}`}
              className="card-surface card-surface-hover group relative overflow-hidden p-6"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accents[i % accents.length]}`}
              />

              <h3 className="text-lg font-semibold transition group-hover:text-indigo-300">
                {roadmap.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {roadmap.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Signal className="size-3.5" />
                  {roadmap.difficulty}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {roadmap.duration}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/roadmaps"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
          >
            See All Roadmaps
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
