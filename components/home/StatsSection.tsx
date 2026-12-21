import Link from "next/link";
import {
  Users,
  BookOpen,
  Code2,
  FolderGit2,
  MessageSquareQuote,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import Container from "@/components/layout/container";

export default function StatsSection({
  subscribers,
  tutorials,
  codingProblems,
  projects,
  experiences,
  jobs,
  youtubeUrl,
}: {
  subscribers: string;
  tutorials: string;
  codingProblems: string;
  projects: string;
  experiences: string;
  jobs: string;
  youtubeUrl: string;
}) {
  const stats = [
    { icon: Users, value: subscribers, label: "YouTube Subs" },
    { icon: BookOpen, value: tutorials, label: "Tutorials" },
    { icon: Code2, value: codingProblems, label: "Coding Problems" },
    { icon: FolderGit2, value: projects, label: "Projects" },
    { icon: MessageSquareQuote, value: experiences, label: "Experiences" },
    { icon: Briefcase, value: jobs, label: "Job Posts" },
  ];

  return (
    <section className="py-20">
      <Container>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="card-surface card-surface-hover group p-6 text-center"
            >
              <stat.icon className="mx-auto size-5 text-indigo-400 transition-transform group-hover:scale-110" />
              <div className="mt-4 text-3xl font-bold">{stat.value}</div>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-red-500/10 px-6 py-3 font-semibold text-red-400 ring-1 ring-red-500/20 transition hover:bg-red-500/15"
          >
            <FaYoutube className="size-4" />
            Subscribe
          </a>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
          >
            Browse Tutorials
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
          >
            Browse Projects
          </Link>

          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
          >
            Interview Experiences
          </Link>

          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
          >
            Browse Jobs
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
