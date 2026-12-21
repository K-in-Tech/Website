"use client";

import { useMemo, useState } from "react";
import { GitCompare } from "lucide-react";
import ToolShell from "../components/ToolShell";

type LineType = "same" | "changed" | "added" | "removed";

type WordToken = {
  text: string;
  changed: boolean;
};

// Simple LCS-based word diff so "changed" lines highlight the specific
// words that differ, not just the whole line.
function diffWords(left: string, right: string): { leftTokens: WordToken[]; rightTokens: WordToken[] } {
  const leftWords = left.split(/(\s+)/).filter((w) => w.length > 0);
  const rightWords = right.split(/(\s+)/).filter((w) => w.length > 0);

  const m = leftWords.length;
  const n = rightWords.length;
  const lcs: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      lcs[i][j] =
        leftWords[i] === rightWords[j]
          ? lcs[i + 1][j + 1] + 1
          : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const leftTokens: WordToken[] = [];
  const rightTokens: WordToken[] = [];

  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (leftWords[i] === rightWords[j]) {
      leftTokens.push({ text: leftWords[i], changed: false });
      rightTokens.push({ text: rightWords[j], changed: false });
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
      leftTokens.push({ text: leftWords[i], changed: true });
      i++;
    } else {
      rightTokens.push({ text: rightWords[j], changed: true });
      j++;
    }
  }
  while (i < m) {
    leftTokens.push({ text: leftWords[i], changed: true });
    i++;
  }
  while (j < n) {
    rightTokens.push({ text: rightWords[j], changed: true });
    j++;
  }

  return { leftTokens, rightTokens };
}

export default function TextDiffPage() {
  const [leftText, setLeftText] = useState("");
  const [rightText, setRightText] = useState("");

  const isEmpty = leftText.trim() === "" && rightText.trim() === "";

  const diffResult = useMemo(() => {
    const leftLines = leftText.split("\n");
    const rightLines = rightText.split("\n");

    const maxLength = Math.max(leftLines.length, rightLines.length);

    const result = [];

    for (let i = 0; i < maxLength; i++) {
      const left = leftLines[i] ?? "";
      const right = rightLines[i] ?? "";

      let type: LineType = "same";

      if (left === right) {
        type = "same";
      } else if (left === "" && right !== "") {
        type = "added";
      } else if (left !== "" && right === "") {
        type = "removed";
      } else {
        type = "changed";
      }

      result.push({
        line: i + 1,
        left,
        right,
        type,
      });
    }

    return result;
  }, [leftText, rightText]);

  const stats = useMemo(() => {
    return {
      same: diffResult.filter((r) => r.type === "same").length,
      changed: diffResult.filter((r) => r.type === "changed").length,
      added: diffResult.filter((r) => r.type === "added").length,
      removed: diffResult.filter((r) => r.type === "removed").length,
    };
  }, [diffResult]);

  const clearAll = () => {
    setLeftText("");
    setRightText("");
  };

  return (
    <ToolShell
      icon={GitCompare}
      title="Text Diff Checker"
      category="Developer"
      description="Compare two text blocks side-by-side and instantly detect additions, removals, and modifications — down to the word."
    >
      <div className="max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <StatCard title="Same" value={stats.same} />
          <StatCard title="Changed" value={stats.changed} />
          <StatCard title="Added" value={stats.added} />
          <StatCard title="Removed" value={stats.removed} />
        </div>

        {/* Inputs */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-bold text-lg mb-4">Original Text</h2>

            <textarea
              value={leftText}
              onChange={(e) => setLeftText(e.target.value)}
              placeholder="Paste original text..."
              className="w-full h-[300px] rounded-2xl bg-black border border-white/10 p-4 resize-none outline-none focus:border-blue-500 font-mono text-sm"
            />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-bold text-lg mb-4">Updated Text</h2>

            <textarea
              value={rightText}
              onChange={(e) => setRightText(e.target.value)}
              placeholder="Paste updated text..."
              className="w-full h-[300px] rounded-2xl bg-black border border-white/10 p-4 resize-none outline-none focus:border-purple-500 font-mono text-sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={clearAll}
            className="px-5 py-3 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition"
          >
            Clear
          </button>
        </div>

        {/* Diff Results */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.02]">
            <div className="col-span-1 p-4 font-semibold">#</div>
            <div className="col-span-5 p-4 font-semibold">Original</div>
            <div className="col-span-6 p-4 font-semibold">Updated</div>
          </div>

          {isEmpty ? (
            <div className="p-12 text-center text-gray-500">
              Enter text in both editors to compare differences.
            </div>
          ) : (
            diffResult.map((row) => {
              const words =
                row.type === "changed" ? diffWords(row.left, row.right) : null;

              return (
                <div
                  key={row.line}
                  className={`grid grid-cols-12 border-b border-white/5 ${
                    row.type === "changed"
                      ? "bg-yellow-500/10"
                      : row.type === "added"
                      ? "bg-green-500/10"
                      : row.type === "removed"
                      ? "bg-red-500/10"
                      : ""
                  }`}
                >
                  <div className="col-span-1 p-3 text-gray-500 text-sm">{row.line}</div>

                  <div className="col-span-5 p-3 whitespace-pre-wrap break-words">
                    {words
                      ? words.leftTokens.map((token, idx) => (
                          <span
                            key={idx}
                            className={
                              token.changed
                                ? "bg-red-500/30 text-red-300 rounded px-0.5"
                                : undefined
                            }
                          >
                            {token.text}
                          </span>
                        ))
                      : row.left}
                  </div>

                  <div className="col-span-6 p-3 whitespace-pre-wrap break-words">
                    {words
                      ? words.rightTokens.map((token, idx) => (
                          <span
                            key={idx}
                            className={
                              token.changed
                                ? "bg-green-500/30 text-green-300 rounded px-0.5"
                                : undefined
                            }
                          >
                            {token.text}
                          </span>
                        ))
                      : row.right}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Legend */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          <Legend color="bg-green-500/20" text="Added Lines" />
          <Legend color="bg-red-500/20" text="Removed Lines" />
          <Legend color="bg-yellow-500/20" text="Modified Lines (word-level highlights)" />
          <Legend color="bg-white/10" text="Unchanged Lines" />
        </div>
      </div>
    </ToolShell>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-3xl font-black mt-2">{value}</h3>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 p-4">
      <div className={`w-5 h-5 rounded ${color}`} />
      <span className="text-gray-300">{text}</span>
    </div>
  );
}
