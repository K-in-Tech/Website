"use client";

import { useMemo, useState } from "react";
import { Settings2, Copy } from "lucide-react";
import ToolShell from "../components/ToolShell";

const WEEKDAY_OPTIONS = [
  { label: "Sunday", value: "0" },
  { label: "Monday", value: "1" },
  { label: "Tuesday", value: "2" },
  { label: "Wednesday", value: "3" },
  { label: "Thursday", value: "4" },
  { label: "Friday", value: "5" },
  { label: "Saturday", value: "6" },
];

const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const PRESETS = [
  { label: "Every Minute", value: "* * * * *" },
  { label: "Every Hour", value: "0 * * * *" },
  { label: "Daily", value: "0 0 * * *" },
  { label: "Weekly", value: "0 0 * * 1" },
  { label: "Monthly", value: "0 0 1 * *" },
];

// Validates a single cron field (e.g. "5", "*", "1-5", a step like "*" followed by "/15", or "1,3,5") against its allowed range.
function isValidField(value: string, min: number, max: number): boolean {
  if (!value || !value.trim()) return false;

  return value.split(",").every((rawPart) => {
    const part = rawPart.trim();
    if (!part) return false;

    const [base, step] = part.split("/");

    if (part.includes("/")) {
      if (!step || !/^\d+$/.test(step) || Number(step) <= 0) return false;
    }

    if (base === "*") return true;

    if (base.includes("-")) {
      const [a, b] = base.split("-");
      if (!/^\d+$/.test(a) || !/^\d+$/.test(b)) return false;
      const na = Number(a);
      const nb = Number(b);
      return na >= min && na <= max && nb >= min && nb <= max && na <= nb;
    }

    if (!/^\d+$/.test(base)) return false;
    const n = Number(base);
    return n >= min && n <= max;
  });
}

function describeField(
  value: string,
  unit: string,
  names?: string[],
  nameOffset = 0
): string {
  const describeName = (raw: string) => {
    if (names) {
      const idx = Number(raw) - nameOffset;
      return names[idx] ?? raw;
    }
    return raw;
  };

  const describePart = (rawPart: string) => {
    const [base, step] = rawPart.split("/");

    if (rawPart.includes("/")) {
      if (base === "*") return `every ${step} ${unit}(s)`;
      if (base.includes("-")) {
        const [a, b] = base.split("-");
        return `every ${step} ${unit}(s) from ${describeName(a)} through ${describeName(b)}`;
      }
      return `every ${step} ${unit}(s) starting at ${describeName(base)}`;
    }

    if (base.includes("-")) {
      const [a, b] = base.split("-");
      return `${describeName(a)} through ${describeName(b)}`;
    }

    return describeName(base);
  };

  return value
    .split(",")
    .map(describePart)
    .join(", ");
}

function pad2(value: string) {
  return value.padStart(2, "0");
}

function buildDescription(
  minute: string,
  hour: string,
  day: string,
  month: string,
  weekday: string
): string {
  const minuteIsSingle = /^\d+$/.test(minute);
  const hourIsSingle = /^\d+$/.test(hour);

  let timePhrase: string;

  if (minute === "*" && hour === "*") {
    timePhrase = "every minute";
  } else if (minuteIsSingle && hourIsSingle) {
    timePhrase = `at ${pad2(hour)}:${pad2(minute)}`;
  } else if (minute === "*" && hourIsSingle) {
    timePhrase = `every minute during hour ${pad2(hour)}`;
  } else if (minuteIsSingle && hour === "*") {
    timePhrase = `at minute ${minute} past every hour`;
  } else {
    timePhrase = `at minute(s) ${describeField(minute, "minute")} of hour(s) ${describeField(
      hour,
      "hour"
    )}`;
  }

  const dateSegments: string[] = [];

  if (weekday !== "*") {
    dateSegments.push(`on ${describeField(weekday, "day", WEEKDAY_NAMES)}`);
  }

  if (day !== "*") {
    dateSegments.push(`on day ${describeField(day, "day")} of the month`);
  }

  if (month !== "*") {
    dateSegments.push(`in ${describeField(month, "month", MONTH_NAMES, 1)}`);
  }

  const datePhrase = dateSegments.length > 0 ? dateSegments.join(", ") : "every day";

  let sentence = `Runs ${timePhrase}`;
  if (datePhrase !== "every day") {
    sentence += `, ${datePhrase}`;
  }
  sentence += ".";

  return sentence;
}

export default function CronGeneratorPage() {
  const [minute, setMinute] = useState("*");
  const [hour, setHour] = useState("*");
  const [day, setDay] = useState("*");
  const [month, setMonth] = useState("*");
  const [weekday, setWeekday] = useState("*");
  const [copied, setCopied] = useState(false);

  const cron = `${minute} ${hour} ${day} ${month} ${weekday}`;

  const fieldValidity = useMemo(
    () => ({
      minute: isValidField(minute, 0, 59),
      hour: isValidField(hour, 0, 23),
      day: isValidField(day, 1, 31),
      month: isValidField(month, 1, 12),
      weekday: isValidField(weekday, 0, 6),
    }),
    [minute, hour, day, month, weekday]
  );

  const isValid = Object.values(fieldValidity).every(Boolean);

  const description = isValid
    ? buildDescription(minute, hour, day, month, weekday)
    : "Fix the invalid field(s) below to see a description.";

  const copyCron = async () => {
    await navigator.clipboard.writeText(cron);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const applyPreset = (value: string) => {
    const parts = value.split(" ");
    setMinute(parts[0]);
    setHour(parts[1]);
    setDay(parts[2]);
    setMonth(parts[3]);
    setWeekday(parts[4]);
  };

  return (
    <ToolShell
      icon={Settings2}
      title="Cron Generator"
      category="Backend"
      description="Generate Linux cron expressions for scheduled jobs, automated tasks, backups, scripts, and deployments."
    >
      {/* Presets */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">Quick Presets</h2>

        <div className="flex flex-wrap gap-3">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              onClick={() => applyPreset(preset.value)}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-white/[0.08] transition"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Builder */}
      <div className="grid md:grid-cols-5 gap-4">
        <Field
          label="Minute"
          value={minute}
          setValue={setMinute}
          max={59}
          valid={fieldValidity.minute}
        />

        <Field label="Hour" value={hour} setValue={setHour} max={23} valid={fieldValidity.hour} />

        <Field
          label="Day"
          value={day}
          setValue={setDay}
          max={31}
          min={1}
          valid={fieldValidity.day}
        />

        <Field
          label="Month"
          value={month}
          setValue={setMonth}
          max={12}
          min={1}
          valid={fieldValidity.month}
        />

        <div>
          <label className="block text-sm text-gray-400 mb-2">Weekday</label>

          <select
            value={weekday}
            onChange={(e) => setWeekday(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="*">Every Day</option>

            {WEEKDAY_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!isValid && (
        <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 text-sm">
          One or more fields aren&apos;t valid cron syntax. Use <code>*</code>, a number in range,
          a range like <code>1-5</code>, a step like <code>*/15</code>, or a comma-separated list
          of these.
        </div>
      )}

      {/* Result */}
      <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h2 className="text-2xl font-bold">Cron Expression</h2>

          <div className="flex items-center gap-3">
            {copied && <span className="text-sm text-green-400">Copied!</span>}

            <button
              onClick={copyCron}
              className="px-5 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition flex items-center gap-2"
            >
              <Copy size={16} />
              Copy
            </button>
          </div>
        </div>

        <div
          className={`bg-black/40 border rounded-2xl p-6 ${
            isValid ? "border-white/10" : "border-red-500/30"
          }`}
        >
          <code className="text-3xl text-green-400 font-mono break-all">{cron}</code>
        </div>

        <div
          className={`mt-6 p-5 rounded-2xl border ${
            isValid
              ? "bg-green-500/10 border-green-500/20 text-green-300"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
        >
          <p>{description}</p>
        </div>
      </div>

      {/* Help */}
      <div className="grid md:grid-cols-5 gap-4 mt-8">
        {[
          { label: "Minute", range: "0-59" },
          { label: "Hour", range: "0-23" },
          { label: "Day", range: "1-31" },
          { label: "Month", range: "1-12" },
          { label: "Weekday", range: "0-6 (Sun-Sat)" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <h3 className="font-semibold">{item.label}</h3>
            <p className="text-sm text-gray-400 mt-2">
              Range {item.range}. Use <code>*</code> for any value, <code>1-5</code> for a range,
              or <code>*/15</code> for a step.
            </p>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}

function Field({
  label,
  value,
  setValue,
  max,
  min = 0,
  valid,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  max: number;
  min?: number;
  valid: boolean;
}) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>

      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={`* or ${min}-${max}`}
        className={`w-full rounded-xl border bg-black/40 px-4 py-3 font-mono text-sm outline-none focus:border-blue-500 ${
          valid ? "border-white/10" : "border-red-500/40"
        }`}
      />
    </div>
  );
}
