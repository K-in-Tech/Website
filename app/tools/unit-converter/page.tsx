"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Category = "length" | "weight" | "temperature" | "data";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "length", label: "Length" },
  { key: "weight", label: "Weight / Mass" },
  { key: "temperature", label: "Temperature" },
  { key: "data", label: "Data Size" },
];

// Factors convert 1 unit -> base unit (meters, grams, bytes).
const LENGTH_FACTORS: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
};

const LENGTH_LABELS: Record<string, string> = {
  mm: "Millimeters (mm)",
  cm: "Centimeters (cm)",
  m: "Meters (m)",
  km: "Kilometers (km)",
  in: "Inches (in)",
  ft: "Feet (ft)",
  yd: "Yards (yd)",
  mi: "Miles (mi)",
};

const WEIGHT_FACTORS: Record<string, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
};

const WEIGHT_LABELS: Record<string, string> = {
  mg: "Milligrams (mg)",
  g: "Grams (g)",
  kg: "Kilograms (kg)",
  oz: "Ounces (oz)",
  lb: "Pounds (lb)",
};

const DATA_FACTORS: Record<string, number> = {
  B: 1,
  KB: 1024,
  MB: 1024 ** 2,
  GB: 1024 ** 3,
  TB: 1024 ** 4,
};

const DATA_LABELS: Record<string, string> = {
  B: "Bytes (B)",
  KB: "KB (1024 bytes)",
  MB: "MB (1024² bytes)",
  GB: "GB (1024³ bytes)",
  TB: "TB (1024⁴ bytes)",
};

const TEMP_UNITS = ["C", "F", "K"];
const TEMP_LABELS: Record<string, string> = {
  C: "Celsius (°C)",
  F: "Fahrenheit (°F)",
  K: "Kelvin (K)",
};

function celsiusToUnit(c: number, unit: string): number {
  if (unit === "C") return c;
  if (unit === "F") return (c * 9) / 5 + 32;
  return c + 273.15; // K
}

function unitToCelsius(value: number, unit: string): number {
  if (unit === "C") return value;
  if (unit === "F") return ((value - 32) * 5) / 9;
  return value - 273.15; // K
}

function convertTemperature(value: number, from: string, to: string): number {
  const celsius = unitToCelsius(value, from);
  return celsiusToUnit(celsius, to);
}

function convertLinear(value: number, from: string, to: string, factors: Record<string, number>) {
  const base = value * factors[from];
  return base / factors[to];
}

function unitsFor(category: Category): string[] {
  if (category === "length") return Object.keys(LENGTH_FACTORS);
  if (category === "weight") return Object.keys(WEIGHT_FACTORS);
  if (category === "data") return Object.keys(DATA_FACTORS);
  return TEMP_UNITS;
}

function labelFor(category: Category, unit: string): string {
  if (category === "length") return LENGTH_LABELS[unit];
  if (category === "weight") return WEIGHT_LABELS[unit];
  if (category === "data") return DATA_LABELS[unit];
  return TEMP_LABELS[unit];
}

function formatResult(n: number): string {
  if (!isFinite(n)) return "—";
  // Trim long float noise while keeping useful precision.
  const rounded = Math.round(n * 1e8) / 1e8;
  return rounded.toString();
}

export default function UnitConverterPage() {
  const [category, setCategory] = useState<Category>("length");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");
  const [input, setInput] = useState("1");

  const units = useMemo(() => unitsFor(category), [category]);

  const changeCategory = (c: Category) => {
    const defaults: Record<Category, [string, string]> = {
      length: ["m", "ft"],
      weight: ["kg", "lb"],
      temperature: ["C", "F"],
      data: ["MB", "GB"],
    };
    setCategory(c);
    setFromUnit(defaults[c][0]);
    setToUnit(defaults[c][1]);
  };

  const result = useMemo(() => {
    const value = parseFloat(input);
    if (isNaN(value)) return null;

    if (category === "temperature") {
      return convertTemperature(value, fromUnit, toUnit);
    }
    const factors =
      category === "length" ? LENGTH_FACTORS : category === "weight" ? WEIGHT_FACTORS : DATA_FACTORS;
    return convertLinear(value, fromUnit, toUnit, factors);
  }, [input, fromUnit, toUnit, category]);

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <ToolShell
      icon={ArrowLeftRight}
      title="Unit Converter"
      category="Utility"
      description="Convert between length, weight, temperature, and data size units instantly, right in your browser."
    >
      <div className="max-w-3xl mx-auto">
        {/* Category selector */}
        <div className="flex flex-wrap gap-2 justify-center">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => changeCategory(c.key)}
              className={`px-4 py-2 rounded-full text-sm border transition ${
                category === c.key
                  ? "border-blue-500/50 bg-blue-500/20 text-white"
                  : "border-white/10 bg-white/[0.04] text-gray-400 hover:bg-white/[0.08]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
            {/* From */}
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <label className="text-sm text-gray-400">From</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full mt-2 bg-black/40 rounded-xl border border-white/10 p-3 outline-none focus:border-blue-500 text-sm"
              >
                {units.map((u) => (
                  <option key={u} value={u}>
                    {labelFor(category, u)}
                  </option>
                ))}
              </select>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                inputMode="decimal"
                className="w-full mt-3 bg-transparent outline-none text-2xl font-mono"
              />
            </div>

            {/* Swap */}
            <button
              onClick={swap}
              className="justify-self-center p-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition mb-1"
              aria-label="Swap units"
              title="Swap units"
            >
              <ArrowLeftRight size={20} />
            </button>

            {/* To */}
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <label className="text-sm text-gray-400">To</label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full mt-2 bg-black/40 rounded-xl border border-white/10 p-3 outline-none focus:border-blue-500 text-sm"
              >
                {units.map((u) => (
                  <option key={u} value={u}>
                    {labelFor(category, u)}
                  </option>
                ))}
              </select>
              <p className="w-full mt-3 bg-transparent text-2xl font-mono truncate">
                {result === null ? "—" : formatResult(result)}
              </p>
            </div>
          </div>

          <div className="mt-6 text-center text-gray-400 text-sm">
            {result === null
              ? "Enter a valid number to convert."
              : `${input || 0} ${labelFor(category, fromUnit)} = ${formatResult(result)} ${labelFor(
                  category,
                  toUnit
                )}`}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
