"use client";

import { useState } from "react";
import { AlignLeft } from "lucide-react";
import ToolShell from "../components/ToolShell";

const WORD_BANK = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing",
  "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore",
  "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam",
  "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi",
  "aliquip", "ex", "ea", "commodo", "consequat", "duis", "aute", "irure",
  "in", "reprehenderit", "voluptate", "velit", "esse", "cillum", "fugiat",
  "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat",
  "non", "proident", "sunt", "culpa", "qui", "officia", "deserunt",
  "mollit", "anim", "id", "est", "laborum", "curabitur", "pretium",
  "tincidunt", "lacus", "nunc", "vestibulum", "ante", "ipsum", "primis",
  "faucibus", "orci", "luctus", "ultrices", "posuere", "cubilia",
  "curae", "donec", "pharetra", "nibh", "aliquam", "erat", "volutpat",
  "vivamus", "fermentum", "semper", "porta", "mauris", "condimentum",
];

const CLASSIC_OPENING =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

type Unit = "paragraphs" | "sentences" | "words";

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function randomWords(count: number) {
  return Array.from(
    { length: count },
    () => WORD_BANK[randomInt(0, WORD_BANK.length - 1)]
  );
}

function generateSentence(wordCount: number) {
  const words = randomWords(wordCount);
  return capitalize(words.join(" ")) + ".";
}

function generateParagraph(sentenceCount: number) {
  return Array.from({ length: sentenceCount }, () =>
    generateSentence(randomInt(6, 14))
  ).join(" ");
}

function generateLoremText(
  count: number,
  unit: Unit,
  startClassic: boolean
) {
  if (unit === "words") {
    const words = randomWords(count);
    if (startClassic) {
      const opening = CLASSIC_OPENING.replace(".", "").toLowerCase().split(" ");
      const combined = [...opening, ...words].slice(0, Math.max(count, opening.length));
      return capitalize(combined.join(" ")) + ".";
    }
    return capitalize(words.join(" ")) + ".";
  }

  if (unit === "sentences") {
    const sentences = Array.from({ length: count }, () =>
      generateSentence(randomInt(6, 14))
    );
    if (startClassic && sentences.length > 0) {
      sentences[0] = CLASSIC_OPENING;
    }
    return sentences.join(" ");
  }

  // paragraphs
  const paragraphs = Array.from({ length: count }, () =>
    generateParagraph(randomInt(3, 7))
  );
  if (startClassic && paragraphs.length > 0) {
    paragraphs[0] = CLASSIC_OPENING + " " + paragraphs[0];
  }
  return paragraphs.join("\n\n");
}

const PRESETS: Record<Unit, number[]> = {
  paragraphs: [1, 3, 5, 10],
  sentences: [3, 6, 12, 24],
  words: [25, 50, 100, 250],
};

export default function LoremIpsumPage() {
  const [unit, setUnit] = useState<Unit>("paragraphs");
  const [count, setCount] = useState(3);
  const [startClassic, setStartClassic] = useState(true);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const runGenerate = (n: number, u: Unit = unit) => {
    if (!Number.isFinite(n) || n < 1) {
      setError("Please enter a number of at least 1.");
      return;
    }
    setError("");
    setOutput(generateLoremText(Math.min(n, 200), u, startClassic));
  };

  const generateLorem = () => runGenerate(count);

  const copyText = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Failed to copy.");
    }
  };

  const downloadText = () => {
    if (!output) return;

    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "lorem-ipsum.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setOutput("");
    setError("");
    setCount(3);
  };

  return (
    <ToolShell
      icon={AlignLeft}
      title="Lorem Ipsum Generator"
      category="Utility"
      description="Generate placeholder text for websites, UI designs, blogs, landing pages, and development projects."
    >
      <div className="max-w-6xl mx-auto">
        {/* Controls */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="grid md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Unit</label>

              <div className="flex gap-2">
                {(["paragraphs", "sentences", "words"] as Unit[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnit(u)}
                    className={`flex-1 px-3 py-2 rounded-xl text-sm border transition capitalize ${
                      unit === u
                        ? "bg-purple-500 border-purple-500 text-white"
                        : "border-white/10 text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Number of {unit}
              </label>

              <input
                type="number"
                min={1}
                max={200}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-purple-500"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-400 pb-3">
              <input
                type="checkbox"
                checked={startClassic}
                onChange={(e) => setStartClassic(e.target.checked)}
                className="accent-purple-500"
              />
              Start with classic &quot;Lorem ipsum dolor sit amet&quot;
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={generateLorem}
              className="px-5 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition"
            >
              Generate Text
            </button>

            <button
              onClick={copyText}
              disabled={!output}
              className="px-5 py-3 rounded-xl bg-green-500 text-black font-semibold disabled:opacity-50 hover:bg-green-600 transition"
            >
              Copy
            </button>

            {copied && <span className="text-sm text-green-400">Copied!</span>}

            <button
              onClick={downloadText}
              disabled={!output}
              className="px-5 py-3 rounded-xl bg-blue-500 text-white disabled:opacity-50 hover:bg-blue-600 transition"
            >
              Download
            </button>

            <button
              onClick={clearAll}
              className="px-5 py-3 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition"
            >
              Clear
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
              {error}
            </div>
          )}
        </div>

        {/* Output */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Generated Text</h2>

            {output && (
              <span className="text-sm text-gray-400">
                {output.split(/\s+/).filter(Boolean).length} words
              </span>
            )}
          </div>

          <textarea
            readOnly
            value={output}
            className="w-full h-[500px] rounded-2xl bg-black border border-white/10 p-4 text-gray-300 resize-none outline-none font-mono text-sm"
            placeholder="Generated Lorem Ipsum will appear here..."
          />
        </div>

        {/* Quick Presets */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          {PRESETS[unit].map((n) => (
            <button
              key={n}
              onClick={() => {
                setCount(n);
                runGenerate(n);
              }}
              className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-blue-500/30 hover:bg-white/[0.05] transition"
            >
              <h3 className="font-semibold">
                {n} {unit}
              </h3>

              <p className="text-xs text-gray-400 mt-2">
                Generate placeholder content
              </p>
            </button>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}
