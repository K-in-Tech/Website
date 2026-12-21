"use client";

import Link from "next/link";
import { Map, ArrowRight } from "lucide-react";

type Roadmap = {
  slug: string;
  title: string;
  description?: string;
  category?: string;
  difficulty?: string;
  duration?: string;
  enrolledAt?: string;
};

export default function RecentRoadmaps({
  roadmaps,
}: {
  roadmaps: Roadmap[];
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Your Roadmaps</h2>

          <p className="text-gray-400 text-sm mt-1">
            Roadmaps you&apos;re following
          </p>
        </div>

        <Link
          href="/roadmaps"
          className="px-4 py-2 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition"
        >
          Explore Roadmaps
        </Link>
      </div>

      {/* Empty */}
      {roadmaps.length === 0 ? (
        <div className="border border-dashed border-white/10 rounded-2xl py-16 text-center">
          <h3 className="text-xl font-semibold">No Roadmaps Yet</h3>

          <p className="text-gray-400 mt-2">
            Enroll in a roadmap to start tracking your learning path.
          </p>

          <Link
            href="/roadmaps"
            className="inline-flex mt-5 px-5 py-3 rounded-xl bg-indigo-500 text-white font-semibold"
          >
            Browse Roadmaps
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-5">
          {roadmaps.map((roadmap) => (
            <Link
              key={roadmap.slug}
              href={`/roadmaps/${roadmap.slug}`}
              className="block rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:bg-white/[0.04] transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
                    <Map size={18} />
                  </div>

                  <div>
                    <h3 className="font-bold line-clamp-1">
                      {roadmap.title}
                    </h3>

                    {roadmap.category && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {roadmap.category}
                      </p>
                    )}
                  </div>
                </div>

                <ArrowRight className="size-4 shrink-0 text-gray-500" />
              </div>

              {roadmap.description && (
                <p className="text-gray-400 mt-3 text-sm line-clamp-2">
                  {roadmap.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mt-4">
                {roadmap.difficulty && (
                  <span className="px-3 py-1 rounded-full text-xs bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                    {roadmap.difficulty}
                  </span>
                )}
                {roadmap.duration && (
                  <span className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-gray-400">
                    {roadmap.duration}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
