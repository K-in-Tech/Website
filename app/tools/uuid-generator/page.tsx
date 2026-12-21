"use client";

import { useState } from "react";
import { Braces } from "lucide-react";
import ToolShell from "../components/ToolShell";

function generateUUIDv4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  // Manual fallback for environments without crypto.randomUUID
  const bytes = new Uint8Array(16);

  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }

  // Set version (4) and variant (10xx) bits per RFC 4122
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0"));

  return (
    `${hex[0]}${hex[1]}${hex[2]}${hex[3]}-` +
    `${hex[4]}${hex[5]}-` +
    `${hex[6]}${hex[7]}-` +
    `${hex[8]}${hex[9]}-` +
    `${hex[10]}${hex[11]}${hex[12]}${hex[13]}${hex[14]}${hex[15]}`
  );
}

const MIN_COUNT = 1;
const MAX_COUNT = 100;

export default function UUIDGeneratorPage() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const flashCopiedIndex = (index: number) => {
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex((current) => (current === index ? null : current)), 1500);
  };

  const flashCopiedAll = () => {
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  };

  const handleCountChange = (value: string) => {
    const parsed = Number(value);
    setCount(Number.isNaN(parsed) ? 0 : parsed);
  };

  const generateUUIDs = () => {
    if (!Number.isInteger(count) || count < MIN_COUNT || count > MAX_COUNT) {
      setError(`Please enter a whole number between ${MIN_COUNT} and ${MAX_COUNT}.`);
      setUuids([]);
      return;
    }

    setError(null);

    const generated = Array.from({ length: count }, () => generateUUIDv4());

    setUuids(generated);
  };

  const copyUUID = async (uuid: string, index: number) => {
    try {
      await navigator.clipboard.writeText(uuid);
      flashCopiedIndex(index);
    } catch {
      setError("Couldn't copy to clipboard. Please copy it manually.");
    }
  };

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(uuids.join("\n"));
      flashCopiedAll();
    } catch {
      setError("Couldn't copy to clipboard. Please copy it manually.");
    }
  };

  const downloadTXT = () => {
    const blob = new Blob([uuids.join("\n")], { type: "text/plain" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "uuids.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <ToolShell
      icon={Braces}
      title="UUID Generator"
      category="Developer"
      description="Generate secure UUID v4 identifiers instantly for databases, APIs, applications, and distributed systems."
    >
      {/* Controls */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="w-full md:w-auto">
            <label className="text-sm text-gray-400">Number of UUIDs</label>

            <input
              type="number"
              min={MIN_COUNT}
              max={MAX_COUNT}
              value={count}
              onChange={(e) => handleCountChange(e.target.value)}
              className="mt-2 w-full md:w-40 px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={generateUUIDs}
            className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
          >
            Generate UUIDs
          </button>

          {uuids.length > 0 && (
            <>
              <button
                onClick={copyAll}
                className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition"
              >
                {copiedAll ? "Copied!" : "Copy All"}
              </button>

              <button
                onClick={downloadTXT}
                className="px-6 py-3 rounded-xl border border-green-500/30 text-green-400 hover:bg-green-500/10 transition"
              >
                Download TXT
              </button>
            </>
          )}
        </div>

        {error && (
          <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}
      </div>

      {/* UUID List */}
      <div className="mt-8 space-y-4">
        {uuids.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-gray-500">
            Click &quot;Generate UUIDs&quot; to create secure identifiers.
          </div>
        ) : (
          uuids.map((uuid, index) => (
            <div
              key={`${uuid}-${index}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs text-gray-500 mb-1">UUID #{index + 1}</p>

                <code className="break-all text-blue-400">{uuid}</code>
              </div>

              <button
                onClick={() => copyUUID(uuid, index)}
                className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition shrink-0"
              >
                {copiedIndex === index ? "Copied!" : "Copy"}
              </button>
            </div>
          ))
        )}
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">UUID v4</h3>

          <p className="text-sm text-gray-400">
            Generated using cryptographically secure random values.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Database IDs</h3>

          <p className="text-sm text-gray-400">
            Perfect for records, APIs, microservices, and distributed systems.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Bulk Generation</h3>

          <p className="text-sm text-gray-400">
            Generate up to 100 UUIDs at once and export them instantly.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
