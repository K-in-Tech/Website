"use client";

import { useState } from "react";
import { Minimize2 } from "lucide-react";
import ToolShell from "../components/ToolShell";

const DEFAULT_CSS = `/* Example CSS */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.title {
  color: #3b82f6;
  font-size: 2rem;
  font-weight: bold;
}`;

const SAMPLE_CSS = `body {
  background: #000;
  color: white;
  font-family: sans-serif;
}

.card {
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #333;
}

.quote::before {
  content: "/* not a comment */";
}`;

/**
 * Minifies CSS while protecting string literals and url(...) contents so
 * that characters like `//`, `{`, `;` or comment-like sequences inside
 * quotes or urls are never touched by the whitespace/structure collapsing.
 */
function minifyCss(src: string): string {
  const placeholders: string[] = [];
  const placeholder = (i: number) => `\u0000P${i}\u0000`;

  let out = "";
  let i = 0;
  const n = src.length;

  while (i < n) {
    const ch = src[i];
    const next = src[i + 1];

    // Block comments (CSS has no line comments)
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      out += " ";
      continue;
    }

    // Quoted strings — keep verbatim
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      let buf = quote;
      while (j < n && src[j] !== quote) {
        if (src[j] === "\\" && j + 1 < n) {
          buf += src[j] + src[j + 1];
          j += 2;
          continue;
        }
        buf += src[j];
        j++;
      }
      if (j < n) buf += src[j];
      const idx = placeholders.length;
      placeholders.push(buf);
      out += placeholder(idx);
      i = j + 1;
      continue;
    }

    // url(...) — keep verbatim, including unquoted paths with slashes
    if (src.slice(i, i + 4).toLowerCase() === "url(") {
      let j = i + 4;
      let buf = src.slice(i, j);
      while (j < n && src[j] !== ")") {
        buf += src[j];
        j++;
      }
      if (j < n) {
        buf += src[j];
        j++;
      }
      const idx = placeholders.length;
      placeholders.push(buf);
      out += placeholder(idx);
      i = j;
      continue;
    }

    out += ch;
    i++;
  }

  out = out
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();

  out = out.replace(/\u0000P(\d+)\u0000/g, (_, idx: string) => placeholders[Number(idx)]);

  return out;
}

export default function CssMinifierPage() {
  const [input, setInput] = useState(DEFAULT_CSS);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleMinify = () => {
    setError("");

    if (!input.trim()) {
      setError("Please enter some CSS to minify.");
      setOutput("");
      return;
    }

    try {
      setOutput(minifyCss(input));
    } catch {
      setError("Could not minify this CSS — please check the syntax.");
      setOutput("");
    }
  };

  const copyOutput = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Could not copy to the clipboard.");
    }
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  const loadSample = () => {
    setInput(SAMPLE_CSS);
    setOutput("");
    setError("");
  };

  const savedPercent =
    output && input.length > 0
      ? Math.max(0, Math.round(((input.length - output.length) / input.length) * 100))
      : 0;

  return (
    <ToolShell
      icon={Minimize2}
      title="CSS Minifier"
      category="Frontend"
      description="Compress CSS by removing comments, whitespace, and unnecessary characters to reduce file size."
    >
      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleMinify}
          className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
        >
          Minify CSS
        </button>

        <button
          onClick={copyOutput}
          disabled={!output}
          className="px-5 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 disabled:opacity-50 transition"
        >
          {copied ? "Copied!" : "Copy Output"}
        </button>

        <button
          onClick={loadSample}
          className="px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition"
        >
          Load Sample
        </button>

        <button
          onClick={clearAll}
          className="px-5 py-3 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition"
        >
          Clear
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      {/* Editors */}
      <div className="grid xl:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="font-bold">Original CSS</h2>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="w-full h-[600px] bg-black p-5 text-sm font-mono text-white resize-none outline-none"
            placeholder="Paste CSS here..."
          />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex justify-between">
            <h2 className="font-bold">Minified CSS</h2>

            {output && (
              <span className="text-xs text-green-400">{output.length} chars</span>
            )}
          </div>

          <textarea
            readOnly
            value={output}
            className="w-full h-[600px] bg-black p-5 text-sm font-mono text-green-400 resize-none outline-none"
            placeholder="Minified CSS will appear here..."
          />
        </div>
      </div>

      {/* Stats */}
      {output && (
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-gray-400 text-sm">Original Size</p>
            <h3 className="text-3xl font-black mt-2">{input.length}</h3>
            <p className="text-xs text-gray-500 mt-1">Characters</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-gray-400 text-sm">Minified Size</p>
            <h3 className="text-3xl font-black mt-2 text-green-400">{output.length}</h3>
            <p className="text-xs text-gray-500 mt-1">Characters</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-gray-400 text-sm">Saved</p>
            <h3 className="text-3xl font-black mt-2 text-blue-400">{savedPercent}%</h3>
            <p className="text-xs text-gray-500 mt-1">Size Reduction</p>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">String &amp; URL Safe</h3>
          <p className="text-sm text-gray-400">
            Quoted strings and url() values are preserved exactly, so content
            with slashes or comment-like text is never corrupted.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Remove Comments</h3>
          <p className="text-sm text-gray-400">
            Strips block comments outside of strings and urls.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Reduce Whitespace</h3>
          <p className="text-sm text-gray-400">
            Collapses whitespace and trims unnecessary characters around
            selectors and declarations.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
