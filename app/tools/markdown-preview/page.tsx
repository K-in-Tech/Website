"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText, Check, Copy, Trash2 } from "lucide-react";
import ToolShell from "../components/ToolShell";

const DEFAULT_MARKDOWN = `# Welcome to K in Tech

## Markdown Preview Tool

Write markdown on the left and see the preview instantly.

### Features

- Live Preview
- Copy Markdown
- Clear Editor
- Developer Friendly

\`\`\`ts
function greet() {
  console.log("Hello K in Tech");
}
\`\`\`

> Build. Learn. Grow.
`;

export default function MarkdownPreviewPage() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Couldn't copy to clipboard. Your browser may be blocking clipboard access.");
    }
  };

  const clearMarkdown = () => {
    setMarkdown("");
    setError("");
  };

  return (
    <ToolShell
      icon={FileText}
      title="Markdown Preview"
      category="Frontend"
      description="Write Markdown and preview it instantly. Perfect for README files, blogs, documentation, and technical notes."
    >
      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <button
          onClick={copyMarkdown}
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
              Copy Markdown
            </>
          )}
        </button>

        <button
          onClick={clearMarkdown}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition"
        >
          <Trash2 size={16} />
          Clear
        </button>
      </div>

      {/* Editor + Preview */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-4">Markdown Editor</h2>

          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="w-full h-[600px] rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-sm resize-none outline-none focus:border-blue-500"
            placeholder="Write markdown..."
          />
        </div>

        {/* Preview */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-4">Live Preview</h2>

          <div className="prose prose-invert max-w-none min-h-[600px] break-words prose-headings:font-bold prose-a:text-blue-400 prose-code:text-blue-300 prose-pre:bg-black/40 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl prose-blockquote:border-white/20 prose-blockquote:text-gray-400">
            {markdown.trim() ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
            ) : (
              <p className="text-gray-500 italic">Nothing to preview yet — start typing.</p>
            )}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Live Rendering</h3>
          <p className="text-sm text-gray-400">Instantly preview markdown while typing.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">README Ready</h3>
          <p className="text-sm text-gray-400">
            Perfect for GitHub README files and project documentation.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Blog Writing</h3>
          <p className="text-sm text-gray-400">Draft technical blogs before publishing.</p>
        </div>
      </div>
    </ToolShell>
  );
}
