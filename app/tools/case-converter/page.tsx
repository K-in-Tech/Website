"use client";

import { useState } from "react";
import { Type, Check, Copy } from "lucide-react";
import ToolShell from "../components/ToolShell";

/**
 * Splits arbitrary input into "words" regardless of the casing style it
 * arrived in — camelCase, PascalCase, snake_case, kebab-case,
 * CONSTANT_CASE, Title Case, or a mix of all of the above — so every
 * conversion below starts from the same normalized word list instead of
 * naive string replacement that breaks on edge cases like acronyms
 * ("XMLHttpRequest") or already-mixed separators ("foo_barBaz-qux").
 */
function splitWords(str: string): string[] {
  if (!str) return [];

  return str
    .trim()
    // treat underscores/hyphens/whitespace as explicit separators
    .replace(/[_\-\s]+/g, " ")
    // split "aB" -> "a B" (lower/digit followed by upper)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    // split "ABCDef" -> "ABC Def" (acronym followed by a capitalized word)
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    // split letter/digit boundaries: "foo123" -> "foo 123", "123foo" -> "123 foo"
    .replace(/([a-zA-Z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-zA-Z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean);
}

const capitalize = (word: string) =>
  word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

const toCamelCase = (str: string) =>
  splitWords(str)
    .map((word, i) => (i === 0 ? word.toLowerCase() : capitalize(word)))
    .join("");

const toPascalCase = (str: string) =>
  splitWords(str).map((word) => capitalize(word)).join("");

const toSnakeCase = (str: string) =>
  splitWords(str).map((word) => word.toLowerCase()).join("_");

const toKebabCase = (str: string) =>
  splitWords(str).map((word) => word.toLowerCase()).join("-");

const toConstantCase = (str: string) =>
  splitWords(str).map((word) => word.toUpperCase()).join("_");

const toTitleCase = (str: string) =>
  splitWords(str).map((word) => capitalize(word)).join(" ");

const toSentenceCase = (str: string) => {
  const words = splitWords(str);
  if (words.length === 0) return "";
  return words
    .map((word, i) => (i === 0 ? capitalize(word) : word.toLowerCase()))
    .join(" ");
};

const toUpperCase = (str: string) => str.toUpperCase();
const toLowerCase = (str: string) => str.toLowerCase();

export default function CaseConverterPage() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const results: Record<string, string> = {
    camelCase: toCamelCase(input),
    PascalCase: toPascalCase(input),
    snake_case: toSnakeCase(input),
    "kebab-case": toKebabCase(input),
    CONSTANT_CASE: toConstantCase(input),
    "Title Case": toTitleCase(input),
    "Sentence case": toSentenceCase(input),
    UPPERCASE: toUpperCase(input),
    lowercase: toLowerCase(input),
  };

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setError("");
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel((current) => (current === label ? null : current)), 1500);
    } catch {
      setError("Couldn't copy to clipboard. Your browser may be blocking clipboard access.");
    }
  };

  return (
    <ToolShell
      icon={Type}
      title="Case Converter"
      category="Developer"
      description="Convert text instantly between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case, Sentence case, UPPERCASE and lowercase."
    >
      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      {/* Input */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <label className="block text-sm text-gray-400 mb-3">Enter Text</label>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: hello world example"
          className="w-full h-40 rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-sm outline-none focus:border-blue-500 resize-none"
        />
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {Object.entries(results).map(([label, value]) => (
          <div
            key={label}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-lg">{label}</h3>

              <button
                onClick={() => copy(label, value)}
                disabled={!value}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-sm rounded-lg border border-white/10 hover:bg-white/5 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {copiedLabel === label ? (
                  <>
                    <Check size={14} className="text-green-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/40 p-4 break-all font-mono text-sm text-blue-400 min-h-[70px]">
              {value || "-"}
            </div>
          </div>
        ))}
      </div>

      {/* Examples */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-2xl font-bold mb-6">Common Naming Conventions</h2>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/10 p-4">
            <h3 className="font-semibold mb-2">camelCase</h3>
            <p className="text-gray-400 text-sm">JavaScript variables and functions.</p>
          </div>

          <div className="rounded-xl border border-white/10 p-4">
            <h3 className="font-semibold mb-2">PascalCase</h3>
            <p className="text-gray-400 text-sm">React components and classes.</p>
          </div>

          <div className="rounded-xl border border-white/10 p-4">
            <h3 className="font-semibold mb-2">snake_case</h3>
            <p className="text-gray-400 text-sm">Databases and Python naming.</p>
          </div>

          <div className="rounded-xl border border-white/10 p-4">
            <h3 className="font-semibold mb-2">kebab-case</h3>
            <p className="text-gray-400 text-sm">URLs and CSS classes.</p>
          </div>

          <div className="rounded-xl border border-white/10 p-4">
            <h3 className="font-semibold mb-2">CONSTANT_CASE</h3>
            <p className="text-gray-400 text-sm">Constants and environment variables.</p>
          </div>

          <div className="rounded-xl border border-white/10 p-4">
            <h3 className="font-semibold mb-2">Title Case</h3>
            <p className="text-gray-400 text-sm">Blog titles and headings.</p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
