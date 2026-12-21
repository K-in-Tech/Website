"use client";

import { useState } from "react";
import { Palette } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Scheme = "random" | "monochromatic" | "analogous" | "complementary" | "triadic";

const SCHEME_LABELS: Record<Exclude<Scheme, "random">, string> = {
  monochromatic: "Monochromatic",
  analogous: "Analogous",
  complementary: "Complementary",
  triadic: "Triadic",
};

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function hslToHex(h: number, s: number, l: number) {
  const sat = s / 100;
  const light = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sat * Math.min(light, 1 - light);
  const f = (n: number) =>
    light - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x: number) =>
    Math.round(255 * x).toString(16).padStart(2, "0");

  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`.toUpperCase();
}

function buildPalette(scheme: Exclude<Scheme, "random">, baseHue: number): string[] {
  const hue = (h: number) => ((h % 360) + 360) % 360;

  switch (scheme) {
    case "monochromatic":
      return [85, 68, 52, 36, 20].map((l) => hslToHex(baseHue, 55, l));

    case "analogous":
      return [-40, -20, 0, 20, 40].map((d) =>
        hslToHex(hue(baseHue + d), 62, 55)
      );

    case "complementary": {
      const comp = hue(baseHue + 180);
      return [
        hslToHex(baseHue, 65, 72),
        hslToHex(baseHue, 70, 50),
        hslToHex(baseHue, 75, 30),
        hslToHex(comp, 70, 50),
        hslToHex(comp, 65, 72),
      ];
    }

    case "triadic": {
      const h2 = hue(baseHue + 120);
      const h3 = hue(baseHue + 240);
      return [
        hslToHex(baseHue, 65, 60),
        hslToHex(baseHue, 65, 35),
        hslToHex(h2, 65, 55),
        hslToHex(h3, 65, 55),
        hslToHex(h3, 65, 32),
      ];
    }
  }
}

const SCHEMES: Exclude<Scheme, "random">[] = [
  "monochromatic",
  "analogous",
  "complementary",
  "triadic",
];

function pickRandomScheme(): Exclude<Scheme, "random"> {
  return SCHEMES[randomInt(0, SCHEMES.length - 1)];
}

export default function ColorPalettePage() {
  const [scheme, setScheme] = useState<Scheme>("random");
  const [activeScheme, setActiveScheme] = useState<Exclude<Scheme, "random">>(
    "analogous"
  );
  const [colors, setColors] = useState<string[]>(() => {
    const initial = pickRandomScheme();
    return buildPalette(initial, randomInt(0, 359));
  });
  const [copied, setCopied] = useState("");

  const generatePalette = (nextScheme: Scheme = scheme) => {
    const resolved = nextScheme === "random" ? pickRandomScheme() : nextScheme;
    const hue = randomInt(0, 359);
    setActiveScheme(resolved);
    setColors(buildPalette(resolved, hue));
  };

  const copyColor = async (color: string) => {
    try {
      await navigator.clipboard.writeText(color);
      setCopied(color);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      // clipboard write failed silently; swatch simply won't show "Copied!"
    }
  };

  return (
    <ToolShell
      icon={Palette}
      title="Color Palette Generator"
      category="Design"
      description="Generate harmonious color palettes — monochromatic, analogous, complementary, or triadic — for websites, apps, branding, and UI design."
    >
      <div className="max-w-7xl mx-auto">
        {/* SCHEME PICKER */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {(["random", ...SCHEMES] as Scheme[]).map((s) => (
            <button
              key={s}
              onClick={() => setScheme(s)}
              className={`px-4 py-2 rounded-full text-sm border transition capitalize ${
                scheme === s
                  ? "bg-blue-500 border-blue-500 text-white"
                  : "border-white/10 text-gray-400 hover:bg-white/5"
              }`}
            >
              {s === "random" ? "Random" : SCHEME_LABELS[s]}
            </button>
          ))}
        </div>

        {/* ACTION */}
        <div className="flex flex-col items-center gap-2 mb-10">
          <button
            onClick={() => generatePalette()}
            className="px-6 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 transition font-semibold"
          >
            Generate New Palette
          </button>

          <span className="text-xs text-gray-500">
            Scheme: {SCHEME_LABELS[activeScheme]}
          </span>
        </div>

        {/* COLORS */}
        <div className="grid md:grid-cols-5 gap-5">
          {colors.map((color, i) => (
            <div
              key={`${color}-${i}`}
              className="rounded-3xl overflow-hidden border border-white/10 bg-white/[0.03] hover:border-blue-500/30 transition"
            >
              <div className="h-56" style={{ backgroundColor: color }} />

              <div className="p-4">
                <p className="font-bold text-center font-mono">{color}</p>

                <button
                  onClick={() => copyColor(color)}
                  className="w-full mt-3 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                >
                  {copied === color ? "Copied!" : "Copy Hex"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* INFO */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">UI Design</h3>

            <p className="text-gray-400 text-sm">
              Generate modern, harmonious color combinations for dashboards,
              landing pages, and SaaS apps.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">Branding</h3>

            <p className="text-gray-400 text-sm">
              Find inspiration for logos, personal brands, and startups using
              proven color theory schemes.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-bold mb-2">Developer Friendly</h3>

            <p className="text-gray-400 text-sm">
              Instantly copy HEX values and use them directly in CSS,
              Tailwind, or React.
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
