"use client";

import { useMemo, useState } from "react";
import { Contrast, Check, X } from "lucide-react";
import ToolShell from "../components/ToolShell";

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function normalizeHex(hex: string): string {
  const h = hex.trim();
  if (!HEX_RE.test(h)) return "";
  if (h.length === 4) {
    const r = h[1];
    const g = h[2];
    const b = h[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return h.toLowerCase();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return { r, g, b };
}

// sRGB -> linear channel, per the WCAG 2.x relative luminance spec.
function linearizeChannel(c: number): number {
  const cs = c / 255;
  return cs <= 0.03928 ? cs / 12.92 : Math.pow((cs + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string): number | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = linearizeChannel(rgb.r);
  const g = linearizeChannel(rgb.g);
  const b = linearizeChannel(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number | null {
  const lA = relativeLuminance(hexA);
  const lB = relativeLuminance(hexB);
  if (lA === null || lB === null) return null;
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

type RatingKey = "aaNormal" | "aaLarge" | "aaaNormal" | "aaaLarge";

const RATINGS: { key: RatingKey; label: string; threshold: number }[] = [
  { key: "aaNormal", label: "AA · Normal Text", threshold: 4.5 },
  { key: "aaLarge", label: "AA · Large Text", threshold: 3 },
  { key: "aaaNormal", label: "AAA · Normal Text", threshold: 7 },
  { key: "aaaLarge", label: "AAA · Large Text", threshold: 4.5 },
];

function ColorField({
  label,
  hex,
  onChange,
}: {
  label: string;
  hex: string;
  onChange: (hex: string) => void;
}) {
  const [draft, setDraft] = useState(hex);
  const valid = HEX_RE.test(draft);

  const commit = (value: string) => {
    setDraft(value);
    if (HEX_RE.test(value)) onChange(normalizeHex(value));
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
      <label className="text-sm text-gray-400">{label}</label>
      <div className="flex items-center gap-3 mt-3">
        <input
          type="color"
          value={normalizeHex(hex) || "#000000"}
          onChange={(e) => commit(e.target.value)}
          className="w-12 h-12 rounded-xl border border-white/10 bg-transparent cursor-pointer"
        />
        <input
          value={draft}
          onChange={(e) => commit(e.target.value)}
          placeholder="#000000"
          className={`flex-1 rounded-xl border bg-black/40 p-3 outline-none font-mono text-sm ${
            valid ? "border-white/10 focus:border-blue-500" : "border-red-500/50"
          }`}
        />
      </div>
      {!valid && (
        <p className="mt-2 text-xs text-red-400">Enter a valid hex color, e.g. #1a2b3c</p>
      )}
    </div>
  );
}

export default function ContrastCheckerPage() {
  const [textColor, setTextColor] = useState("#ffffff");
  const [bgColor, setBgColor] = useState("#000000");

  const ratio = useMemo(() => contrastRatio(textColor, bgColor), [textColor, bgColor]);
  const ratioLabel = ratio ? `${ratio.toFixed(2)}:1` : "—";

  const passes = useMemo(() => {
    if (!ratio) return null;
    return {
      aaNormal: ratio >= 4.5,
      aaLarge: ratio >= 3,
      aaaNormal: ratio >= 7,
      aaaLarge: ratio >= 4.5,
    };
  }, [ratio]);

  return (
    <ToolShell
      icon={Contrast}
      title="Color Contrast Checker"
      category="Design"
      description="Check the WCAG contrast ratio between text and background colors to make sure your design is accessible and readable."
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-4">
          <ColorField label="Text Color" hex={textColor} onChange={setTextColor} />
          <ColorField label="Background Color" hex={bgColor} onChange={setBgColor} />
        </div>

        {/* Live preview */}
        <div
          className="mt-6 rounded-3xl border border-white/10 p-10 text-center"
          style={{ backgroundColor: normalizeHex(bgColor) || "#000000" }}
        >
          <p
            className="text-2xl font-bold"
            style={{ color: normalizeHex(textColor) || "#ffffff" }}
          >
            The quick brown fox jumps over the lazy dog
          </p>
          <p
            className="mt-2 text-sm"
            style={{ color: normalizeHex(textColor) || "#ffffff" }}
          >
            Sample text at this size and these colors
          </p>
        </div>

        {/* Ratio */}
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7 text-center">
          <p className="text-sm text-gray-400">Contrast Ratio</p>
          <p className="mt-2 text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {ratioLabel}
          </p>
        </div>

        {/* Pass/fail badges */}
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {RATINGS.map((r) => {
            const pass = passes ? passes[r.key] : false;
            return (
              <div
                key={r.key}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold">{r.label}</p>
                  <p className="text-xs text-gray-500 mt-1">Requires {r.threshold}:1</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${
                    pass
                      ? "border-green-500/30 bg-green-500/10 text-green-400"
                      : "border-red-500/30 bg-red-500/10 text-red-400"
                  }`}
                >
                  {pass ? <Check size={14} /> : <X size={14} />}
                  {pass ? "Pass" : "Fail"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}
