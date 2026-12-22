"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ErrorState from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import Pagination from "@/components/ui/pagination";

const PAGE_SIZE = 9;

type Experience = {
  id: string;
  title: string;
  company: string;
  role: string;
  outcome: string;
  difficulty: string;
  content: string;
  slug: string;
  tags: string;
  views: number;
  likes: number;
  createdAt: string;
  sourceUrl?: string;
  postedLabel?: string;
  author?: {
    id?: string;
    name?: string;
    image?: string;
  };
};

const outcomes: string[] = [
  "all",
  "Selected",
  "Rejected",
  "In Process",
  "No Response",
  "Not Shared",
];

function outcomeBadgeClass(outcome: string) {
  switch (outcome) {
    case "Selected":
      return "bg-green-500/20 text-green-400";
    case "Rejected":
      return "bg-red-500/20 text-red-400";
    default:
      return "bg-amber-500/20 text-amber-400";
  }
}

function difficultyBadgeClass(difficulty: string) {
  switch (difficulty) {
    case "Easy":
      return "bg-green-500/20 text-green-400";
    case "Hard":
      return "bg-red-500/20 text-red-400";
    default:
      return "bg-amber-500/20 text-amber-400";
  }
}

function getExcerpt(html: string, length = 150) {
  const plainText = html
    .replace(/<h[1-6][^>]*>.*?<\/h[1-6]>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plainText.length <= length) return plainText;

  return `${plainText.slice(0, length).trim()}...`;
}

export default function ExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [outcome, setOutcome] = useState("all");

  const [reloadKey, setReloadKey] = useState(0);

  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- kicking off the initial load / a manual retry
    setLoading(true);
    setError("");

    fetch("/api/experiences?limit=500", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;

        setExperiences(
          Array.isArray(data.experiences) ? data.experiences : []
        );
      })
      .catch((err) => {
        if (cancelled) return;

        console.error(err);
        setError("Failed to load experiences");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const filteredExperiences = useMemo(() => {
    return experiences.filter((experience) => {
      const query = search.toLowerCase();

      const matchesSearch =
        experience.title.toLowerCase().includes(query) ||
        experience.company.toLowerCase().includes(query) ||
        experience.role.toLowerCase().includes(query);

      const matchesOutcome =
        outcome === "all" || experience.outcome === outcome;

      return matchesSearch && matchesOutcome;
    });
  }, [experiences, search, outcome]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredExperiences.length / PAGE_SIZE)
  );

  const paginatedExperiences = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredExperiences.slice(start, start + PAGE_SIZE);
  }, [filteredExperiences, page]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalCompanies = useMemo(() => {
    return new Set(experiences.map((experience) => experience.company)).size;
  }, [experiences]);

  const totalContributors = useMemo(() => {
    return new Set(
      experiences
        .map((experience) => experience.author?.id ?? experience.author?.name)
        .filter(Boolean)
    ).size;
  }, [experiences]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <Skeleton className="h-10 w-72 mb-4" />

          <Skeleton className="h-5 w-96 mb-12" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-96 rounded-3xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => setReloadKey((key) => key + 1)}
      />
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}

      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <span className="text-blue-400 font-medium">
              K in Tech Experiences
            </span>

            <h1 className="text-5xl md:text-7xl font-black mt-4 leading-tight">
              Real Interviews.
              Real Insights.
            </h1>

            <p className="text-gray-400 text-lg mt-6">
              Interview experiences shared by the
              community — rounds, questions,
              outcomes and lessons learned.
            </p>

            <div className="flex gap-4 mt-8">
              <Link
                href="/experiences/new"
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold"
              >
                Share Your Experience
              </Link>

              <div className="px-6 py-3 rounded-xl border border-white/10 bg-white/5">
                {experiences.length}{" "}
                {experiences.length === 1 ? "Experience" : "Experiences"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">Total Experiences</p>
            <p className="text-3xl font-black mt-2">{experiences.length}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">Companies</p>
            <p className="text-3xl font-black mt-2">{totalCompanies}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">Contributors</p>
            <p className="text-3xl font-black mt-2">{totalContributors}</p>
          </div>
        </div>
      </section>

      {/* FILTERS */}

      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Search by title, company or role..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-blue-500"
          />

          <div className="flex flex-wrap gap-3">
            {outcomes.map((o) => (
              <button
                key={o}
                onClick={() => {
                  setOutcome(o);
                  setPage(1);
                }}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  outcome === o
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EMPTY */}

      {filteredExperiences.length === 0 && (
        <section className="max-w-4xl mx-auto px-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 text-center py-20">
            <h2 className="text-3xl font-bold">No Experiences Found</h2>

            <p className="text-gray-400 mt-4">
              Try another search term or filter, or
              be the first to share yours.
            </p>
          </div>
        </section>
      )}

      {/* EXPERIENCES */}

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {paginatedExperiences.map((experience) => {
            const tagList = experience.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean);

            return (
              <article
                key={experience.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-blue-500/40 transition"
              >
                <Link href={`/experiences/${experience.slug}`}>
                  <div className="h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center px-6 text-center">
                    <span className="text-xl font-bold text-white/80 line-clamp-2">
                      {experience.company}
                    </span>
                  </div>
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs mb-4 gap-2">
                    <span
                      className={`px-3 py-1 rounded-full ${outcomeBadgeClass(
                        experience.outcome
                      )}`}
                    >
                      {experience.outcome}
                    </span>

                    {experience.difficulty && (
                      <span
                        className={`px-3 py-1 rounded-full ${difficultyBadgeClass(
                          experience.difficulty
                        )}`}
                      >
                        {experience.difficulty}
                      </span>
                    )}
                  </div>

                  <Link href={`/experiences/${experience.slug}`}>
                    <h2 className="text-2xl font-bold line-clamp-2 group-hover:text-blue-400 transition">
                      {experience.title}
                    </h2>
                  </Link>

                  <p className="text-gray-400 mt-2 text-sm">
                    {experience.company} &middot; {experience.role}
                  </p>

                  <p className="text-gray-400 mt-4 line-clamp-3">
                    {getExcerpt(experience.content)}
                  </p>

                  {tagList.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {tagList.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      {experience.author?.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={experience.author.image}
                          alt={experience.author.name || "Author"}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                      ) : null}
                      {experience.author?.name || "Anonymous"}
                    </span>

                    <span>
                      {experience.sourceUrl
                        ? experience.postedLabel
                        : new Date(experience.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <Link
                    href={`/experiences/${experience.slug}`}
                    className="mt-6 inline-flex text-blue-400 font-medium"
                  >
                    Read Experience →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </section>
    </main>
  );
}
