"use client";

import { useMemo, useState } from "react";
import { Terminal, Check, Copy, Download } from "lucide-react";
import ToolShell from "../components/ToolShell";

const LANGUAGES = [
  "typescript",
  "javascript",
  "python",
  "java",
  "cpp",
  "c",
  "go",
  "rust",
  "php",
  "html",
  "css",
  "sql",
] as const;

type Language = (typeof LANGUAGES)[number];

const EXTENSIONS: Record<Language, string> = {
  typescript: "ts",
  javascript: "js",
  python: "py",
  java: "java",
  cpp: "cpp",
  c: "c",
  go: "go",
  rust: "rs",
  php: "php",
  html: "html",
  css: "css",
  sql: "sql",
};

const KEYWORDS: Record<Language, string[]> = {
  typescript: [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "class", "interface", "type", "import", "export", "extends", "implements",
    "new", "this", "async", "await", "try", "catch", "finally", "throw",
    "switch", "case", "break", "continue", "default", "public", "private",
    "protected", "readonly", "enum", "void", "null", "undefined", "true", "false",
  ],
  javascript: [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "class", "import", "export", "extends", "new", "this", "async", "await",
    "try", "catch", "finally", "throw", "switch", "case", "break", "continue",
    "default", "null", "undefined", "true", "false",
  ],
  python: [
    "def", "return", "if", "elif", "else", "for", "while", "class", "import",
    "from", "as", "try", "except", "finally", "with", "lambda", "None", "True",
    "False", "and", "or", "not", "in", "is", "pass", "break", "continue",
    "yield", "global", "nonlocal", "raise", "async", "await",
  ],
  java: [
    "public", "private", "protected", "class", "interface", "extends",
    "implements", "static", "final", "void", "new", "return", "if", "else",
    "for", "while", "try", "catch", "finally", "throw", "throws", "switch",
    "case", "break", "continue", "default", "import", "package", "this",
    "null", "true", "false",
  ],
  cpp: [
    "int", "float", "double", "char", "bool", "void", "class", "struct",
    "public", "private", "protected", "new", "delete", "return", "if", "else",
    "for", "while", "do", "switch", "case", "break", "continue", "default",
    "namespace", "using", "template", "typename", "const", "static", "include",
    "nullptr", "true", "false",
  ],
  c: [
    "int", "float", "double", "char", "void", "struct", "return", "if", "else",
    "for", "while", "do", "switch", "case", "break", "continue", "default",
    "const", "static", "include", "typedef", "sizeof", "NULL",
  ],
  go: [
    "func", "package", "import", "return", "if", "else", "for", "range",
    "switch", "case", "break", "continue", "default", "var", "const", "type",
    "struct", "interface", "map", "chan", "go", "defer", "nil", "true", "false",
  ],
  rust: [
    "fn", "let", "mut", "return", "if", "else", "for", "while", "loop",
    "match", "struct", "enum", "impl", "trait", "pub", "use", "mod", "const",
    "static", "true", "false", "Some", "None", "Ok", "Err",
  ],
  php: [
    "function", "return", "if", "else", "elseif", "for", "foreach", "while",
    "class", "public", "private", "protected", "new", "echo", "require",
    "include", "namespace", "use", "try", "catch", "finally", "throw", "null",
    "true", "false",
  ],
  html: [],
  css: [],
  sql: [
    "SELECT", "FROM", "WHERE", "INSERT", "INTO", "UPDATE", "DELETE", "JOIN",
    "LEFT", "RIGHT", "INNER", "OUTER", "ON", "GROUP", "BY", "ORDER", "HAVING",
    "AS", "AND", "OR", "NOT", "NULL", "VALUES", "CREATE", "TABLE", "ALTER",
    "DROP", "PRIMARY", "KEY", "FOREIGN", "DISTINCT", "LIMIT",
  ],
};

const escapeHtml = (str: string) =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Simple regex-based syntax highlighter — escapes first, then wraps tokens
 * in colored spans. Since all markup comes from our own template strings
 * (never from the raw, un-escaped user code), this is safe to render with
 * dangerouslySetInnerHTML. */
function highlight(code: string, language: Language): string {
  const escaped = escapeHtml(code);
  const keywords = KEYWORDS[language];

  const commentPattern =
    language === "python"
      ? "#.*"
      : language === "sql"
        ? "--.*"
        : "//.*|/\\*[\\s\\S]*?\\*/";
  const stringPattern =
    "\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`";
  const numberPattern = "\\b\\d+(?:\\.\\d+)?\\b";
  const keywordPattern = keywords.length ? `\\b(?:${keywords.join("|")})\\b` : "";

  const parts = [commentPattern, stringPattern, numberPattern, keywordPattern].filter(Boolean);
  if (parts.length === 0) return escaped;

  const master = new RegExp(parts.join("|"), "g");
  const isComment = new RegExp(`^(?:${commentPattern})$`);
  const isString = new RegExp(`^(?:${stringPattern})$`);
  const isNumber = new RegExp(`^(?:${numberPattern})$`);

  return escaped.replace(master, (match) => {
    if (isComment.test(match)) return `<span class="text-gray-500 italic">${match}</span>`;
    if (isString.test(match)) return `<span class="text-green-400">${match}</span>`;
    if (isNumber.test(match)) return `<span class="text-orange-400">${match}</span>`;
    return `<span class="text-purple-400 font-semibold">${match}</span>`;
  });
}

const sampleFor = (language: Language) =>
  ({
    typescript: `function greet(name: string) {\n  return \`Hello \${name}\`;\n}`,
    javascript: `function greet(name) {\n  return \`Hello \${name}\`;\n}`,
    python: `def greet(name):\n    return f"Hello {name}"`,
    java: `public String greet(String name) {\n    return "Hello " + name;\n}`,
    cpp: `#include <string>\n\nstd::string greet(std::string name) {\n    return "Hello " + name;\n}`,
    c: `#include <stdio.h>\n\nvoid greet(char *name) {\n    printf("Hello %s", name);\n}`,
    go: `func greet(name string) string {\n    return "Hello " + name\n}`,
    rust: `fn greet(name: &str) -> String {\n    format!("Hello {}", name)\n}`,
    php: `function greet($name) {\n    return "Hello " . $name;\n}`,
    html: `<div class="greeting">\n  <!-- say hello -->\n  Hello, world!\n</div>`,
    css: `.greeting {\n  /* main accent color */\n  color: #3b82f6;\n}`,
    sql: `SELECT name\nFROM users\nWHERE active = 1;`,
  })[language];

export default function CodeSnippetGeneratorPage() {
  const [title, setTitle] = useState("example.ts");
  const [language, setLanguage] = useState<Language>("typescript");
  const [code, setCode] = useState(sampleFor("typescript"));
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const highlighted = useMemo(() => highlight(code, language), [code, language]);

  const handleLanguageChange = (next: Language) => {
    setLanguage(next);
    // keep the filename's extension in sync with the selected language,
    // but only when it still matches the previous language's extension
    // (so a custom filename the user typed isn't clobbered)
    setTitle((current) => {
      const dot = current.lastIndexOf(".");
      const base = dot === -1 ? current : current.slice(0, dot);
      const ext = dot === -1 ? "" : current.slice(dot + 1);
      const wasDefaultExt = Object.values(EXTENSIONS).includes(ext) || ext === "";
      return wasDefaultExt ? `${base || "snippet"}.${EXTENSIONS[next]}` : current;
    });
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Couldn't copy to clipboard. Your browser may be blocking clipboard access.");
    }
  };

  const downloadSnippet = () => {
    if (!code.trim()) {
      setError("There's no code to download yet — write something in the editor first.");
      return;
    }

    const hasExtension = /\.[a-z0-9]+$/i.test(title);
    const filename = title.trim()
      ? hasExtension
        ? title.trim()
        : `${title.trim()}.${EXTENSIONS[language]}`
      : `snippet.${EXTENSIONS[language]}`;

    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
    setError("");
  };

  return (
    <ToolShell
      icon={Terminal}
      title="Code Snippet Generator"
      category="Developer"
      description="Create, preview, copy, and export beautiful code snippets for blogs, portfolios, and social media."
    >
      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Editor */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-5">Editor</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">File Name</label>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Language</label>

              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as Language)}
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-blue-500"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Code</label>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-[400px] rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-sm outline-none resize-none focus:border-blue-500"
                spellCheck={false}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={copyCode}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
              >
                {copied ? (
                  <>
                    <Check size={16} />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Copy Code
                  </>
                )}
              </button>

              <button
                onClick={downloadSnippet}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition"
              >
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 bg-black/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            <div className="text-sm text-gray-400">{title || "snippet"}</div>

            <div className="text-xs text-blue-400">{language}</div>
          </div>

          <pre className="overflow-auto p-6 h-[560px] text-sm">
            <code
              className="font-mono whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: highlighted || "" }}
            />
          </pre>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Multiple Languages</h3>
          <p className="text-gray-400 text-sm">
            Generate highlighted snippets for JavaScript, TypeScript, Python, Java,
            C++, Go, Rust, and more.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Copy & Export</h3>
          <p className="text-gray-400 text-sm">
            Instantly copy code or download it as a correctly named file.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Portfolio Ready</h3>
          <p className="text-gray-400 text-sm">
            Perfect for blogs, documentation, social posts, and developer portfolios.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
