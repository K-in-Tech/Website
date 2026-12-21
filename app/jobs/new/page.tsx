"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const WORK_TYPES = ["Remote", "Onsite", "Hybrid"];
const EMPLOYMENT_TYPES = [
  "Full-time",
  "Internship",
  "Contract",
  "Part-time",
];

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const JSON_PLACEHOLDER = `{
  "title": "Frontend Engineer",
  "company": "Acme Corp",
  "location": "Bengaluru, India",
  "workType": "Remote",
  "employmentType": "Full-time",
  "description": "Role responsibilities, requirements, and anything candidates should know...",
  "applyUrl": "https://company.com/careers/job-id",
  "isReferral": false,
  "tags": ["react", "typescript"]
}`;

export default function NewJobPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [workType, setWorkType] = useState("Remote");
  const [employmentType, setEmploymentType] =
    useState("Full-time");
  const [description, setDescription] = useState("");
  const [applyUrl, setApplyUrl] = useState("");
  const [isReferral, setIsReferral] = useState(false);
  const [tags, setTags] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [inputMode, setInputMode] = useState<"form" | "json">("form");
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");

  function applyJson() {
    setJsonError("");

    let parsed: unknown;

    try {
      parsed = JSON.parse(jsonText);
    } catch {
      setJsonError(
        "That's not valid JSON — check for missing quotes, commas or brackets."
      );
      return;
    }

    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      setJsonError("JSON must be an object with job fields, e.g. { \"title\": ... }.");
      return;
    }

    const data = parsed as Record<string, unknown>;

    if (typeof data.title === "string") setTitle(data.title);
    if (typeof data.company === "string") setCompany(data.company);
    if (typeof data.location === "string") setLocation(data.location);

    if (
      typeof data.workType === "string" &&
      WORK_TYPES.includes(data.workType)
    ) {
      setWorkType(data.workType);
    }

    if (
      typeof data.employmentType === "string" &&
      EMPLOYMENT_TYPES.includes(data.employmentType)
    ) {
      setEmploymentType(data.employmentType);
    }

    if (typeof data.description === "string") setDescription(data.description);
    if (typeof data.applyUrl === "string") setApplyUrl(data.applyUrl);
    if (typeof data.isReferral === "boolean") setIsReferral(data.isReferral);

    if (Array.isArray(data.tags)) {
      setTags(
        data.tags.filter((tag): tag is string => typeof tag === "string").join(",")
      );
    } else if (typeof data.tags === "string") {
      setTags(data.tags);
    }

    setInputMode("form");
  }

  const tagList = useMemo(
    () =>
      tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    [tags]
  );

  async function createJob() {
    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (!company.trim()) {
      setError("Company is required");
      return;
    }

    if (!description.trim()) {
      setError("Description is required");
      return;
    }

    if (!applyUrl.trim() || !isValidUrl(applyUrl.trim())) {
      setError("Please enter a valid apply URL (e.g. https://...)");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/jobs", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          company,
          location,
          workType,
          employmentType,
          description,
          applyUrl,
          isReferral,
          tags: tagList,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create job");
      }

      router.push(`/jobs/${data.job.slug}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create job"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-5xl font-black">Post a Job</h1>

          <p className="text-gray-400 mt-3">
            Share an open role or referral opportunity with the
            K in Tech community.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_350px] gap-8">
          {/* LEFT */}
          <div className="space-y-6">
            {/* FORM / JSON TOGGLE */}
            <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setInputMode("form")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  inputMode === "form"
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Form
              </button>

              <button
                type="button"
                onClick={() => setInputMode("json")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  inputMode === "json"
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Paste JSON
              </button>
            </div>

            {error && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {inputMode === "json" ? (
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 block mb-2">
                    Paste a job as JSON
                  </label>

                  <textarea
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    placeholder={JSON_PLACEHOLDER}
                    className="w-full h-72 p-4 rounded-2xl bg-white/5 border border-white/10 outline-none font-mono text-sm"
                  />
                </div>

                {jsonError && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {jsonError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={applyJson}
                  className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 transition font-bold text-lg text-white"
                >
                  Load into Form
                </button>
              </div>
            ) : (
              <>
            {/* TITLE */}
            <div>
              <label className="text-gray-400 block mb-2">
                Job Title
              </label>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Frontend Engineer"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            {/* COMPANY */}
            <div>
              <label className="text-gray-400 block mb-2">
                Company
              </label>

              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Corp"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            {/* LOCATION */}
            <div>
              <label className="text-gray-400 block mb-2">
                Location
              </label>

              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Bengaluru, India"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            {/* WORK TYPE + EMPLOYMENT TYPE */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 block mb-2">
                  Work Type
                </label>

                <select
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  {WORK_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-gray-400 block mb-2">
                  Employment Type
                </label>

                <select
                  value={employmentType}
                  onChange={(e) =>
                    setEmploymentType(e.target.value)
                  }
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  {EMPLOYMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="text-gray-400 block mb-2">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full h-48 p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
                placeholder="Role responsibilities, requirements, and anything candidates should know..."
              />

              <p className="text-xs text-gray-500 mt-2">
                {description.length} characters
              </p>
            </div>

            {/* APPLY URL */}
            <div>
              <label className="text-gray-400 block mb-2">
                Apply Link
              </label>

              <input
                value={applyUrl}
                onChange={(e) => setApplyUrl(e.target.value)}
                placeholder="https://company.com/careers/job-id"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            {/* REFERRAL */}
            <label className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 cursor-pointer">
              <input
                type="checkbox"
                checked={isReferral}
                onChange={(e) => setIsReferral(e.target.checked)}
                className="h-4 w-4"
              />

              <span className="text-gray-300">
                This is a referral, not an official posting
              </span>
            </label>

            {/* TAGS */}
            <div>
              <label className="text-gray-400 block mb-2">
                Tags
              </label>

              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="react,nextjs,typescript"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
              />

              <div className="flex flex-wrap gap-2 mt-3">
                {tagList.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={createJob}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-green-500 hover:bg-green-400 transition font-bold text-lg text-black disabled:opacity-50"
            >
              {loading ? "Posting..." : "Post Job"}
            </button>
              </>
            )}
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold mb-4">Live Preview</h3>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs">
                  {workType}
                </span>

                <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs">
                  {employmentType}
                </span>

                {isReferral && (
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs">
                    Referral
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold">
                {title || "Job Title"}
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                {company || "Company"}
                {location ? ` · ${location}` : ""}
              </p>

              <p className="text-gray-400 text-sm mt-3 line-clamp-4">
                {description ||
                  "Your job description will appear here."}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold mb-4">Tips</h3>

              <ul className="text-sm text-gray-400 space-y-2 list-disc list-inside">
                <li>Be specific about required skills.</li>
                <li>
                  Mark referrals clearly so candidates know what to
                  expect.
                </li>
                <li>
                  Use a direct apply link rather than a generic
                  careers page when possible.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
