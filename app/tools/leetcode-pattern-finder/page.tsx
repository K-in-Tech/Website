"use client";

import { useMemo, useState } from "react";
import { Brain } from "lucide-react";
import ToolShell from "../components/ToolShell";

const patterns = [
  {
    name: "Hash Map",
    description:
      "Use a hash table for fast lookups and frequency counting.",
    whenToUse:
      "Reach for this when you need O(1) lookups to check existence, count occurrences, or pair values that sum/match a target.",
    keywords: [
      "two sum",
      "contains duplicate",
      "anagram",
      "frequency",
      "pair",
      "count",
      "duplicate",
      "lookup",
    ],
    examples: [
      "Two Sum",
      "Contains Duplicate",
      "Valid Anagram",
      "Group Anagrams",
    ],
  },

  {
    name: "Two Pointers",
    description:
      "Use two pointers moving toward each other or together.",
    whenToUse:
      "Best for sorted arrays or strings where you compare elements from both ends, like finding pairs or checking palindromes.",
    keywords: [
      "sorted array",
      "pair",
      "palindrome",
      "container",
      "three sum",
      "two pointer",
      "sorted",
    ],
    examples: [
      "3Sum",
      "Container With Most Water",
      "Valid Palindrome",
    ],
  },

  {
    name: "Sliding Window",
    description: "Maintain a dynamic window while traversing.",
    whenToUse:
      "Use this for contiguous substring/subarray problems that ask for the longest, shortest, or best window meeting a condition.",
    keywords: [
      "substring",
      "window",
      "longest",
      "consecutive",
      "character replacement",
      "subarray",
      "contiguous",
    ],
    examples: [
      "Longest Substring Without Repeating Characters",
      "Minimum Window Substring",
      "Permutation in String",
    ],
  },

  {
    name: "Binary Search",
    description: "Search efficiently in sorted or monotonic data.",
    whenToUse:
      "Applies whenever the search space is sorted or monotonic — you can repeatedly halve it to find a target or boundary in O(log n).",
    keywords: [
      "sorted",
      "search",
      "rotated",
      "peak",
      "position",
      "log n",
      "binary search",
    ],
    examples: [
      "Binary Search",
      "Search Insert Position",
      "Find Peak Element",
    ],
  },

  {
    name: "Stack",
    description: "Use LIFO structure for matching and ordering problems.",
    whenToUse:
      "Good for matching pairs, nested structures, or finding the next greater/smaller element while scanning once.",
    keywords: [
      "parentheses",
      "next greater",
      "stack",
      "expression",
      "brackets",
      "valid",
    ],
    examples: [
      "Valid Parentheses",
      "Daily Temperatures",
      "Min Stack",
    ],
  },

  {
    name: "Queue / BFS",
    description: "Explore level by level using a queue.",
    whenToUse:
      "Pick this for shortest-path or level-order problems on graphs/trees/grids where you need the fewest steps.",
    keywords: [
      "graph",
      "matrix",
      "shortest path",
      "level order",
      "bfs",
      "grid",
      "queue",
    ],
    examples: [
      "Binary Tree Level Order Traversal",
      "Rotting Oranges",
      "Word Ladder",
    ],
  },

  {
    name: "DFS / Backtracking",
    description: "Explore all possibilities recursively.",
    whenToUse:
      "Use when you must generate every combination, subset, or permutation, or search a decision tree and undo choices that fail.",
    keywords: [
      "combination",
      "subset",
      "permutation",
      "path",
      "backtracking",
      "recursion",
      "dfs",
    ],
    examples: [
      "Subsets",
      "Permutations",
      "Combination Sum",
      "N Queens",
    ],
  },

  {
    name: "Dynamic Programming",
    description: "Store previous results to avoid recomputation.",
    whenToUse:
      "Use when the problem asks to optimize (min/max/count ways) and has overlapping subproblems with optimal substructure.",
    keywords: [
      "maximize",
      "minimum cost",
      "ways",
      "climb",
      "rob",
      "dp",
      "optimal",
      "subsequence",
    ],
    examples: [
      "Climbing Stairs",
      "House Robber",
      "Coin Change",
      "Longest Increasing Subsequence",
    ],
  },

  {
    name: "Greedy",
    description: "Choose the best local decision at each step.",
    whenToUse:
      "Works when a locally optimal choice at each step provably leads to a globally optimal result, often for intervals or scheduling.",
    keywords: [
      "jump",
      "interval",
      "schedule",
      "greedy",
      "merge interval",
      "gas station",
    ],
    examples: [
      "Jump Game",
      "Merge Intervals",
      "Gas Station",
    ],
  },

  {
    name: "Heap / Priority Queue",
    description: "Efficiently track largest or smallest elements.",
    whenToUse:
      "Reach for this when you repeatedly need the current min/max/kth element, such as top-k or streaming median problems.",
    keywords: [
      "kth",
      "top k",
      "priority",
      "heap",
      "median",
      "smallest",
      "largest",
    ],
    examples: [
      "Kth Largest Element",
      "Top K Frequent Elements",
      "Find Median From Data Stream",
    ],
  },
];

export default function LeetcodePatternFinderPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    return patterns
      .map((pattern) => {
        let score = 0;

        for (const keyword of pattern.keywords) {
          if (trimmed.includes(keyword)) {
            // longer, more specific keywords count for more
            score += keyword.split(" ").length;
          }
        }

        for (const example of pattern.examples) {
          if (trimmed.includes(example.toLowerCase())) {
            score += 3;
          }
        }

        return { pattern, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [query]);

  const topScore = results[0]?.score ?? 0;

  return (
    <ToolShell
      icon={Brain}
      title="LeetCode Pattern Finder"
      category="DSA"
      description="Describe a problem and discover the likely DSA pattern(s) to solve it, ranked by relevance."
    >
      {/* Input */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Example: Find the longest substring without repeating characters..."
          className="w-full h-40 rounded-2xl border border-white/10 bg-black/40 p-4 outline-none resize-none focus:border-blue-500 font-mono text-sm"
        />
      </div>

      {/* Results */}
      <div className="mt-8 space-y-6">
        {results.length === 0 && query && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-gray-400">
            No matching pattern found. Try mentioning the data structure
            (array, graph, tree) or the goal (longest, shortest, count).
          </div>
        )}

        {results.map(({ pattern, score }) => (
          <div
            key={pattern.name}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-blue-500/30 hover:bg-white/[0.05] transition"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-2xl font-bold">{pattern.name}</h2>

              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  score === topScore
                    ? "bg-blue-500/20 text-blue-400"
                    : "bg-white/[0.04] text-gray-400 border border-white/10"
                }`}
              >
                {score === topScore ? "Best Match" : "Also Relevant"}
              </span>
            </div>

            <p className="text-gray-400 mt-3">{pattern.description}</p>

            <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
              <h3 className="font-semibold text-sm text-blue-400 mb-1">
                When to use it
              </h3>
              <p className="text-gray-400 text-sm">{pattern.whenToUse}</p>
            </div>

            <div className="mt-5">
              <h3 className="font-semibold mb-3">Common Problems</h3>
              <div className="flex flex-wrap gap-2">
                {pattern.examples.map((example) => (
                  <span
                    key={example}
                    className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pattern Roadmap */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <h2 className="text-2xl font-bold mb-6">
          Most Important DSA Patterns
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patterns.map((pattern) => (
            <div
              key={pattern.name}
              className="p-4 rounded-xl border border-white/10 bg-black/20"
            >
              <h3 className="font-semibold">{pattern.name}</h3>
              <p className="text-sm text-gray-400 mt-2">
                {pattern.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}
