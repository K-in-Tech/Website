"use client";

import Editor from "@monaco-editor/react";
import {
  Copy,
  RotateCcw,
  Save,
  Maximize2,
  Minimize2,
  Code2,
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Problem } from "@/data/problems";
import {
  inferParamNames,
  runJavaScript,
  type TestResult,
} from "./codeRunner";

type Props = {
  problem: Problem;
};

function buildStarterCodes(problem: Problem) {
  const sample = problem.testCases[0]?.input ?? problem.example.input;
  const params = inferParamNames(sample, problem.category).join(", ");

  return {
    javascript: `function solve(${params}) {\n\n}`,
    python: `def solve(${params}):\n    pass`,
    cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\n// solve(${params})\nint main() {\n\n    return 0;\n}`,
    java: `public class Main {\n    // solve(${params})\n    public static void main(String[] args) {\n\n    }\n}`,
  };
}

function ResultRow({ result }: { result: TestResult }) {
  const icon =
    result.status === "pass" ? (
      <CheckCircle2 size={16} className="text-green-400 shrink-0" />
    ) : result.status === "fail" ? (
      <XCircle size={16} className="text-red-400 shrink-0" />
    ) : (
      <AlertTriangle size={16} className="text-amber-400 shrink-0" />
    );

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs space-y-1">
      <div className="flex items-center gap-2 font-medium">
        {icon}
        <span className="capitalize">
          {result.status === "skipped" ? "Can't auto-run" : result.status}
        </span>
      </div>

      <div className="text-gray-400 font-mono break-all">
        Input: {result.input}
      </div>

      <div className="text-gray-400 font-mono break-all">
        Expected: {result.expected}
      </div>

      {result.actual !== undefined && (
        <div
          className={`font-mono break-all ${
            result.status === "pass" ? "text-green-400" : "text-red-400"
          }`}
        >
          Got: {result.actual}
        </div>
      )}

      {result.message && (
        <div className="text-amber-400/80">{result.message}</div>
      )}
    </div>
  );
}

export default function CodeEditorCard({ problem }: Props) {
  const starterCodes = useMemo(() => buildStarterCodes(problem), [problem]);

  const [language, setLanguage] = useState("javascript");

  const [code, setCode] = useState(starterCodes.javascript);

  const [savedAt, setSavedAt] = useState("");

  const [fullscreen, setFullscreen] = useState(false);

  const [running, setRunning] = useState(false);

  const [results, setResults] = useState<TestResult[] | null>(null);

  const storageKey = `editor-${problem.slug}-${language}`;

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);

    if (saved) {
      setCode(saved);
    } else {
      setCode(starterCodes[language as keyof typeof starterCodes]);
    }

    setResults(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, problem.slug]);

  const saveDraft = () => {
    localStorage.setItem(storageKey, code);

    setSavedAt(new Date().toLocaleTimeString());
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
  };

  const resetCode = () => {
    setCode(starterCodes[language as keyof typeof starterCodes]);
    setResults(null);
  };

  const runCode = () => {
    setRunning(true);
    setResults(null);

    // Yield a frame so the "Running…" state paints before we block on eval.
    setTimeout(() => {
      const next = runJavaScript(code, problem);
      setResults(next);
      setRunning(false);
    }, 30);
  };

  const passCount = results?.filter((r) => r.status === "pass").length ?? 0;
  const runnableCount =
    results?.filter((r) => r.status === "pass" || r.status === "fail").length ?? 0;

  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/5 overflow-hidden ${
        fullscreen ? "fixed inset-4 z-50" : ""
      }`}
    >
      {/* HEADER */}

      <div className="border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 size={18} className="text-blue-400" />

            <h2 className="font-bold">Code Editor</h2>
          </div>

          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="p-2 rounded-lg hover:bg-white/10"
          >
            {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-black border border-white/10 rounded-xl px-3 py-2 text-sm"
          >
            <option value="javascript">JavaScript</option>

            <option value="python">Python</option>

            <option value="cpp">C++</option>

            <option value="java">Java</option>
          </select>

          <div className="text-xs text-gray-500">
            {savedAt ? `Saved at ${savedAt}` : "Not saved"}
          </div>
        </div>
      </div>

      {/* EDITOR */}

      <Editor
        height={fullscreen ? "calc(100vh - 220px)" : "500px"}
        theme="vs-dark"
        language={language}
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          minimap: {
            enabled: false,
          },
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />

      {/* ACTIONS */}

      <div className="border-t border-white/10 p-4 space-y-4">
        <button
          onClick={runCode}
          disabled={language !== "javascript" || running}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-600 hover:bg-green-700 disabled:bg-white/5 disabled:text-gray-500 disabled:cursor-not-allowed font-medium transition"
        >
          {running ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Play size={16} />
          )}
          {running ? "Running…" : "Run Tests"}
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={saveDraft}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-medium transition"
          >
            <Save size={16} />
            Save
          </button>

          <button
            onClick={copyCode}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <Copy size={16} />
            Copy
          </button>
        </div>

        <button
          onClick={resetCode}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
        >
          <RotateCcw size={16} />
          Reset
        </button>

        {results && (
          <div className="space-y-2">
            <div className="text-sm font-medium">
              {runnableCount > 0
                ? `${passCount}/${runnableCount} test cases passed`
                : "Couldn't auto-run these test cases"}
            </div>

            {results.map((r, i) => (
              <ResultRow key={i} result={r} />
            ))}
          </div>
        )}

        <div className="text-xs text-gray-500 text-center">
          {language === "javascript"
            ? "Run executes your JavaScript against this problem's test cases, right in your browser."
            : "Run is available for JavaScript right now. Python, C++ and Java support is coming soon — you can still write, save, and manage your solutions."}
        </div>
      </div>
    </div>
  );
}
