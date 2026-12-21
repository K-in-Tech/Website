import {
  Code2,
  Sparkles,
  Map,
  FolderGit2,
  BriefcaseBusiness,
  Users2,
} from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

const features = [
  {
    icon: Code2,
    title: "DSA Practice",
    description:
      "Solve coding problems with explanations, solutions, and complexity analysis.",
  },
  {
    icon: Sparkles,
    title: "AI Tools",
    description:
      "Generate roadmaps, resumes, and get AI-powered coding help.",
  },
  {
    icon: Map,
    title: "Roadmaps",
    description:
      "Step-by-step learning paths for frontend, backend, and AI.",
  },
  {
    icon: FolderGit2,
    title: "Projects",
    description:
      "Build real-world projects with source code and tutorials.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Placement Prep",
    description:
      "Interview questions, aptitude tests, and HR preparation.",
  },
  {
    icon: Users2,
    title: "Community",
    description:
      "Connect with developers, share knowledge, and grow together.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Platform"
          title="Everything You Need to Become a Developer"
          description="Learn, practice, build, and grow — all in one platform."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-surface card-surface-hover group p-6"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 ring-1 ring-white/10">
                <feature.icon className="size-5 text-indigo-300" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
