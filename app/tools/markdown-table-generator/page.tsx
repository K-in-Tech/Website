"use client";

import { useState } from "react";
import { Table2, Check, Copy, Plus, Trash2 } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Align = "left" | "center" | "right";

const DEFAULT_HEADERS = ["Column 1", "Column 2", "Column 3"];
const DEFAULT_ALIGNMENTS: Align[] = ["left", "left", "left"];
const DEFAULT_ROWS: string[][] = [
  ["", "", ""],
  ["", "", ""],
];

/** Escapes literal `|` characters (and newlines) inside a cell so the output stays valid GFM. */
function escapeCell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function separatorFor(align: Align): string {
  if (align === "center") return ":---:";
  if (align === "right") return "---:";
  return ":---";
}

function buildMarkdown(headers: string[], alignments: Align[], rows: string[][]): string {
  const headerLine = `| ${headers.map((h) => escapeCell(h)).join(" | ")} |`;
  const separatorLine = `| ${alignments.map(separatorFor).join(" | ")} |`;
  const bodyLines = rows.map((row) => `| ${row.map((c) => escapeCell(c)).join(" | ")} |`);
  return [headerLine, separatorLine, ...bodyLines].join("\n");
}

export default function MarkdownTableGeneratorPage() {
  const [headers, setHeaders] = useState<string[]>(DEFAULT_HEADERS);
  const [alignments, setAlignments] = useState<Align[]>(DEFAULT_ALIGNMENTS);
  const [rows, setRows] = useState<string[][]>(DEFAULT_ROWS);
  const [copied, setCopied] = useState(false);

  const columnCount = headers.length;

  const updateHeader = (colIndex: number, value: string) => {
    setHeaders((prev) => prev.map((h, i) => (i === colIndex ? value : h)));
  };

  const updateAlignment = (colIndex: number, value: Align) => {
    setAlignments((prev) => prev.map((a, i) => (i === colIndex ? value : a)));
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    setRows((prev) =>
      prev.map((row, r) => (r === rowIndex ? row.map((c, c2) => (c2 === colIndex ? value : c)) : row))
    );
  };

  const addColumn = () => {
    setHeaders((prev) => [...prev, `Column ${prev.length + 1}`]);
    setAlignments((prev) => [...prev, "left"]);
    setRows((prev) => prev.map((row) => [...row, ""]));
  };

  const removeColumn = (colIndex: number) => {
    if (columnCount <= 1) return;
    setHeaders((prev) => prev.filter((_, i) => i !== colIndex));
    setAlignments((prev) => prev.filter((_, i) => i !== colIndex));
    setRows((prev) => prev.map((row) => row.filter((_, i) => i !== colIndex)));
  };

  const addRow = () => {
    setRows((prev) => [...prev, Array(columnCount).fill("")]);
  };

  const removeRow = (rowIndex: number) => {
    setRows((prev) => prev.filter((_, i) => i !== rowIndex));
  };

  const markdown = buildMarkdown(headers, alignments, rows);

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ToolShell
      icon={Table2}
      title="Markdown Table Generator"
      category="Developer"
      description="Build a table visually — set columns, rows, and per-column alignment — and get clean GitHub-Flavored Markdown out instantly."
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <span className="inline-flex px-3 py-1 rounded-full text-xs border border-white/10 bg-white/[0.04] text-gray-400">
          {columnCount} column{columnCount === 1 ? "" : "s"} · {rows.length} row{rows.length === 1 ? "" : "s"}
        </span>

        <div className="flex gap-3">
          <button
            onClick={addColumn}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-500 hover:bg-purple-600 transition px-4 py-2 text-sm"
          >
            <Plus size={14} />
            Add Column
          </button>
          <button
            onClick={addRow}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition px-4 py-2 text-sm"
          >
            <Plus size={14} />
            Add Row
          </button>
        </div>
      </div>

      {/* Visual grid editor */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 overflow-x-auto">
        <table className="w-full border-separate border-spacing-2">
          <thead>
            <tr>
              {headers.map((header, colIndex) => (
                <th key={colIndex} className="text-left align-top min-w-[160px]">
                  <div className="flex flex-col gap-2">
                    <input
                      value={header}
                      onChange={(e) => updateHeader(colIndex, e.target.value)}
                      placeholder={`Column ${colIndex + 1}`}
                      className="w-full rounded-xl border border-white/10 bg-black/40 p-2.5 text-sm font-semibold outline-none focus:border-blue-500"
                    />

                    <select
                      value={alignments[colIndex]}
                      onChange={(e) => updateAlignment(colIndex, e.target.value as Align)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 p-2 text-xs text-gray-300 outline-none focus:border-blue-500"
                    >
                      <option value="left">Align left</option>
                      <option value="center">Align center</option>
                      <option value="right">Align right</option>
                    </select>

                    <button
                      onClick={() => removeColumn(colIndex)}
                      disabled={columnCount <= 1}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition py-1.5 text-xs disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Trash2 size={12} />
                      Remove
                    </button>
                  </div>
                </th>
              ))}
              <th />
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <td key={colIndex} className="align-top">
                    <input
                      value={cell}
                      onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                      placeholder="..."
                      className="w-full rounded-xl border border-white/10 bg-black/40 p-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </td>
                ))}
                <td className="align-top">
                  <button
                    onClick={() => removeRow(rowIndex)}
                    className="inline-flex items-center justify-center rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition p-2.5"
                    aria-label={`Remove row ${rowIndex + 1}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && (
          <p className="text-gray-400 text-sm mt-4">
            No rows yet — click &ldquo;Add Row&rdquo; to start adding data.
          </p>
        )}
      </div>

      {/* Markdown output */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg">Markdown Output</h2>

          <button
            onClick={copyMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-sm rounded-lg border border-white/10 hover:bg-white/5 transition"
          >
            {copied ? (
              <>
                <Check size={14} className="text-green-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy Markdown
              </>
            )}
          </button>
        </div>

        <pre className="w-full overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-sm text-blue-400 whitespace-pre">
          {markdown}
        </pre>
      </div>
    </ToolShell>
  );
}
