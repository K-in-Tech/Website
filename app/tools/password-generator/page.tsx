"use client";

import { useMemo, useState } from "react";
import { Lock } from "lucide-react";
import ToolShell from "../components/ToolShell";

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function secureRandomInt(max: number) {
  // Uses crypto.getRandomValues for a cryptographically reasonable
  // random source instead of Math.random().
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

type Strength = {
  text: "Weak" | "Medium" | "Strong";
  color: string;
  width: string;
};

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);
  // Bumped to force a fresh password without changing any option.
  const [regenerateNonce, setRegenerateNonce] = useState(0);

  const buildCharPool = () => {
    let chars = "";
    if (includeUppercase) chars += UPPERCASE;
    if (includeLowercase) chars += LOWERCASE;
    if (includeNumbers) chars += NUMBERS;
    if (includeSymbols) chars += SYMBOLS;
    return chars;
  };

  // Derived from the current options (and the regenerate nonce), computed
  // during render instead of in an effect so there is no setState-in-effect
  // cascade.
  const { password, error } = useMemo(() => {
    const chars = buildCharPool();

    if (!chars) {
      return {
        password: "",
        error: "Select at least one character type to generate a password.",
      };
    }

    let generated = "";
    for (let i = 0; i < length; i++) {
      generated += chars[secureRandomInt(chars.length)];
    }

    return { password: generated, error: "" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, regenerateNonce]);

  const generatePassword = () => setRegenerateNonce((n) => n + 1);

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const getStrength = (): Strength => {
    // Variety = number of distinct character classes in use.
    const variety =
      Number(includeUppercase) +
      Number(includeLowercase) +
      Number(includeNumbers) +
      Number(includeSymbols);

    let score = 0;

    // Length contributes up to 3 points.
    if (length >= 8) score++;
    if (length >= 12) score++;
    if (length >= 16) score++;

    // Variety contributes up to 4 points (one per class actually enabled).
    score += variety;

    // Max possible score is 7.
    if (length < 8 || variety <= 1 || score <= 3) {
      return { text: "Weak", color: "bg-red-500", width: "33%" };
    }

    if (score <= 5) {
      return { text: "Medium", color: "bg-yellow-500", width: "66%" };
    }

    return { text: "Strong", color: "bg-green-500", width: "100%" };
  };

  const strength = getStrength();

  return (
    <ToolShell
      icon={Lock}
      title="Password Generator"
      category="Security"
      description="Generate cryptographically strong, customizable passwords instantly for websites, applications, and accounts."
    >
      <div className="max-w-4xl mx-auto">
        {/* Main Card */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
          {/* Password Output */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
            <label className="text-sm text-gray-400">Generated Password</label>

            <div className="flex items-center gap-3 mt-3">
              <input
                value={password}
                readOnly
                className="flex-1 bg-transparent outline-none text-lg font-mono"
              />

              <button
                onClick={copyPassword}
                disabled={!password}
                className="relative px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition disabled:opacity-50"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Strength */}
          <div className="mt-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Strength</span>
              <span>{strength.text}</span>
            </div>

            <div className="h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full ${strength.color} transition-all`}
                style={{ width: strength.width }}
              />
            </div>
          </div>

          {/* Length */}
          <div className="mt-8">
            <div className="flex justify-between mb-2">
              <label>Password Length</label>
              <span>{length}</span>
            </div>

            <input
              type="range"
              min={6}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Options */}
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <Option
              label="Uppercase Letters"
              checked={includeUppercase}
              onChange={() => setIncludeUppercase(!includeUppercase)}
            />

            <Option
              label="Lowercase Letters"
              checked={includeLowercase}
              onChange={() => setIncludeLowercase(!includeLowercase)}
            />

            <Option
              label="Numbers"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />

            <Option
              label="Symbols"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />
          </div>

          {/* Generate */}
          <button
            onClick={generatePassword}
            className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-bold hover:opacity-90 transition"
          >
            Generate New Password
          </button>
        </div>

        {/* Info */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <InfoCard
            title="Secure"
            text="Passwords are generated using crypto.getRandomValues, a cryptographically strong random source, with uppercase letters, numbers, and symbols."
          />

          <InfoCard
            title="Customizable"
            text="Choose length and character types based on your requirements."
          />

          <InfoCard
            title="Instant Copy"
            text="Copy passwords to your clipboard with one click."
          />
        </div>
      </div>
    </ToolShell>
  );
}

function Option({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-white/10 p-4 cursor-pointer">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={onChange} />
    </label>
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
