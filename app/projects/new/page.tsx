"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Rocket ,
  Globe,
  ImageIcon,
  Code2,
  FileText,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

type ProjectForm = {
  title: string;
  description: string;
  techStack: string;
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
};

const JSON_PLACEHOLDER = `{
  "title": "AI Resume Builder",
  "description": "Describe your project...",
  "techStack": "Next.js, Prisma, PostgreSQL",
  "liveUrl": "https://yourproject.com",
  "githubUrl": "https://github.com/...",
  "imageUrl": "https://..."
}`;

export default function NewProjectPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<ProjectForm>({
    title: "",
    description: "",
    techStack: "",
    liveUrl: "",
    githubUrl: "",
    imageUrl: "",
  });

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
      setJsonError("JSON must be an object with project fields, e.g. { \"title\": ... }.");
      return;
    }

    const data = parsed as Record<string, unknown>;

    setForm((prev) => ({
      title: typeof data.title === "string" ? data.title : prev.title,
      description:
        typeof data.description === "string" ? data.description : prev.description,
      techStack:
        typeof data.techStack === "string" ? data.techStack : prev.techStack,
      liveUrl: typeof data.liveUrl === "string" ? data.liveUrl : prev.liveUrl,
      githubUrl:
        typeof data.githubUrl === "string" ? data.githubUrl : prev.githubUrl,
      imageUrl:
        typeof data.imageUrl === "string" ? data.imageUrl : prev.imageUrl,
    }));

    setInputMode("form");
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.techStack.trim()
    ) {
      alert(
        "Title, Description and Tech Stack are required."
      );
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "/api/projects",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            ...form,
            title:
              form.title.trim(),
            description:
              form.description.trim(),
            techStack:
              form.techStack.trim(),
          }),
        }
      );

      const data =
        await res.json();

      if (!res.ok) {
        throw new Error(
          data?.error ||
            "Failed to publish project"
        );
      }

      router.push("/projects");
    } catch (error) {
      console.error(error);
      alert(
        "Failed to publish project"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6">
              <Rocket size={16} />
              Project Showcase
            </div>

            <h1 className="text-5xl md:text-6xl font-black">
              Publish Your
              <span className="text-green-400">
                {" "}Project
              </span>
            </h1>

            <p className="text-gray-400 text-lg mt-6">
              Share your work with the
              developer community and
              inspire others by showcasing
              what you've built.
            </p>

          </div>

        </div>
      </section>

      {/* FORM */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">

          {/* LEFT */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 space-y-6"
          >

            {/* FORM / JSON TOGGLE */}
            <div className="inline-flex rounded-2xl border border-white/10 bg-black p-1">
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
                  <label className="block text-sm text-gray-400 mb-2">
                    Paste a project as JSON
                  </label>

                  <textarea
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    placeholder={JSON_PLACEHOLDER}
                    rows={12}
                    className="w-full p-4 rounded-2xl bg-black border border-white/10 outline-none font-mono text-sm"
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

            <InputField
              icon={
                <Rocket size={18} />
              }
              label="Project Title"
              name="title"
              value={form.title}
              onChange={
                handleChange
              }
              placeholder="AI Resume Builder"
              required
            />

            <TextareaField
              icon={
                <FileText size={18} />
              }
              label="Description"
              name="description"
              value={
                form.description
              }
              onChange={
                handleChange
              }
              placeholder="Describe your project..."
            />

            <InputField
              icon={
                <Code2 size={18} />
              }
              label="Tech Stack"
              name="techStack"
              value={
                form.techStack
              }
              onChange={
                handleChange
              }
              placeholder="Next.js, Prisma, PostgreSQL, Clerk"
              required
            />

            <InputField
              icon={
                <Globe size={18} />
              }
              label="Live URL"
              name="liveUrl"
              value={
                form.liveUrl
              }
              onChange={
                handleChange
              }
              placeholder="https://yourproject.com"
            />

            <InputField
              icon={
                <FaGithub  size={18} />
              }
              label="GitHub URL"
              name="githubUrl"
              value={
                form.githubUrl
              }
              onChange={
                handleChange
              }
              placeholder="https://github.com/..."
            />

            <InputField
              icon={
                <ImageIcon size={18} />
              }
              label="Image URL"
              name="imageUrl"
              value={
                form.imageUrl
              }
              onChange={
                handleChange
              }
              placeholder="https://..."
            />

            <button
              disabled={loading}
              className="
                w-full
                py-4
                rounded-2xl
                bg-green-500
                hover:bg-green-600
                text-black
                font-bold
                transition
                disabled:opacity-50
                disabled:cursor-not-allowed
                flex
                items-center
                justify-center
                gap-2
              "
            >
              {loading ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                  Publishing...
                </>
              ) : (
                <>
                  <Rocket size={18} />
                  Publish Project
                </>
              )}
            </button>

              </>
            )}

          </form>

          {/* RIGHT PREVIEW */}
          <div className="sticky top-6 h-fit">

            <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">

              <div className="aspect-video bg-gradient-to-br from-green-500/10 to-blue-500/10 flex items-center justify-center">

                {form.imageUrl ? (
                  <img
                    src={
                      form.imageUrl
                    }
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon
                    size={50}
                    className="text-gray-500"
                  />
                )}

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {form.title ||
                    "Project Title"}
                </h3>

                <p className="text-gray-400 mt-3 line-clamp-4">
                  {form.description ||
                    "Project description preview..."}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {form.techStack
                    .split(",")
                    .filter(Boolean)
                    .map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs bg-green-500/10 text-green-400"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

/* ---------- COMPONENTS ---------- */

function InputField({
  icon,
  label,
  ...props
}: any) {
  return (
    <div>

      <label className="block text-sm text-gray-400 mb-2">
        {label}
      </label>

      <div className="relative">

        <div className="absolute left-4 top-4 text-gray-500">
          {icon}
        </div>

        <input
          {...props}
          className="
            w-full
            pl-12
            pr-4
            py-4
            rounded-2xl
            bg-black
            border
            border-white/10
            outline-none
            focus:border-green-500
          "
        />

      </div>

    </div>
  );
}

function TextareaField({
  icon,
  label,
  ...props
}: any) {
  return (
    <div>

      <label className="block text-sm text-gray-400 mb-2">
        {label}
      </label>

      <div className="relative">

        <div className="absolute left-4 top-4 text-gray-500">
          {icon}
        </div>

        <textarea
          rows={7}
          {...props}
          className="
            w-full
            pl-12
            pr-4
            py-4
            rounded-2xl
            bg-black
            border
            border-white/10
            outline-none
            resize-none
            focus:border-green-500
          "
        />

      </div>

    </div>
  );
}