"use client";

import { useState } from "react";
import { Clock3 } from "lucide-react";
import ToolShell from "../components/ToolShell";

type Unit = "seconds" | "milliseconds";

function toDateInputValue(date: Date): string {
  // yyyy-MM-ddTHH:mm:ss for a <input type="datetime-local">, in local time
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard write failed silently
    }
  };

  return (
    <button
      onClick={copy}
      disabled={!value}
      className="px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition text-sm disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
    >
      {copied ? "Copied!" : label}
    </button>
  );
}

export default function TimestampConverterPage() {
  const [timestampInput, setTimestampInput] = useState(() =>
    String(Math.floor(Date.now() / 1000))
  );
  const [unit, setUnit] = useState<Unit>("seconds");

  const [dateInput, setDateInput] = useState(() => toDateInputValue(new Date()));

  const fillNow = () => {
    const now = new Date();

    setTimestampInput(
      unit === "seconds" ? String(Math.floor(now.getTime() / 1000)) : String(now.getTime())
    );
    setDateInput(toDateInputValue(now));
  };

  // --- Timestamp -> Date ---
  const trimmedTimestamp = timestampInput.trim();
  const numericTimestamp = Number(trimmedTimestamp);

  const timestampError =
    trimmedTimestamp === ""
      ? "Enter a Unix timestamp."
      : !Number.isFinite(numericTimestamp)
        ? "That doesn't look like a valid number."
        : null;

  const timestampDate = timestampError
    ? null
    : new Date(unit === "seconds" ? numericTimestamp * 1000 : numericTimestamp);

  const timestampDateInvalid = timestampDate !== null && Number.isNaN(timestampDate.getTime());

  // --- Date -> Timestamp ---
  const parsedDate = dateInput ? new Date(dateInput) : null;
  const dateInputInvalid = parsedDate !== null && Number.isNaN(parsedDate.getTime());

  const dateError = dateInput.trim() === "" ? "Pick a date and time." : dateInputInvalid ? "That date is invalid." : null;

  const secondsFromDate = parsedDate && !dateInputInvalid ? Math.floor(parsedDate.getTime() / 1000) : null;
  const msFromDate = parsedDate && !dateInputInvalid ? parsedDate.getTime() : null;

  return (
    <ToolShell
      icon={Clock3}
      title="Timestamp Converter"
      category="Developer"
      description="Convert between Unix timestamps and human-readable dates in both directions, in seconds or milliseconds."
    >
      <div className="flex justify-center mb-8">
        <button
          onClick={fillNow}
          className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
        >
          Use Current Time
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Timestamp -> Date */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-6">Unix Timestamp → Date</h2>

          <label className="text-sm text-gray-400">Timestamp</label>

          <input
            value={timestampInput}
            onChange={(e) => setTimestampInput(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-blue-500 font-mono text-sm"
            placeholder="e.g. 1700000000"
            inputMode="numeric"
          />

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setUnit("seconds")}
              className={`px-4 py-2 rounded-xl border transition text-sm ${
                unit === "seconds"
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-300"
                  : "border-white/10 hover:bg-white/5 text-gray-400"
              }`}
            >
              Seconds
            </button>

            <button
              onClick={() => setUnit("milliseconds")}
              className={`px-4 py-2 rounded-xl border transition text-sm ${
                unit === "milliseconds"
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-300"
                  : "border-white/10 hover:bg-white/5 text-gray-400"
              }`}
            >
              Milliseconds
            </button>
          </div>

          <div className="mt-6">
            {timestampError || timestampDateInvalid ? (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
                {timestampError ?? "That timestamp is out of range."}
              </div>
            ) : (
              timestampDate && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Local time</p>
                      <code className="text-blue-400 break-all">{timestampDate.toString()}</code>
                    </div>
                    <CopyButton value={timestampDate.toString()} />
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">UTC (ISO 8601)</p>
                      <code className="text-blue-400 break-all">{timestampDate.toISOString()}</code>
                    </div>
                    <CopyButton value={timestampDate.toISOString()} />
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Relative</p>
                      <code className="text-blue-400">{formatRelative(timestampDate)}</code>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Date -> Timestamp */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-6">Date → Unix Timestamp</h2>

          <label className="text-sm text-gray-400">Date &amp; time (local)</label>

          <input
            type="datetime-local"
            step="1"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-blue-500 font-mono text-sm [color-scheme:dark]"
          />

          <div className="mt-6">
            {dateError ? (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
                {dateError}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Seconds</p>
                    <code className="text-blue-400 break-all">{secondsFromDate}</code>
                  </div>
                  <CopyButton value={String(secondsFromDate ?? "")} />
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Milliseconds</p>
                    <code className="text-blue-400 break-all">{msFromDate}</code>
                  </div>
                  <CopyButton value={String(msFromDate ?? "")} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Seconds vs. Milliseconds</h3>

          <p className="text-sm text-gray-400">
            Unix time is usually counted in seconds, but JavaScript&apos;s{" "}
            <code className="text-blue-400">Date.now()</code> and many APIs use milliseconds.
            Pick the right unit above to avoid off-by-1000 errors.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Time Zones</h3>

          <p className="text-sm text-gray-400">
            A Unix timestamp is always UTC-based. The local time shown reflects your
            browser&apos;s current time zone.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Two-way Conversion</h3>

          <p className="text-sm text-gray-400">
            Convert a timestamp into a readable date, or pick a date and time to get its Unix
            timestamp — both update instantly.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}

function formatRelative(date: Date): string {
  const diffMs = date.getTime() - Date.now();
  const diffSeconds = Math.round(diffMs / 1000);

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
    ["second", 1],
  ];

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  for (const [unit, secondsInUnit] of units) {
    if (Math.abs(diffSeconds) >= secondsInUnit || unit === "second") {
      return rtf.format(Math.round(diffSeconds / secondsInUnit), unit);
    }
  }

  return rtf.format(diffSeconds, "second");
}
