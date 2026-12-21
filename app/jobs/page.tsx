"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ErrorState from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import Pagination from "@/components/ui/pagination";
import { Briefcase, MapPin, Building2 } from "lucide-react";

const PAGE_SIZE = 9;

type JobAuthor = {
  id: string;
  name?: string | null;
  image?: string | null;
};

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: string;
  employmentType: string;
  description: string;
  applyUrl: string;
  isReferral: boolean;
  tags: string;
  slug: string;
  views: number;
  createdAt: string;
  author?: JobAuthor;
};

const WORK_TYPES = ["all", "Remote", "Onsite", "Hybrid"];
const EMPLOYMENT_TYPES = [
  "all",
  "Full-time",
  "Internship",
  "Contract",
  "Part-time",
];

const JOB_GRADIENTS = [
  "from-indigo-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-purple-500 to-fuchsia-400",
  "from-pink-500 to-rose-400",
  "from-amber-500 to-orange-400",
  "from-blue-500 to-indigo-400",
];

function getJobGradient(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return JOB_GRADIENTS[hash % JOB_GRADIENTS.length];
}

function timeAgo(dateStr: string) {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;

  const years = Math.floor(months / 12);
  return `${years}y ago`;
}

function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}…`;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [workType, setWorkType] = useState("all");
  const [employmentType, setEmploymentType] = useState("all");

  const [page, setPage] = useState(1);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await fetch("/api/jobs?limit=500", {
          cache: "no-store",
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data?.error || "Failed to fetch jobs");
        }

        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const query = search.toLowerCase();

      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query);

      const matchesWorkType =
        workType === "all" || job.workType === workType;

      const matchesEmploymentType =
        employmentType === "all" ||
        job.employmentType === employmentType;

      return matchesSearch && matchesWorkType && matchesEmploymentType;
    });
  }, [jobs, search, workType, employmentType]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredJobs.length / PAGE_SIZE)
  );

  const paginatedJobs = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredJobs.slice(start, start + PAGE_SIZE);
  }, [filteredJobs, page]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const companiesHiring = useMemo(
    () => new Set(jobs.map((job) => job.company.toLowerCase())).size,
    [jobs]
  );

  const referralsAvailable = useMemo(
    () => jobs.filter((job) => job.isReferral).length,
    [jobs]
  );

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
          <div className="grid md:grid-cols-[1fr_200px_200px] gap-4">
            <Skeleton className="h-12 rounded-xl" />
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
      <ErrorState message={error} onRetry={() => window.location.reload()} />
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
              💼 Jobs & Referrals
            </div>

            <h1 className="text-5xl md:text-7xl font-black mt-6 leading-tight">
              Find Your Next
              <span className="block text-green-400">
                Opportunity
              </span>
            </h1>

            <p className="text-xl text-gray-400 mt-6 max-w-3xl">
              Browse open roles and referral
              opportunities shared by the
              K in Tech community, or post
              one for others.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                href="/jobs/new"
                className="px-8 py-4 rounded-2xl bg-green-500 text-black font-bold hover:bg-green-400 transition"
              >
                Post a Job
              </Link>

              <div className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5">
                {jobs.length} Open{" "}
                {jobs.length === 1 ? "Role" : "Roles"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400">Open Roles</p>
            <h2 className="text-4xl font-black mt-2">{jobs.length}</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400">Companies Hiring</p>
            <h2 className="text-4xl font-black mt-2">{companiesHiring}</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400">Referrals Available</p>
            <h2 className="text-4xl font-black mt-2">
              {referralsAvailable}
            </h2>
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="grid md:grid-cols-[1fr_200px_200px] gap-4">
          <input
            type="text"
            placeholder="Search jobs, companies, locations..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-green-500"
          />

          <select
            value={workType}
            onChange={(e) => {
              setWorkType(e.target.value);
              setPage(1);
            }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10"
          >
            {WORK_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "All Work Types" : type}
              </option>
            ))}
          </select>

          <select
            value={employmentType}
            onChange={(e) => {
              setEmploymentType(e.target.value);
              setPage(1);
            }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10"
          >
            {EMPLOYMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "All Employment Types" : type}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* EMPTY */}
      {filteredJobs.length === 0 && (
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center py-24 rounded-3xl border border-white/10 bg-white/5">
            <h2 className="text-3xl font-bold">No Jobs Found</h2>
            <p className="text-gray-400 mt-3">
              Try adjusting your filters or post a new job.
            </p>
          </div>
        </section>
      )}

      {/* JOBS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {paginatedJobs.map((job) => {
            const tagList = job.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean);

            return (
              <article
                key={job.id}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-green-500/40 hover:bg-white/[0.07] transition-all duration-300 flex flex-col"
              >
                <div
                  className={`relative h-28 overflow-hidden bg-gradient-to-br ${getJobGradient(
                    job.id
                  )} flex items-center justify-center`}
                >
                  <Briefcase className="h-10 w-10 text-black/30" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="flex items-center gap-1 text-gray-400">
                      <Building2 className="h-3.5 w-3.5" />
                      {job.company}
                    </span>

                    <span className="text-gray-500">
                      {timeAgo(job.createdAt)}
                    </span>
                  </div>

                  <Link href={`/jobs/${job.slug}`}>
                    <h2 className="text-2xl font-bold line-clamp-2 group-hover:text-green-400 transition">
                      {job.title}
                    </h2>
                  </Link>

                  <span className="flex items-center gap-1 text-gray-500 text-sm mt-2">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs">
                      {job.workType}
                    </span>

                    <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs">
                      {job.employmentType}
                    </span>

                    {job.isReferral && (
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs">
                        Referral
                      </span>
                    )}
                  </div>

                  <p className="text-gray-400 mt-4 flex-1">
                    {truncate(job.description, 150)}
                  </p>

                  {tagList.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {tagList.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
                    <span>
                      By {job.author?.name || "Anonymous"}
                    </span>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Link
                      href={`/jobs/${job.slug}`}
                      className="flex-1 text-center py-3 rounded-xl border border-white/10 hover:bg-white/5 transition"
                    >
                      Details
                    </Link>

                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition"
                    >
                      Apply
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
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
