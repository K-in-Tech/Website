"use client";

import Link from "next/link";
import {
  MessageSquareQuote,
  Eye,
  Calendar,
  ArrowRight,
  Plus,
} from "lucide-react";

type Experience = {
  id: string;
  slug: string;
  title: string;
  company: string;
  outcome: string;
  difficulty: string;
  createdAt?: string;
  views?: number;
};

interface Props {
  experiences: Experience[];
}

export default function RecentExperiences({ experiences }: Props) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Recent Experiences</h2>

          <p className="text-sm text-gray-400 mt-1">
            Interview experiences you&apos;ve shared
          </p>
        </div>

        <Link
          href="/experiences/new"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-400 transition"
        >
          <Plus size={16} />
          Share Experience
        </Link>
      </div>

      {/* Empty State */}
      {experiences.length === 0 ? (
        <div className="text-center py-16">
          <MessageSquareQuote size={52} className="mx-auto text-gray-600" />

          <h3 className="text-xl font-semibold mt-4">No Experiences Yet</h3>

          <p className="text-gray-400 mt-2">
            Share your interview experience with the community.
          </p>

          <Link
            href="/experiences/new"
            className="inline-flex mt-5 px-5 py-3 rounded-xl bg-amber-500 text-black font-semibold hover:bg-amber-400 transition"
          >
            Share Your First Experience
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {experiences.map((experience) => (
              <div
                key={experience.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] hover:border-amber-500/20 transition-all p-5"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  {/* LEFT */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium">
                        {experience.company}
                      </span>

                      <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs font-medium">
                        {experience.outcome}
                      </span>

                      {experience.createdAt && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar size={12} />
                          {new Date(experience.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold group-hover:text-amber-400 transition">
                      {experience.title}
                    </h3>

                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        {experience.views ?? 0} views
                      </span>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/experiences/${experience.slug}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:border-amber-500/30 hover:bg-amber-500/10 transition"
                    >
                      <Eye size={15} />
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <Link
            href="/experiences"
            className="flex items-center justify-center gap-2 mt-6 py-4 rounded-2xl border border-white/10 hover:border-amber-500/30 hover:bg-white/[0.03] transition"
          >
            View All Experiences
            <ArrowRight size={16} />
          </Link>
        </>
      )}
    </section>
  );
}
