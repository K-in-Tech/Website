"use client";

import { useState } from "react";
import { Wand2 } from "lucide-react";
import ToolShell from "../components/ToolShell";

const ANGLE_PRESETS = [0, 45, 90, 135, 180, 225, 270, 315];
const MIN_COLORS = 2;
const MAX_COLORS = 5;

function randomColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
      .toUpperCase()
  );
}

async function copyTextToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts that block the async Clipboard API.
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      return success;
    } catch {
      return false;
    }
  }
}

export default function GradientGeneratorPage() {
  // Static seed colors avoid a server/client hydration mismatch —
  // Math.random() must never run during the initial render.
  const [colors, setColors] = useState<string[]>(["#3B82F6", "#A855F7"]);
  const [type, setType] = useState<"linear" | "radial">("linear");
  const [angle, setAngle] = useState(90);
  const [shape, setShape] = useState<"circle" | "ellipse">("circle");
  const [copied, setCopied] = useState(false);

  const colorStops = colors.join(", ");

  const gradient =
    type === "linear"
      ? `linear-gradient(${angle}deg, ${colorStops})`
      : `radial-gradient(${shape} at center, ${colorStops})`;

  const cssCode = `background: ${gradient};`;

  const generateRandom = () => {
    setColors((prev) => prev.map(() => randomColor()));
    setAngle(ANGLE_PRESETS[Math.floor(Math.random() * ANGLE_PRESETS.length)]);
    setShape(Math.random() > 0.5 ? "circle" : "ellipse");
  };

  const updateColor = (index: number, value: string) => {
    setColors((prev) => prev.map((c, i) => (i === index ? value : c)));
  };

  const addColor = () => {
    if (colors.length >= MAX_COLORS) return;
    setColors((prev) => [...prev, randomColor()]);
  };

  const removeColor = (index: number) => {
    if (colors.length <= MIN_COLORS) return;
    setColors((prev) => prev.filter((_, i) => i !== index));
  };

  const copyCSS = async () => {
    const success = await copyTextToClipboard(cssCode);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <ToolShell
      icon={Wand2}
      title="Gradient Generator"
      category="Design"
      description="Create beautiful CSS linear and radial gradients for websites, apps, landing pages, and portfolios."
    >
      {/* Preview */}
      <div
        className="h-80 rounded-3xl border border-white/10"
        style={{ background: gradient }}
      />

      {/* Type toggle */}
      <div className="flex gap-3 mt-6">
        {(["linear", "radial"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-5 py-2 rounded-xl border transition capitalize ${
              type === t
                ? "bg-blue-500 border-blue-500"
                : "border-white/10 bg-white/[0.03] hover:border-blue-500/30 hover:bg-white/[0.05] text-gray-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-2 rounded-2xl border border-white/10 p-5 bg-white/[0.03]">
          <div className="flex items-center justify-between mb-3">
            <label className="text-gray-400">Colors</label>
            {colors.length < MAX_COLORS && (
              <button
                onClick={addColor}
                className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] text-gray-300 hover:border-blue-500/30 hover:bg-white/[0.08] transition"
              >
                + Add Color
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {colors.map((color, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-black/20 p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500">
                    Color {index + 1}
                  </span>
                  {colors.length > MIN_COLORS && (
                    <button
                      onClick={() => removeColor(index)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => updateColor(index, e.target.value)}
                  className="w-full h-12 bg-transparent"
                />
                <p className="mt-2 font-semibold text-sm">{color}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 p-5 bg-white/[0.03]">
          {type === "linear" ? (
            <>
              <label className="block mb-3 text-gray-400">
                Angle — {angle}°
              </label>
              <input
                type="range"
                min={0}
                max={360}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="flex flex-wrap gap-2 mt-4">
                {ANGLE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAngle(preset)}
                    className={`px-3 py-1 rounded-full text-xs border transition ${
                      angle === preset
                        ? "border-blue-500 bg-blue-500/20 text-blue-300"
                        : "border-white/10 bg-white/[0.04] text-gray-400 hover:border-blue-500/30"
                    }`}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <label className="block mb-3 text-gray-400">Shape</label>
              <select
                value={shape}
                onChange={(e) =>
                  setShape(e.target.value as "circle" | "ellipse")
                }
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="circle">Circle</option>
                <option value="ellipse">Ellipse</option>
              </select>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 mt-8">
        <button
          onClick={generateRandom}
          className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
        >
          Random Gradient
        </button>

        <button
          onClick={copyCSS}
          className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition"
        >
          {copied ? "Copied!" : "Copy CSS"}
        </button>
      </div>

      {/* CSS Output */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="font-bold text-lg mb-4">CSS Code</h2>
        <pre className="overflow-auto text-sm text-green-400 font-mono">
          {cssCode}
        </pre>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.03]">
          <h3 className="font-bold mb-2">CSS Ready</h3>
          <p className="text-gray-400 text-sm">
            Copy gradients directly into CSS, Tailwind, React, or Next.js
            projects.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.03]">
          <h3 className="font-bold mb-2">Linear &amp; Radial</h3>
          <p className="text-gray-400 text-sm">
            Switch between linear and radial gradients with up to five color
            stops.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.03]">
          <h3 className="font-bold mb-2">Developer Friendly</h3>
          <p className="text-gray-400 text-sm">
            No design tools needed. Generate and copy gradients instantly.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
