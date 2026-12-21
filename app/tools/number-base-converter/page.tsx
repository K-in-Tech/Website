"use client";

import { useState } from "react";
import { Binary, RotateCcw } from "lucide-react";
import ToolShell from "../components/ToolShell";

type BaseKey = "binary" | "octal" | "decimal" | "hex";

type BaseDef = {
  key: BaseKey;
  label: string;
  radix: number;
  placeholder: string;
  hint: string;
};

const BASES: BaseDef[] = [
  { key: "binary", label: "Binary", radix: 2, placeholder: "e.g. 11111111", hint: "Base 2 · digits 0-1" },
  { key: "octal", label: "Octal", radix: 8, placeholder: "e.g. 377", hint: "Base 8 · digits 0-7" },
  { key: "decimal", label: "Decimal", radix: 10, placeholder: "e.g. 255", hint: "Base 10 · digits 0-9" },
  { key: "hex", label: "Hexadecimal", radix: 16, placeholder: "e.g. FF", hint: "Base 16 · digits 0-9, A-F" },
];

const EMPTY_FIELDS: Record<BaseKey, string> = {
  binary: "",
  octal: "",
  decimal: "",
  hex: "",
};

/**
 * Keeps only the characters that are valid for `radix` as the user types,
 * plus a single optional leading minus sign. Hex input is normalized to
 * uppercase so A-F always render consistently.
 */
function filterForRadix(raw: string, radix: number): string {
  const isNegative = raw.trim().startsWith("-");
  const digitsOnly = raw.replace(/-/g, "");

  let allowed: RegExp;
  let normalized = digitsOnly;

  if (radix === 2) {
    allowed = /[^01]/g;
  } else if (radix === 8) {
    allowed = /[^0-7]/g;
  } else if (radix === 10) {
    allowed = /[^0-9]/g;
  } else {
    normalized = digitsOnly.toUpperCase();
    allowed = /[^0-9A-F]/g;
  }

  const cleaned = normalized.replace(allowed, "");
  return (isNegative ? "-" : "") + cleaned;
}

/**
 * Parses a filtered base-`radix` string into a signed decimal number.
 * Returns null when the string is empty or just a bare "-" (the user is
 * still typing) rather than treating that as an error.
 */
function parseFiltered(filtered: string, radix: number): number | null {
  if (filtered === "" || filtered === "-") return null;

  const isNegative = filtered.startsWith("-");
  const digits = isNegative ? filtered.slice(1) : filtered;
  if (digits === "") return null;

  const magnitude = parseInt(digits, radix);
  if (Number.isNaN(magnitude)) return null;

  return isNegative ? -magnitude : magnitude;
}

/** Converts a signed decimal integer into a string in the given base, handling the sign separately from the magnitude. */
function decimalToBase(decimal: number, radix: number): string {
  const sign = decimal < 0 ? "-" : "";
  const magnitude = Math.abs(decimal);
  const digits = magnitude.toString(radix);
  return sign + (radix === 16 ? digits.toUpperCase() : digits);
}

const EXAMPLES: Array<{ decimal: number; note: string }> = [
  { decimal: 255, note: "Classic byte max value" },
  { decimal: -5, note: "Negative integers keep their sign" },
  { decimal: 0, note: "Zero is the same in every base" },
];

export default function NumberBaseConverterPage() {
  const [fields, setFields] = useState<Record<BaseKey, string>>(EMPTY_FIELDS);
  const [error, setError] = useState("");

  const handleChange = (base: BaseDef) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const filtered = filterForRadix(e.target.value, base.radix);
    const parsed = parseFiltered(filtered, base.radix);

    if (parsed !== null && !Number.isSafeInteger(parsed)) {
      setError("That number is too large to convert precisely.");
      setFields((prev) => {
        const next = { ...prev, [base.key]: filtered };
        for (const other of BASES) {
          if (other.key !== base.key) next[other.key] = "";
        }
        return next;
      });
      return;
    }

    setError("");
    setFields((prev) => {
      const next = { ...prev, [base.key]: filtered };
      for (const other of BASES) {
        if (other.key === base.key) continue;
        next[other.key] = parsed === null ? "" : decimalToBase(parsed, other.radix);
      }
      return next;
    });
  };

  const clearAll = () => {
    setFields(EMPTY_FIELDS);
    setError("");
  };

  return (
    <ToolShell
      icon={Binary}
      title="Number Base Converter"
      category="Developer"
      description="Convert integers between binary, octal, decimal, and hexadecimal instantly — type in any field and the rest update live, negative numbers included."
    >
      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      <div className="flex justify-end mb-4">
        <button
          onClick={clearAll}
          className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition px-4 py-2 text-sm"
        >
          <RotateCcw size={14} />
          Clear All
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {BASES.map((base) => (
          <div
            key={base.key}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <label htmlFor={`field-${base.key}`} className="font-bold text-lg">
                {base.label}
              </label>
              <span className="inline-flex px-3 py-1 rounded-full text-xs border border-white/10 bg-white/[0.04] text-gray-400">
                {base.hint}
              </span>
            </div>

            <input
              id={`field-${base.key}`}
              type="text"
              inputMode="text"
              value={fields[base.key]}
              onChange={handleChange(base)}
              placeholder={base.placeholder}
              className="w-full rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-sm outline-none focus:border-blue-500"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        ))}
      </div>

      {/* Quick reference */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-2xl font-bold mb-2">Quick Reference</h2>
        <p className="text-gray-400 text-sm mb-6">
          A few worked examples — negative decimals convert the magnitude and keep the sign on
          every base.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 text-left">
                <th className="py-2 pr-4 font-medium">Decimal</th>
                <th className="py-2 pr-4 font-medium">Hexadecimal</th>
                <th className="py-2 pr-4 font-medium">Binary</th>
                <th className="py-2 pr-4 font-medium">Octal</th>
                <th className="py-2 font-medium">Note</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.map((example) => (
                <tr key={example.decimal} className="border-t border-white/10">
                  <td className="py-3 pr-4 font-mono text-blue-400">{example.decimal}</td>
                  <td className="py-3 pr-4 font-mono text-blue-400">
                    {decimalToBase(example.decimal, 16)}
                  </td>
                  <td className="py-3 pr-4 font-mono text-blue-400">
                    {decimalToBase(example.decimal, 2)}
                  </td>
                  <td className="py-3 pr-4 font-mono text-blue-400">
                    {decimalToBase(example.decimal, 8)}
                  </td>
                  <td className="py-3 text-gray-400">{example.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ToolShell>
  );
}
