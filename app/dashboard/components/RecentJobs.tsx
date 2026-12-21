"use client";

import Link from "next/link";
import {
  Briefcase,
  Eye,
  Calendar,
  ArrowRight,
  Plus,
  ExternalLink,
} from "lucide-react";

type Job = {
  id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  workType: string;
  employmentType: string;
  applyUrl: string;
  createdAt?: string;
  views?: number;
};

interface Props {
  jobs: Job[];
}

export default function RecentJobs({ jobs }: Props) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Recent Jobs</h2>

          <p className="text-sm text-gray-400 mt-1">
            Roles and referrals you&apos;ve posted
          </p>
        </div>

        <Link
          href="/jobs/new"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-black font-medium hover:bg-cyan-400 transition"
        >
          <Plus size={16} />
          Post a Job
        </Link>
      </div>

      {/* Empty State */}
      {jobs.length === 0 ? (
        <div className="text-center py-16">
          <Briefcase size={52} className="mx-auto text-gray-600" />

          <h3 className="text-xl font-semibold mt-4">No Jobs Posted Yet</h3>

          <p className="text-gray-400 mt-2">
            Share an open role or referral with the community.
          </p>

          <Link
            href="/jobs/new"
            className="inline-flex mt-5 px-5 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Post Your First Job
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] hover:border-cyan-500/20 transition-all p-5"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  {/* LEFT */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium">
                        {job.company}
                      </span>

                      <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs font-medium">
                        {job.workType} · {job.employmentType}
                      </span>

                      {job.createdAt && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar size={12} />
                          {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold group-hover:text-cyan-400 transition">
                      {job.title}
                    </h3>

                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                      <span>{job.location}</span>
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        {job.views ?? 0} views
                      </span>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/jobs/${job.slug}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition"
                    >
                      <Eye size={15} />
                      View
                    </Link>

                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-black font-medium hover:bg-cyan-400 transition"
                    >
                      <ExternalLink size={15} />
                      Apply Link
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <Link
            href="/jobs"
            className="flex items-center justify-center gap-2 mt-6 py-4 rounded-2xl border border-white/10 hover:border-cyan-500/30 hover:bg-white/[0.03] transition"
          >
            View All Jobs
            <ArrowRight size={16} />
          </Link>
        </>
      )}
    </section>
  );
}
