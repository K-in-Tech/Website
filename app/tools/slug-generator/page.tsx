"use client";

import { useMemo, useState } from "react";
import { Slash } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Separator = "-" | "_";

function slugify(input: string, separator: Separator): string {
  const other = separator === "-" ? "_" : "-";

  let result = input.toLowerCase().trim();

  // Strip characters that aren't word characters, whitespace, or hyphens/underscores.
  result = result.replace(/[^\w\s-]/g, "");

  // Normalize the "other" separator to whitespace so it collapses consistently.
  result = result.split(other).join(" ");

  // Collapse whitespace (and the chosen separator) runs into a single separator.
  result = result.replace(/[\s_-]+/g, separator);

  // Trim leading/trailing separators.
  result = result.replace(new RegExp(`^\\${separator}+|\\${separator}+$`, "g"), "");

  return result;
}

const EXAMPLES: { before: string }[] = [
  { before: "Hello World! This is a Title" },
  { before: "  10 Tips & Tricks for React.js  " },
  { before: "C++ vs C# -- Which is Better?" },
  { before: "Café déjà vu: a Résumé" },
];

export default function SlugGeneratorPage() {
  const [text, setText] = useState("");
  const [separator, setSeparator] = useState<Separator>("-");
  const [copied, setCopied] = useState(false);

  const slug = useMemo(() => slugify(text, separator), [text, separator]);

  const copySlug = async () => {
    if (!slug) return;
    await navigator.clipboard.writeText(slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <ToolShell
      icon={Slash}
      title="Slug Generator"
      category="Utility"
      description="Convert any text into a clean, URL-safe slug — perfect for blog posts, product pages, and permalinks."
    >
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
          <label className="text-sm text-gray-400">Input Text</label>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. My Awesome Blog Post Title!"
            className="w-full mt-3 rounded-2xl border border-white/10 bg-black/40 p-4 outline-none focus:border-blue-500 text-base"
          />

          <div className="flex items-center justify-between mt-6">
            <span className="text-sm text-gray-400">Separator</span>
            <div className="flex gap-2">
              <button
                onClick={() => setSeparator("-")}
                className={`px-4 py-2 rounded-xl text-sm font-mono transition ${
                  separator === "-"
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "border border-white/10 bg-white/[0.03] text-gray-400 hover:bg-white/[0.05]"
                }`}
              >
                hyphen ( - )
              </button>
              <button
                onClick={() => setSeparator("_")}
                className={`px-4 py-2 rounded-xl text-sm font-mono transition ${
                  separator === "_"
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "border border-white/10 bg-white/[0.03] text-gray-400 hover:bg-white/[0.05]"
                }`}
              >
                underscore ( _ )
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4">
            <label className="text-sm text-gray-400">Generated Slug</label>
            <div className="flex items-center gap-3 mt-3">
              <input
                value={slug}
                readOnly
                placeholder="your-slug-appears-here"
                className="flex-1 bg-transparent outline-none text-lg font-mono text-gray-200"
              />
              <button
                onClick={copySlug}
                disabled={!slug}
                className="relative px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition disabled:opacity-50"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-3">Before → After</h3>
            <ul className="space-y-3">
              {EXAMPLES.map((ex) => (
                <li key={ex.before} className="text-sm">
                  <div className="text-gray-500 line-through decoration-gray-600">
                    {ex.before}
                  </div>
                  <div className="font-mono text-blue-400 mt-1 break-all">
                    {slugify(ex.before, separator)}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">How It Works</h3>
            <p className="text-gray-400 text-sm">
              Text is lowercased and trimmed, characters that aren&apos;t
              letters, numbers, spaces, or hyphens are stripped, whitespace is
              collapsed into a single separator, repeated separators are
              merged, and leading/trailing separators are removed — producing
              a clean, URL-safe slug every time.
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
