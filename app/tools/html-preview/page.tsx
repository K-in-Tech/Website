"use client";

import { useState } from "react";
import { Globe } from "lucide-react";
import ToolShell from "../components/ToolShell";

const starterHtml = `<!DOCTYPE html>
<html>
<head>
  <title>K in Tech</title>
</head>
<body>
  <h1>Hello Developers 🚀</h1>
  <p>Start editing HTML here...</p>
</body>
</html>`;

export default function HtmlPreviewPage() {
  const [html, setHtml] = useState(starterHtml);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const copyHtml = async () => {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Could not copy to the clipboard.");
    }
  };

  const downloadHtml = () => {
    try {
      setError("");
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "index.html";
      a.click();

      URL.revokeObjectURL(url);
    } catch {
      setError("Could not download the file.");
    }
  };

  const openFullscreen = () => {
    try {
      setError("");
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const win = window.open(url, "_blank", "noopener,noreferrer");

      if (!win) {
        setError("Your browser blocked the popup — allow popups for this site to preview fullscreen.");
        URL.revokeObjectURL(url);
        return;
      }

      // Release the object URL once the new tab has had a chance to load it.
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      setError("Could not open the fullscreen preview.");
    }
  };

  return (
    <ToolShell
      icon={Globe}
      title="HTML Preview"
      category="Frontend"
      description="Write HTML and instantly see the rendered output, safely sandboxed in an isolated frame."
    >
      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={copyHtml}
          className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
        >
          {copied ? "Copied!" : "Copy HTML"}
        </button>

        <button
          onClick={downloadHtml}
          className="px-5 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition"
        >
          Download HTML
        </button>

        <button
          onClick={openFullscreen}
          className="px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition"
        >
          Fullscreen Preview
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      {/* Editor + Preview */}
      <div className="grid xl:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="border-b border-white/10 px-5 py-4 flex items-center justify-between">
            <h2 className="font-bold">HTML Editor</h2>
            <span className="text-xs text-gray-500">Live Editing</span>
          </div>

          <textarea
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            spellCheck={false}
            className="w-full h-[700px] bg-black text-green-400 p-5 font-mono text-sm outline-none resize-none"
          />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="border-b border-white/10 px-5 py-4 flex items-center justify-between">
            <h2 className="font-bold">Live Preview</h2>
            <span className="text-xs text-gray-500">Sandboxed Output</span>
          </div>

          <iframe
            title="HTML Preview"
            srcDoc={html}
            className="w-full h-[700px] bg-white"
            sandbox="allow-scripts"
          />
        </div>
      </div>

      {/* Tips */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Instant Rendering</h3>
          <p className="text-sm text-gray-400">
            Changes appear immediately in the preview window.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Sandboxed &amp; Safe</h3>
          <p className="text-sm text-gray-400">
            The preview renders in an isolated iframe with a restricted
            sandbox, so it can never reach or affect this page.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Export Files</h3>
          <p className="text-sm text-gray-400">
            Download your work as a ready-to-use HTML file.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
