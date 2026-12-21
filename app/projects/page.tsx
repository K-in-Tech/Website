"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ErrorState from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import Pagination from "@/components/ui/pagination";
import { FolderGit2 } from "lucide-react";

const PAGE_SIZE = 9;

const PROJECT_GRADIENTS = [
  "from-indigo-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-purple-500 to-fuchsia-400",
  "from-pink-500 to-rose-400",
  "from-amber-500 to-orange-400",
  "from-blue-500 to-indigo-400",
  "from-teal-500 to-lime-400",
  "from-rose-500 to-orange-400",
];

function getProjectGradient(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return PROJECT_GRADIENTS[hash % PROJECT_GRADIENTS.length];
}

// GitHub generates a real, repo-specific social-preview banner for every public repo at this
// URL, so a project linked to GitHub gets its actual repo's image instead of a generic graphic.
function getGithubPreviewImage(githubUrl?: string) {
  if (!githubUrl) return null;
  const match = githubUrl.match(/github\.com\/([^/]+)\/([^/]+)/i);
  if (!match) return null;
  const [, owner, repo] = match;
  return `https://opengraph.githubassets.com/1/${owner}/${repo.replace(/\.git$/, "")}`;
}

type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  createdAt: string;

  author?: {
    name?: string;
  };
};

function ProjectImage({ project }: { project: Project }) {
  const [errored, setErrored] = useState(false);
  const src = project.imageUrl || getGithubPreviewImage(project.githubUrl);

  if (!src || errored) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${getProjectGradient(
          project.id
        )} transition duration-700 group-hover:scale-105`}
      >
        <FolderGit2 className="h-16 w-16 text-black/30" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={project.title}
      onError={() => setErrored(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
    />
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [techFilter, setTechFilter] =
    useState("all");

  const [page, setPage] = useState(1);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch(
          "/api/projects",
          {
            cache: "no-store",
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data?.error ||
              "Failed to fetch projects"
          );
        }

        setProjects(
          data.projects || []
        );
      } catch (err) {
        console.error(err);

        setError(
          "Failed to load projects"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  const technologies =
    useMemo(() => {
      const techs = new Set<
        string
      >();

      projects.forEach(
        (project) => {
          project.techStack
            ?.split(",")
            .forEach((tech) =>
              techs.add(
                tech.trim()
              )
            );
        }
      );

      return [
        "all",
        ...Array.from(techs),
      ];
    }, [projects]);

  const filteredProjects =
    useMemo(() => {
      return projects.filter(
        (project) => {
          const matchesSearch =
            project.title
              .toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            project.description
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchesTech =
            techFilter === "all" ||
            project.techStack
              .toLowerCase()
              .includes(
                techFilter.toLowerCase()
              );

          return (
            matchesSearch &&
            matchesTech
          );
        }
      );
    }, [
      projects,
      search,
      techFilter,
    ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PAGE_SIZE)
  );

  const paginatedProjects = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProjects.slice(start, start + PAGE_SIZE);
  }, [filteredProjects, page]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white">

        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10" />
          <div className="relative max-w-7xl mx-auto px-6 py-20">
            <div className="max-w-4xl space-y-6">
              <Skeleton className="h-8 w-56 rounded-full" />
              <Skeleton className="h-16 w-full max-w-2xl" />
              <Skeleton className="h-6 w-full max-w-xl" />
              <div className="flex gap-4 pt-4">
                <Skeleton className="h-14 w-40 rounded-2xl" />
                <Skeleton className="h-14 w-40 rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-3xl" />
            ))}
          </div>
        </section>

        {/* FILTERS */}
        <section className="max-w-7xl mx-auto px-6 mb-12">
          <div className="grid md:grid-cols-[1fr_250px] gap-4">
            <Skeleton className="h-12 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
          </div>
        </section>

        {/* GRID */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-3xl" />
            ))}
          </div>
        </section>

      </main>
    );
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">

        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10" />

        <div className="relative max-w-7xl mx-auto px-6 py-20">

          <div className="max-w-4xl">

            <div className="inline-flex px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 text-sm">
              🚀 Community Showcase
            </div>

            <h1 className="text-5xl md:text-7xl font-black mt-6 leading-tight">
              Discover Amazing
              <span className="block text-green-400">
                Developer Projects
              </span>
            </h1>

            <p className="text-xl text-gray-400 mt-6 max-w-3xl">
              Explore projects built
              by developers from the
              K in Tech community.
              Share your creations,
              get feedback, and
              inspire others.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                href="/projects/new"
                className="px-8 py-4 rounded-2xl bg-green-500 text-black font-bold hover:bg-green-400 transition"
              >
                Publish Project
              </Link>

              <button className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5">
                Browse Projects
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-3 gap-6">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400">
              Total Projects
            </p>

            <h2 className="text-4xl font-black mt-2">
              {projects.length}
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400">
              Technologies
            </p>

            <h2 className="text-4xl font-black mt-2">
              {
                technologies.length -
                1
              }
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400">
              Community Builders
            </p>

            <h2 className="text-4xl font-black mt-2">
              {
                new Set(
                  projects.map(
                    (p) =>
                      p.author
                        ?.name
                  )
                ).size
              }
            </h2>
          </div>

        </div>

      </section>

      {/* FILTERS */}
      <section className="max-w-7xl mx-auto px-6 mb-12">

        <div className="grid md:grid-cols-[1fr_250px] gap-4">

          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => {
              setSearch(
                e.target.value
              );
              setPage(1);
            }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
          />

          <select
            value={techFilter}
            onChange={(e) => {
              setTechFilter(
                e.target.value
              );
              setPage(1);
            }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10"
          >
            {technologies.map(
              (tech) => (
                <option
                  key={tech}
                  value={tech}
                >
                  {tech}
                </option>
              )
            )}
          </select>

        </div>

      </section>

      {/* EMPTY */}
      {filteredProjects.length ===
        0 && (
        <section className="max-w-7xl mx-auto px-6">

          <div className="text-center py-24 rounded-3xl border border-white/10 bg-white/5">

            <h2 className="text-3xl font-bold">
              No Projects Found
            </h2>

            <p className="text-gray-400 mt-3">
              Try adjusting your
              filters or publish a
              new project.
            </p>

          </div>

        </section>
      )}

      {/* PROJECTS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {paginatedProjects.map(
            (project) => (
              <article
                key={project.id}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-green-500/40 hover:bg-white/[0.07] transition-all duration-300"
              >

                <div className="relative overflow-hidden h-60">

                  <ProjectImage project={project} />

                </div>

                <div className="p-6">

                  <div className="flex justify-between items-center mb-4">

                    <span className="text-xs text-green-400">
                      {new Date(
                        project.createdAt
                      ).toLocaleDateString()}
                    </span>

                    <span className="text-xs text-gray-500">
                      By{" "}
                      {project.author
                        ?.name ||
                        "Anonymous"}
                    </span>

                  </div>

                  <h2 className="text-2xl font-bold mb-3">
                    {project.title}
                  </h2>

                  <p className="text-gray-400 line-clamp-3">
                    {
                      project.description
                    }
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">

                    {project.techStack
                      .split(",")
                      .slice(0, 4)
                      .map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs"
                        >
                          {tech.trim()}
                        </span>
                      ))}

                  </div>

                  <div className="flex gap-3 mt-6">

                    {project.liveUrl && (
                      <a
                        href={
                          project.liveUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-3 rounded-xl bg-green-500 text-black font-semibold"
                      >
                        Live Demo
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={
                          project.githubUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-3 rounded-xl border border-white/10 hover:bg-white/5"
                      >
                        GitHub
                      </a>
                    )}

                  </div>

                </div>

              </article>
            )
          )}

        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          activeClassName="bg-green-500 text-black"
        />

      </section>

    </main>
  );
}