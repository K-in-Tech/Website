import Link from "next/link";
import { ArrowRight, ExternalLink, FolderGit2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { prisma } from "@/lib/prisma";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

async function getLatestProjects() {
  try {
    return await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      include: {
        author: {
          select: { id: true, name: true, image: true },
        },
      },
    });
  } catch (error) {
    console.error("Failed to load projects:", error);
    return [];
  }
}

export default async function ProjectsSection() {
  const projects = await getLatestProjects();

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Showcase"
          title="Featured Projects"
          description="Real-world applications built to showcase engineering skills, architecture, and problem solving."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.length === 0 ? (
            <div className="card-surface col-span-full flex flex-col items-center gap-3 py-16 text-center">
              <FolderGit2 className="size-6 text-muted-foreground" />
              <p className="text-muted-foreground">No projects published yet</p>
            </div>
          ) : (
            projects.map((project) => (
              <div
                key={project.id}
                className="card-surface card-surface-hover group flex flex-col p-6 hover:border-emerald-500/30"
              >
                <h3 className="text-lg font-semibold transition group-hover:text-emerald-300">
                  {project.title}
                </h3>

                <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 text-xs text-muted-foreground">
                  {new Date(project.createdAt).toLocaleDateString()}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20 transition hover:bg-emerald-500/15"
                    >
                      <ExternalLink className="size-3.5" />
                      Live Demo
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium transition hover:bg-white/10"
                    >
                      <FaGithub className="size-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:bg-emerald-400"
          >
            See All Projects
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
