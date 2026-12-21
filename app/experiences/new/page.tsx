"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "@/components/TiptapEditor";

const outcomeOptions = [
  "Selected",
  "Rejected",
  "In Process",
  "No Response",
];

const difficultyOptions = ["Easy", "Medium", "Hard"];

const JSON_PLACEHOLDER = `{
  "title": "My Software Engineer Interview Experience",
  "company": "Google",
  "role": "Software Engineer",
  "outcome": "Selected",
  "difficulty": "Medium",
  "content": "Round 1 was DSA focused on graphs...",
  "tags": ["DSA", "System Design"]
}`;

export default function NewExperiencePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const [outcome, setOutcome] = useState("In Process");
  const [difficulty, setDifficulty] = useState("Medium");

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
      setJsonError("JSON must be an object with experience fields, e.g. { \"title\": ... }.");
      return;
    }

    const data = parsed as Record<string, unknown>;

    if (typeof data.title === "string") setTitle(data.title);
    if (typeof data.company === "string") setCompany(data.company);
    if (typeof data.role === "string") setRole(data.role);
    if (typeof data.content === "string") setContent(data.content);

    if (
      typeof data.outcome === "string" &&
      outcomeOptions.includes(data.outcome)
    ) {
      setOutcome(data.outcome);
    }

    if (
      typeof data.difficulty === "string" &&
      difficultyOptions.includes(data.difficulty)
    ) {
      setDifficulty(data.difficulty);
    }

    if (Array.isArray(data.tags)) {
      setTags(
        data.tags.filter((tag): tag is string => typeof tag === "string").join(",")
      );
    } else if (typeof data.tags === "string") {
      setTags(data.tags);
    }

    setInputMode("form");
  }

  const tagList = tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  async function createExperience() {
    if (!title.trim()) {
      return alert("Title is required");
    }

    if (!company.trim()) {
      return alert("Company is required");
    }

    if (!role.trim()) {
      return alert("Role is required");
    }

    if (!content.trim()) {
      return alert("Content is required");
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/experiences", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          company,
          role,
          outcome,
          difficulty,
          content,
          tags: tagList,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create experience");
      }

      router.push(`/experiences/${data.experience.slug}`);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to create experience";

      setError(message);
      alert(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* HEADER */}

        <div className="mb-10">
          <h1 className="text-5xl font-black">Share Your Experience</h1>

          <p className="text-gray-400 mt-3">
            Help the community by sharing your
            interview rounds, questions and outcome.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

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

            {inputMode === "json" ? (
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 block mb-2">
                    Paste an experience as JSON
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
              <label className="text-gray-400 block mb-2">Title</label>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My Software Engineer Interview Experience"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            {/* COMPANY + ROLE */}

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 block mb-2">Company</label>

                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Google"
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-2">Role</label>

                <input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Software Engineer"
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
                />
              </div>
            </div>

            {/* OUTCOME + DIFFICULTY */}

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 block mb-2">Outcome</label>

                <select
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  {outcomeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-gray-400 block mb-2">
                  Difficulty
                </label>

                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  {difficultyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* TAGS */}

            <div>
              <label className="text-gray-400 block mb-2">Tags</label>

              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="DSA,System Design,HR"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
              />

              <div className="flex flex-wrap gap-2 mt-3">
                {tagList.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CONTENT */}

            <div>
              <label className="text-gray-400 block mb-2">
                Interview Write-up
              </label>

              <TiptapEditor value={content} onChange={setContent} />

              <p className="text-xs text-gray-500 mt-2">
                {content.replace(/<[^>]*>/g, "").length} characters
              </p>
            </div>

            <button
              onClick={createExperience}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-blue-500 hover:bg-blue-600 transition font-bold text-lg disabled:opacity-60"
            >
              {loading ? "Publishing..." : "Publish Experience"}
            </button>
              </>
            )}
          </div>

          {/* RIGHT SIDEBAR */}

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold mb-4">Live Preview</h3>

              <div className="w-full h-32 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 mb-4 flex items-center justify-center text-white/80 font-bold text-center px-4">
                {company || "Company Name"}
              </div>

              <div className="flex gap-2 mb-2">
                <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-400">
                  {outcome}
                </span>

                <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-400">
                  {difficulty}
                </span>
              </div>

              <h2 className="text-xl font-bold">
                {title || "Experience Title"}
              </h2>

              <p className="text-gray-400 text-sm mt-3">
                {role || "Role"}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold mb-4">Tips</h3>

              <ul className="text-sm text-gray-400 space-y-2 list-disc list-inside">
                <li>Mention each interview round clearly.</li>
                <li>Share the questions you were asked.</li>
                <li>Be honest about the outcome.</li>
                <li>Add tags so others can filter by topic.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
