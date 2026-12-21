"use client";

import Link from "next/link";
import {
  ChevronDown,
  CheckCircle2,
  Circle,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import type { Problem } from "@/data/problems";
import { problemBlogSlugs } from "@/data/problem-blogs";

const difficultyStyle: Record<string, string> = {
  Easy: "bg-green-500/20 text-green-400",
  Medium: "bg-yellow-500/20 text-yellow-400",
  Hard: "bg-red-500/20 text-red-400",
};

export default function TopicAccordion({
  topic,
  rows,
  total,
  solvedCount,
  solved,
  bookmarked,
  expanded,
  onToggleExpand,
  onToggleSolved,
  onToggleBookmark,
}: {
  topic: string;
  rows: Problem[];
  total: number;
  solvedCount: number;
  solved: string[];
  bookmarked: string[];
  expanded: boolean;
  onToggleExpand: () => void;
  onToggleSolved: (slug: string, difficulty: string) => void;
  onToggleBookmark: (slug: string) => void;
}) {
  const percent =
    total === 0 ? 0 : Math.round((solvedCount / total) * 100);

  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02]">
      {/* HEADER */}
      <button
        onClick={onToggleExpand}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 hover:bg-white/5 transition text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <ChevronDown
            size={18}
            className={`shrink-0 text-gray-500 transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
          <h3 className="font-semibold truncate">{topic}</h3>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:block w-40 h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="text-sm text-gray-400 w-14 text-right">
            {solvedCount}/{total}
          </span>
        </div>
      </button>

      {/* ROWS */}
      {expanded && (
        <div className="border-t border-white/10">
          {rows.length === 0 ? (
            <p className="px-6 py-6 text-sm text-gray-500">
              No problems match the current filters.
            </p>
          ) : (
            rows.map((problem) => {
              const isSolved = solved.includes(problem.slug);
              const isBookmarked = bookmarked.includes(problem.slug);

              return (
                <div
                  key={problem.slug}
                  className="flex items-center gap-4 px-6 py-3 border-t border-white/5 first:border-t-0 hover:bg-white/[0.03] transition"
                >
                  {/* SOLVED CHECKBOX */}
                  <button
                    onClick={() =>
                      onToggleSolved(problem.slug, problem.difficulty)
                    }
                    className="shrink-0"
                    aria-label="Toggle solved"
                  >
                    {isSolved ? (
                      <CheckCircle2
                        size={20}
                        className="text-green-400"
                      />
                    ) : (
                      <Circle
                        size={20}
                        className="text-gray-600 hover:text-gray-400 transition"
                      />
                    )}
                  </button>

                  {/* TITLE + TAGS */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/coding/${problem.slug}`}
                      className={`font-medium hover:text-blue-400 transition ${
                        isSolved ? "text-gray-400" : ""
                      }`}
                    >
                      {problem.title}
                    </Link>

                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {problem.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* DIFFICULTY */}
                  <span
                    className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium ${
                      difficultyStyle[problem.difficulty]
                    }`}
                  >
                    {problem.difficulty}
                  </span>

                  {/* EXTERNAL LINKS */}
                  <div className="shrink-0 hidden md:flex items-center gap-2">
                    <a
                      href={problem.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition"
                    >
                      LC
                      <ExternalLink size={12} />
                    </a>

                    {problem.gfg && (
                      <a
                        href={problem.gfg}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition"
                      >
                        GFG
                        <ExternalLink size={12} />
                      </a>
                    )}

                    {problemBlogSlugs[problem.slug] && (
                      <Link
                        href={`/blogs/${problemBlogSlugs[problem.slug]}`}
                        className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/15 transition"
                      >
                        <BookOpen size={12} />
                        Blog
                      </Link>
                    )}
                  </div>

                  {/* BOOKMARK */}
                  <button
                    onClick={() => onToggleBookmark(problem.slug)}
                    className="shrink-0"
                    aria-label="Toggle bookmark"
                  >
                    {isBookmarked ? (
                      <BookmarkCheck
                        size={18}
                        className="text-yellow-400"
                      />
                    ) : (
                      <Bookmark
                        size={18}
                        className="text-gray-600 hover:text-gray-400 transition"
                      />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
