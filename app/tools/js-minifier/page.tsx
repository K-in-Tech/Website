"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import ToolShell from "../components/ToolShell";

const DEFAULT_JS = `// Example JavaScript

function greet(name) {
  console.log("Hello " + name);
}

function calculate(a, b) {
  return a + b;
}

greet("Developer");
`;

const SAMPLE_JS = `// User utility — note the "//" inside this string is NOT a comment
const url = "https://example.com/api";

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alice" }
];

function getUser(id) {
  return users.find(
    user => user.id === id
  );
}

console.log(getUser(1), url);
`;

const KEYWORDS_BEFORE_REGEX =
  /(?:^|[^\w$])(return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else|yield|await)$/;

/**
 * Minifies JavaScript using a small character-scanner (not a naive
 * find/replace) so that comment-stripping and whitespace-collapsing never
 * touch the insides of string literals, template literals, or regex
 * literals — e.g. "http://example.com" or /\/\*not-a-comment\*\//.
 */
function minifyJs(src: string): string {
  const placeholders: string[] = [];
  const placeholder = (i: number) => `\u0000P${i}\u0000`;

  let out = "";
  let i = 0;
  const n = src.length;

  const lastSignificant = () => {
    let j = out.length - 1;
    while (j >= 0 && /\s/.test(out[j])) j--;
    return out.slice(0, j + 1);
  };

  const canBeRegex = () => {
    const ctx = lastSignificant();
    if (ctx === "") return true;
    const last = ctx[ctx.length - 1];
    if ("([{,;:=&|!?+-*%^~<>".includes(last)) return true;
    if (KEYWORDS_BEFORE_REGEX.test(ctx)) return true;
    return false;
  };

  while (i < n) {
    const ch = src[i];
    const next = src[i + 1];

    // Line comment
    if (ch === "/" && next === "/") {
      i += 2;
      while (i < n && src[i] !== "\n") i++;
      continue;
    }

    // Block comment
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      out += " ";
      continue;
    }

    // String literals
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

    // Template literals (kept verbatim, including any ${...} inside)
    if (ch === "`") {
      let j = i + 1;
      let buf = "`";
      while (j < n && src[j] !== "`") {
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

    // Regex literal (best-effort, based on preceding token context)
    if (ch === "/" && canBeRegex()) {
      let j = i + 1;
      let buf = "/";
      let inClass = false;
      let valid = false;
      while (j < n) {
        const c = src[j];
        if (c === "\\" && j + 1 < n) {
          buf += c + src[j + 1];
          j += 2;
          continue;
        }
        if (c === "\n") break;
        if (c === "[") inClass = true;
        else if (c === "]") inClass = false;
        else if (c === "/" && !inClass) {
          buf += c;
          j++;
          valid = true;
          break;
        }
        buf += c;
        j++;
      }
      if (valid) {
        // consume trailing flags
        while (j < n && /[a-z]/i.test(src[j])) {
          buf += src[j];
          j++;
        }
        const idx = placeholders.length;
        placeholders.push(buf);
        out += placeholder(idx);
        i = j;
        continue;
      }
      // Not actually a regex (e.g. division) — fall through as plain char
    }

    out += ch;
    i++;
  }

  out = out
    .replace(/\s+/g, " ")
    .replace(/\s*([{}()[\];,:])\s*/g, "$1")
    .trim();

  out = out.replace(/\u0000P(\d+)\u0000/g, (_, idx: string) => placeholders[Number(idx)]);

  return out;
}

export default function JsMinifierPage() {
  const [input, setInput] = useState(DEFAULT_JS);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleMinify = () => {
    setError("");

    if (!input.trim()) {
      setError("Please enter some JavaScript to minify.");
      setOutput("");
      return;
    }

    try {
      setOutput(minifyJs(input));
    } catch {
      setError("Could not minify this JavaScript — please check the syntax.");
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
    setInput(SAMPLE_JS);
    setOutput("");
    setError("");
  };

  const reductionPercent =
    output && input.length > 0
      ? Math.max(0, Math.round(((input.length - output.length) / input.length) * 100))
      : 0;

  return (
    <ToolShell
      icon={Zap}
      title="JS Minifier"
      category="Frontend"
      description="Compress JavaScript code by removing comments, whitespace, and unnecessary characters to reduce bundle size and improve performance."
    >
      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleMinify}
          className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
        >
          Minify JavaScript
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
            <h2 className="font-bold">Original JavaScript</h2>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="w-full h-[650px] bg-black p-5 text-sm font-mono text-white resize-none outline-none"
            placeholder="Paste JavaScript here..."
          />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-bold">Minified Output</h2>

            {output && (
              <span className="text-xs text-green-400">{output.length} chars</span>
            )}
          </div>

          <textarea
            readOnly
            value={output}
            className="w-full h-[650px] bg-black p-5 text-sm font-mono text-green-400 resize-none outline-none"
            placeholder="Minified JavaScript will appear here..."
          />
        </div>
      </div>

      {/* Analytics */}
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
            <p className="text-gray-400 text-sm">Reduction</p>
            <h3 className="text-3xl font-black mt-2 text-blue-400">{reductionPercent}%</h3>
            <p className="text-xs text-gray-500 mt-1">Size Saved</p>
          </div>
        </div>
      )}

      {/* Features */}
      <div className="grid md:grid-cols-4 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">String &amp; Regex Safe</h3>
          <p className="text-sm text-gray-400">
            Strings, template literals, and regex literals are scanned and
            kept intact — a &ldquo;//&rdquo; inside a URL string is never
            treated as a comment.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Remove Comments</h3>
          <p className="text-sm text-gray-400">
            Deletes single-line and block comments outside of strings.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Reduce Whitespace</h3>
          <p className="text-sm text-gray-400">
            Compresses code without changing logic.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Bundle Optimization</h3>
          <p className="text-sm text-gray-400">
            Helps reduce payload size and improve load speed.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
