import Link from "next/link";
import { FileSearch, FileEdit, Map, Sparkles } from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

const tools = [
  {
    icon: FileSearch,
    title: "AI Resume Analyzer",
    description:
      "Upload your resume and get instant feedback to improve job chances.",
    href: "/tools/resume-analyzer",
  },
  {
    icon: FileEdit,
    title: "AI Resume Builder",
    description:
      "Generate a polished, ATS-friendly resume in minutes with AI help.",
    href: "/tools/resume-builder",
  },
  {
    icon: Map,
    title: "AI Roadmap Generator",
    description:
      "Generate a personalized learning path based on your skill level.",
    href: "/tools/roadmap-generator",
  },
];

export default function AIToolsSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Powered by AI"
          title="AI Tools for Developers"
          description="Supercharge your learning with AI-powered tools built for coding and careers."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className="card-surface card-surface-hover group p-6"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 ring-1 ring-white/10">
                <tool.icon className="size-5 text-indigo-300" />
              </div>
              <h3 className="mt-4 text-base font-semibold transition group-hover:text-indigo-300">
                {tool.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {tool.description}
              </p>
            </Link>
          ))}

          <div className="card-surface flex flex-col justify-between border-dashed p-6 opacity-70">
            <div>
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                <Sparkles className="size-5 text-zinc-400" />
              </div>
              <h3 className="mt-4 text-base font-semibold">
                More AI tools
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                AI code explainer and interview coach are in the works.
              </p>
            </div>
            <span className="mt-4 inline-flex w-fit rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-400">
              Coming soon
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
