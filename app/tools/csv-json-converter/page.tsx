"use client";

import { useMemo, useState } from "react";
import { FileSpreadsheet } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Mode = "csv-to-json" | "json-to-csv";

/**
 * Parses CSV text into an array of row-arrays, correctly handling:
 * - quoted fields containing commas
 * - escaped quotes ("") inside quoted fields
 * - quoted fields containing newlines
 * - CRLF / LF line endings
 */
function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  let i = 0;
  const len = input.length;

  while (i < len) {
    const char = input[i];

    if (inQuotes) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i++;
        continue;
      }
      field += char;
      i++;
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      i++;
      continue;
    }

    if (char === ",") {
      row.push(field);
      field = "";
      i++;
      continue;
    }

    if (char === "\r") {
      i++;
      continue;
    }

    if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i++;
      continue;
    }

    field += char;
    i++;
  }

  // Push the trailing field/row if the input didn't end with a newline.
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => !(r.length === 1 && r[0] === ""));
}

function csvToJson(input: string): string {
  const rows = parseCsv(input);
  if (rows.length === 0) {
    throw new Error("No rows found in CSV input.");
  }

  const [headers, ...dataRows] = rows;
  if (headers.length === 0 || headers.every((h) => h === "")) {
    throw new Error("Could not determine headers from the first row.");
  }

  const objects = dataRows.map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = r[idx] ?? "";
    });
    return obj;
  });

  return JSON.stringify(objects, null, 2);
}

function csvField(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function jsonToCsv(input: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch {
    throw new Error("Invalid JSON input.");
  }

  if (!Array.isArray(parsed)) {
    throw new Error("JSON input must be an array of objects.");
  }
  if (parsed.length === 0) {
    throw new Error("JSON array is empty — nothing to convert.");
  }
  if (!parsed.every((item) => typeof item === "object" && item !== null && !Array.isArray(item))) {
    throw new Error("Every item in the array must be a flat object.");
  }

  const objects = parsed as Record<string, unknown>[];

  const headerSet = new Set<string>();
  objects.forEach((obj) => Object.keys(obj).forEach((k) => headerSet.add(k)));
  const headers = Array.from(headerSet);

  const lines = [headers.map(csvField).join(",")];
  objects.forEach((obj) => {
    lines.push(headers.map((h) => csvField(obj[h])).join(","));
  });

  return lines.join("\n");
}

export default function CsvJsonConverterPage() {
  const [mode, setMode] = useState<Mode>("csv-to-json");
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const { output, error } = useMemo(() => {
    if (!input.trim()) {
      return { output: "", error: "" };
    }
    try {
      const result =
        mode === "csv-to-json" ? csvToJson(input) : jsonToCsv(input);
      return { output: result, error: "" };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Conversion failed." };
    }
  }, [input, mode]);

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadOutput = () => {
    if (!output) return;
    const ext = mode === "csv-to-json" ? "json" : "csv";
    const mime = mode === "csv-to-json" ? "application/json" : "text/csv";
    const blob = new Blob([output], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `converted.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    setInput("");
  };

  return (
    <ToolShell
      icon={FileSpreadsheet}
      title="CSV ⇄ JSON Converter"
      category="Developer"
      description="Convert between CSV and JSON formats instantly, with correct handling of quoted fields, commas, and escaped quotes."
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => switchMode("csv-to-json")}
            className={`flex-1 rounded-xl px-5 py-3 transition font-medium ${
              mode === "csv-to-json"
                ? "bg-blue-500 hover:bg-blue-600"
                : "border border-white/10 bg-white/[0.03] text-gray-400 hover:bg-white/[0.05]"
            }`}
          >
            CSV to JSON
          </button>
          <button
            onClick={() => switchMode("json-to-csv")}
            className={`flex-1 rounded-xl px-5 py-3 transition font-medium ${
              mode === "json-to-csv"
                ? "bg-blue-500 hover:bg-blue-600"
                : "border border-white/10 bg-white/[0.03] text-gray-400 hover:bg-white/[0.05]"
            }`}
          >
            JSON to CSV
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <label className="text-sm text-gray-400">
              {mode === "csv-to-json" ? "CSV Input" : "JSON Input"}
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === "csv-to-json"
                  ? 'name,age,city\n"Doe, John",30,"New York"'
                  : '[\n  { "name": "John", "age": 30 }\n]'
              }
              rows={16}
              className="w-full mt-3 rounded-2xl border border-white/10 bg-black/40 p-4 outline-none focus:border-blue-500 font-mono text-sm resize-y"
            />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">
                {mode === "csv-to-json" ? "JSON Output" : "CSV Output"}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={copyOutput}
                  disabled={!output}
                  className="relative px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition disabled:opacity-50 text-sm"
                >
                  {copied ? "Copied!" : "Copy Output"}
                </button>
                <button
                  onClick={downloadOutput}
                  disabled={!output}
                  className="px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 transition disabled:opacity-50 text-sm"
                >
                  Download File
                </button>
              </div>
            </div>

            {error ? (
              <div className="mt-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 text-sm">
                {error}
              </div>
            ) : (
              <textarea
                value={output}
                readOnly
                placeholder="Output will appear here..."
                rows={16}
                className="w-full mt-3 rounded-2xl border border-white/10 bg-black/40 p-4 outline-none font-mono text-sm resize-y"
              />
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <InfoCard
            title="Quoted Fields"
            text='Correctly parses quoted CSV fields containing commas, newlines, and escaped quotes (e.g. "a, b" and "").'
          />
          <InfoCard
            title="Union of Keys"
            text="When converting JSON to CSV, the header row is built from the union of keys across all objects, so missing fields are left blank."
          />
          <InfoCard
            title="Client-Side Only"
            text="All conversion happens locally in your browser — nothing is uploaded to a server."
          />
        </div>
      </div>
    </ToolShell>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}
