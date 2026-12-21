"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Mode = "component" | "full";

export default function UrlEncoderPage() {
  const [input, setInput] = useState("");
  const [encoded, setEncoded] = useState("");
  const [decoded, setDecoded] = useState("");
  const [mode, setMode] = useState<Mode>("component");
  const [error, setError] = useState("");
  const [copiedField, setCopiedField] = useState<"encoded" | "decoded" | null>(null);

  const handleEncode = () => {
    try {
      const result = mode === "component" ? encodeURIComponent(input) : encodeURI(input);
      setEncoded(result);
      setDecoded("");
      setError("");
    } catch {
      setError("Could not encode this input.");
    }
  };

  const handleDecode = () => {
    try {
      const result = mode === "component" ? decodeURIComponent(input) : decodeURI(input);
      setDecoded(result);
      setEncoded("");
      setError("");
    } catch {
      setError(
        "Malformed percent-encoding: the input contains an invalid or incomplete %XX sequence and cannot be decoded."
      );
    }
  };

  const copyText = async (text: string, field: "encoded" | "decoded") => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField((current) => (current === field ? null : current)), 1500);
  };

  const clearAll = () => {
    setInput("");
    setEncoded("");
    setDecoded("");
    setError("");
  };

  return (
    <ToolShell
      icon={Link2}
      title="URL Encoder"
      category="Developer"
      description="Encode URLs safely for web applications and decode encoded URLs instantly."
    >
      <div className="max-w-6xl mx-auto">
        {/* Input */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <label className="block text-sm text-gray-400">Input Text or URL</label>

            <div className="inline-flex rounded-xl border border-white/10 bg-black/40 p-1 text-sm">
              <button
                onClick={() => setMode("component")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  mode === "component" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Encode Component
              </button>
              <button
                onClick={() => setMode("full")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  mode === "full" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Encode Full URI
              </button>
            </div>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="https://example.com/search?q=hello world"
            className="w-full h-44 rounded-2xl bg-black border border-white/10 p-4 resize-none outline-none focus:border-blue-500 font-mono text-sm"
          />

          <p className="mt-2 text-xs text-gray-500">
            {mode === "component"
              ? "Encode Component escapes every special character (?, &, /, :, =) — use it for a single query value."
              : "Encode Full URI leaves URL structure characters (:, /, ?, &, =, #) intact — use it for a whole URL."}
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              onClick={handleEncode}
              className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition font-medium"
            >
              Encode
            </button>

            <button
              onClick={handleDecode}
              className="px-5 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition font-medium"
            >
              Decode
            </button>

            <button
              onClick={clearAll}
              className="px-5 py-3 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition"
            >
              Clear
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Results */}
        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          {/* Encoded */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Encoded Output</h2>

              <button
                onClick={() => copyText(encoded, "encoded")}
                disabled={!encoded}
                className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-50 transition"
              >
                {copiedField === "encoded" ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black p-4 min-h-[220px] break-all font-mono text-sm text-blue-400">
              {encoded || "Encoded URL will appear here"}
            </div>
          </div>

          {/* Decoded */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Decoded Output</h2>

              <button
                onClick={() => copyText(decoded, "decoded")}
                disabled={!decoded}
                className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-50 transition"
              >
                {copiedField === "decoded" ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black p-4 min-h-[220px] break-all font-mono text-sm text-green-400">
              {decoded || "Decoded URL will appear here"}
            </div>
          </div>
        </div>

        {/* Examples */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold mb-6">Common Examples</h2>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/10 p-5">
              <p className="text-sm text-gray-500 mb-2">Original URL</p>
              <code className="text-blue-400 break-all">
                https://example.com/search?q=hello world
              </code>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <p className="text-sm text-gray-500 mb-2">Encoded (Component)</p>
              <code className="text-green-400 break-all">
                https%3A%2F%2Fexample.com%2Fsearch%3Fq%3Dhello%20world
              </code>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <p className="text-sm text-gray-500 mb-2">Original URL</p>
              <code className="text-blue-400 break-all">
                https://example.com/search?q=hello world
              </code>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <p className="text-sm text-gray-500 mb-2">Encoded (Full URI)</p>
              <code className="text-green-400 break-all">
                https://example.com/search?q=hello%20world
              </code>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">Safe URLs</h3>
            <p className="text-sm text-gray-400">
              Convert special characters into a URL-safe format.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">Query Parameters</h3>
            <p className="text-sm text-gray-400">
              Encode search queries and API request parameters correctly.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">Instant Decode</h3>
            <p className="text-sm text-gray-400">
              Read encoded URLs in a human friendly format, with clear errors
              on malformed input instead of a crash.
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
