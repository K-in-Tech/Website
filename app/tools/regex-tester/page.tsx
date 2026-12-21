"use client";

import { useMemo, useState } from "react";
import { Regex as RegexIcon } from "lucide-react";
import ToolShell from "../components/ToolShell";

type RegexResult =
  | {
      valid: true;
      count: number;
      matches: string[];
      highlighted: Array<string | { key: number; text: string }>;
    }
  | {
      valid: false;
      error: string;
    };

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState("\\b\\w+@\\w+\\.\\w+\\b");

  const [testText, setTestText] = useState(
    `john@gmail.com
hello world
admin@yahoo.com
test@example.org`
  );

  const [globalFlag, setGlobalFlag] = useState(true);
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [multiline, setMultiline] = useState(false);
  const [copied, setCopied] = useState(false);

  const result: RegexResult = useMemo(() => {
    if (pattern === "") {
      return { valid: false, error: "Enter a regex pattern to test." };
    }

    try {
      let flags = "";

      if (globalFlag) flags += "g";
      if (ignoreCase) flags += "i";
      if (multiline) flags += "m";

      const regex = new RegExp(pattern, flags);

      // matchAll requires the "g" flag; fall back to a single exec otherwise
      const matches = globalFlag
        ? [...testText.matchAll(regex)]
        : (() => {
            const m = regex.exec(testText);
            return m ? [m] : [];
          })();

      const highlighted: Array<string | { key: number; text: string }> = [];

      let lastIndex = 0;

      matches.forEach((match, index) => {
        const start = match.index ?? 0;
        const end = start + match[0].length;

        highlighted.push(testText.slice(lastIndex, start));
        highlighted.push({ key: index, text: match[0] });

        lastIndex = end;
      });

      highlighted.push(testText.slice(lastIndex));

      return {
        valid: true,
        count: matches.length,
        matches: matches.map((m) => m[0]),
        highlighted,
      };
    } catch (error) {
      return {
        valid: false,
        error: error instanceof Error ? error.message : "Invalid regular expression.",
      };
    }
  }, [pattern, testText, globalFlag, ignoreCase, multiline]);

  const copyPattern = async () => {
    try {
      await navigator.clipboard.writeText(pattern);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard write failed silently; no destructive effect
    }
  };

  const matches: string[] = result.valid ? result.matches : [];

  return (
    <ToolShell
      icon={RegexIcon}
      title="Regex Tester"
      category="Developer"
      description="Test, validate, and debug regular expressions instantly against your own sample text."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-6">Regex Pattern</h2>

          <div className="flex items-center gap-2 font-mono text-sm">
            <span className="text-gray-500">/</span>

            <input
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-blue-500 font-mono"
              placeholder="Enter a regex pattern"
              spellCheck={false}
            />

            <span className="text-gray-500">
              /{globalFlag ? "g" : ""}
              {ignoreCase ? "i" : ""}
              {multiline ? "m" : ""}
            </span>
          </div>

          <button
            onClick={copyPattern}
            className="mt-3 px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
          >
            {copied ? "Copied!" : "Copy Pattern"}
          </button>

          {/* Flags */}
          <div className="mt-8">
            <h3 className="font-semibold mb-3">Flags</h3>

            <div className="space-y-3">
              <Flag
                label="Global (g)"
                checked={globalFlag}
                onChange={() => setGlobalFlag(!globalFlag)}
              />

              <Flag
                label="Ignore Case (i)"
                checked={ignoreCase}
                onChange={() => setIgnoreCase(!ignoreCase)}
              />

              <Flag
                label="Multiline (m)"
                checked={multiline}
                onChange={() => setMultiline(!multiline)}
              />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-6">Test String</h2>

          <textarea
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            className="w-full h-[300px] rounded-xl border border-white/10 bg-black/40 p-4 outline-none focus:border-blue-500 resize-none font-mono text-sm"
          />
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-xl font-bold mb-5">Results</h2>

        {!result.valid ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            Invalid regular expression: {result.error}
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-4 mb-5">
              <div className="px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-300">
                Matches: {result.count}
              </div>

              {!globalFlag && (
                <div className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-gray-400 text-sm">
                  Enable the Global flag to find every match, not just the first.
                </div>
              )}
            </div>

            <div className="rounded-xl border border-white/10 bg-black/40 p-4 whitespace-pre-wrap leading-7 font-mono text-sm break-words">
              {result.count === 0
                ? testText || (
                    <span className="text-gray-500">Nothing to test yet — enter some text above.</span>
                  )
                : result.highlighted.map((piece, i) =>
                    typeof piece === "string" ? (
                      <span key={i}>{piece}</span>
                    ) : (
                      <mark key={piece.key} className="bg-green-500/30 text-green-300 rounded px-1">
                        {piece.text}
                      </mark>
                    )
                  )}
            </div>

            {matches.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-3">Matched Values</h3>

                <div className="flex flex-wrap gap-2">
                  {matches.map((match, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono text-sm"
                    >
                      {match === "" ? "(empty match)" : match}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Examples */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <ExampleCard title="Email" regex="\b\w+@\w+\.\w+\b" onUse={setPattern} />
        <ExampleCard title="Phone Number" regex="\d{10}" onUse={setPattern} />
        <ExampleCard title="URL" regex="https?:\/\/[^\s]+" onUse={setPattern} />
      </div>
    </ToolShell>
  );
}

function Flag({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-white/10 p-4 cursor-pointer">
      <span>{label}</span>

      <input type="checkbox" checked={checked} onChange={onChange} />
    </label>
  );
}

function ExampleCard({
  title,
  regex,
  onUse,
}: {
  title: string;
  regex: string;
  onUse: (regex: string) => void;
}) {
  return (
    <button
      onClick={() => onUse(regex)}
      className="text-left rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-blue-500/30 hover:bg-white/[0.05] transition"
    >
      <h3 className="font-bold mb-2">{title}</h3>

      <code className="text-sm text-blue-400 break-all">{regex}</code>
    </button>
  );
}
