"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Trophy, ChevronsDown, ChevronsUp } from "lucide-react";
import { problems } from "@/data/problems";
import TopicAccordion from "./components/TopicAccordion";

type Difficulty = "All" | "Easy" | "Medium" | "Hard";
type StatusFilter = "All" | "Solved" | "Unsolved";

type SolvedItem = {
  problemSlug: string;
};

type BookmarkItem = {
  problemSlug: string;
};

// Learning-path order, beginner-friendly topics first.
const TOPIC_ORDER = [
  "Arrays & Strings",
  "Hashing",
  "Two Pointers",
  "Sliding Window",
  "Binary Search",
  "Backtracking",
  "Linked List",
  "Stack & Queue",
  "Trees",
  "Heap / Priority Queue",
  "Graphs",
  "Greedy",
  "Dynamic Programming",
  "Bit Manipulation",
  "Matrix",
  "Intervals",
  "Design",
  "Math",
];

export default function CodingPage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  const [status, setStatus] = useState<StatusFilter>("All");

  const [solved, setSolved] = useState<string[]>([]);
  const [bookmarked, setBookmarked] = useState<string[]>([]);

  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(
    new Set()
  );

  // ==========================
  // FETCH SOLVED + BOOKMARKED
  // ==========================
  useEffect(() => {
    async function fetchStatus() {
      try {
        const [solvedRes, bookmarkRes] = await Promise.all([
          fetch("/api/solved"),
          fetch("/api/bookmarks"),
        ]);

        const solvedRaw = await solvedRes.json();
        const bookmarkRaw = await bookmarkRes.json();

        const solvedArray: SolvedItem[] = Array.isArray(solvedRaw)
          ? solvedRaw
          : Array.isArray(solvedRaw?.solved)
            ? solvedRaw.solved
            : [];

        const bookmarkArray: BookmarkItem[] = Array.isArray(bookmarkRaw)
          ? bookmarkRaw
          : [];

        setSolved(
          solvedArray.map((item) => item.problemSlug).filter(Boolean)
        );
        setBookmarked(
          bookmarkArray.map((item) => item.problemSlug).filter(Boolean)
        );
      } catch {
        setSolved([]);
        setBookmarked([]);
      }
    }

    fetchStatus();
  }, []);

  // ==========================
  // TOGGLE SOLVED
  // ==========================
  const toggleSolved = async (slug: string, problemDifficulty: string) => {
    const isSolved = solved.includes(slug);

    setSolved((prev) =>
      isSolved ? prev.filter((s) => s !== slug) : [...prev, slug]
    );

    try {
      const res = await fetch("/api/solved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemSlug: slug,
          difficulty: problemDifficulty,
          solved: !isSolved,
        }),
      });

      if (!res.ok) {
        // rollback on failure
        setSolved((prev) =>
          isSolved ? [...prev, slug] : prev.filter((s) => s !== slug)
        );
      }
    } catch {
      setSolved((prev) =>
        isSolved ? [...prev, slug] : prev.filter((s) => s !== slug)
      );
    }
  };

  // ==========================
  // TOGGLE BOOKMARK
  // ==========================
  const toggleBookmark = async (slug: string) => {
    const isBookmarked = bookmarked.includes(slug);

    setBookmarked((prev) =>
      isBookmarked ? prev.filter((s) => s !== slug) : [...prev, slug]
    );

    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemSlug: slug }),
      });

      if (!res.ok) {
        setSolved((prev) => prev);
        setBookmarked((prev) =>
          isBookmarked ? [...prev, slug] : prev.filter((s) => s !== slug)
        );
      }
    } catch {
      setBookmarked((prev) =>
        isBookmarked ? [...prev, slug] : prev.filter((s) => s !== slug)
      );
    }
  };

  // ==========================
  // TOPIC LIST (ordered, covering any stray category)
  // ==========================
  const topics = useMemo(() => {
    const known = new Set(problems.map((p) => p.category));
    const ordered = TOPIC_ORDER.filter((t) => known.has(t));
    const extra = [...known].filter((t) => !TOPIC_ORDER.includes(t));
    return [...ordered, ...extra];
  }, []);

  // ==========================
  // FILTERING
  // ==========================
  const isFiltering =
    search.trim() !== "" || difficulty !== "All" || status !== "All";

  const filteredProblems = useMemo(() => {
    const q = search.toLowerCase();

    return problems.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));

      const matchesDifficulty =
        difficulty === "All" || p.difficulty === difficulty;

      const matchesStatus =
        status === "All"
          ? true
          : status === "Solved"
            ? solved.includes(p.slug)
            : !solved.includes(p.slug);

      return matchesSearch && matchesDifficulty && matchesStatus;
    });
  }, [search, difficulty, status, solved]);

  // ==========================
  // GROUP BY TOPIC
  // ==========================
  const rowsByTopic = useMemo(() => {
    const map = new Map<string, typeof problems>();
    filteredProblems.forEach((p) => {
      const list = map.get(p.category) || [];
      list.push(p);
      map.set(p.category, list);
    });
    return map;
  }, [filteredProblems]);

  const progressByTopic = useMemo(() => {
    const map = new Map<string, { solved: number; total: number }>();
    problems.forEach((p) => {
      const entry = map.get(p.category) || { solved: 0, total: 0 };
      entry.total += 1;
      if (solved.includes(p.slug)) entry.solved += 1;
      map.set(p.category, entry);
    });
    return map;
  }, [solved]);

  // ==========================
  // EXPAND / COLLAPSE
  // ==========================
  const toggleTopicExpanded = (topic: string) => {
    setExpandedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topic)) next.delete(topic);
      else next.add(topic);
      return next;
    });
  };

  const expandAll = () => setExpandedTopics(new Set(topics));
  const collapseAll = () => setExpandedTopics(new Set());

  // ==========================
  // STATS
  // ==========================
  const solvedPercent = Math.round(
    (solved.length / Math.max(problems.length, 1)) * 100
  );

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm mb-6">
              <Trophy size={16} />
              Coding Interview Preparation
            </div>

            <h1 className="text-6xl font-black">
              Master
              <span className="text-blue-400"> Data Structures</span>
              <br />
              & Algorithms
            </h1>

            <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
              A structured, topic-by-topic sheet — just like the sheets you
              already know — to track your DSA prep from fundamentals to
              advanced patterns.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mt-14">
            <StatCard value={problems.length} label="Problems" />
            <StatCard value={solved.length} label="Solved" />
            <StatCard value={`${solvedPercent}%`} label="Progress" />
            <StatCard value={topics.length} label="Topics" />
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-10">
        {/* FILTERS */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 mb-8">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-4 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search problems, tags, patterns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 transition"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-3">
                Difficulty
              </h3>
              <div className="flex flex-wrap gap-3">
                {(["All", "Easy", "Medium", "Hard"] as Difficulty[]).map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => setDifficulty(item)}
                      className={`px-4 py-2 rounded-xl transition ${
                        difficulty === item
                          ? "bg-blue-500 text-white"
                          : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-3">
                Status
              </h3>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setStatus("All")}
                  className={`px-4 py-2 rounded-xl transition ${
                    status === "All"
                      ? "bg-blue-500 text-white"
                      : "bg-white/5 border border-white/10"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setStatus("Solved")}
                  className={`px-4 py-2 rounded-xl transition ${
                    status === "Solved"
                      ? "bg-green-500 text-white"
                      : "bg-white/5 border border-white/10"
                  }`}
                >
                  Solved
                </button>
                <button
                  onClick={() => setStatus("Unsolved")}
                  className={`px-4 py-2 rounded-xl transition ${
                    status === "Unsolved"
                      ? "bg-orange-500 text-white"
                      : "bg-white/5 border border-white/10"
                  }`}
                >
                  Unsolved
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* EXPAND / COLLAPSE CONTROLS */}
        {!isFiltering && (
          <div className="flex justify-end gap-3 mb-4">
            <button
              onClick={expandAll}
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition"
            >
              <ChevronsDown size={16} />
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition"
            >
              <ChevronsUp size={16} />
              Collapse All
            </button>
          </div>
        )}

        {/* SHEET */}
        <div className="space-y-4">
          {topics.map((topic) => {
            const rows = rowsByTopic.get(topic) || [];
            const progress = progressByTopic.get(topic) || {
              solved: 0,
              total: 0,
            };

            // While filtering, hide topics with no matches and force them open.
            if (isFiltering && rows.length === 0) return null;

            return (
              <TopicAccordion
                key={topic}
                topic={topic}
                rows={rows}
                total={progress.total}
                solvedCount={progress.solved}
                solved={solved}
                bookmarked={bookmarked}
                expanded={isFiltering || expandedTopics.has(topic)}
                onToggleExpand={() => toggleTopicExpanded(topic)}
                onToggleSolved={toggleSolved}
                onToggleBookmark={toggleBookmark}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}

function StatCard({
  value,
  label,
}: {
  value: string | number;
  label: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-3xl font-black">{value}</h3>
      <p className="text-gray-400 mt-2">{label}</p>
    </div>
  );
}
