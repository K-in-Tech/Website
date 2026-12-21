"use client";

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import {
  FileJson,
  ShieldCheck,
  KeyRound,
  Braces,
  Regex,
  Clock3,
  Lock,
  UserRound,
  Palette,
  Wand2,
  Brain,
  Map,
  Globe,
  Minimize2,
  Type,
  GitCompare,
  Link2,
  QrCode,
  Image,
  Settings2,
  Bot,
  Zap,
  FileText,
  Terminal,
  FileCode,
  AlignLeft,
  Hash,
  FileSpreadsheet,
  Slash,
  Contrast,
  ArrowLeftRight,
  Server,
  Binary,
  Table2,
  Search,
  Sparkles,
} from "lucide-react";

type Tool = {
  name: string;
  href: string;
  category: string;
  icon: LucideIcon;
  description: string;
  isNew?: boolean;
};

const tools: Tool[] = [
  {
    name: "AI Resume Analyzer",
    href: "/tools/resume-analyzer",
    category: "Career",
    icon: Bot,
    description:
      "Get ATS scores, AI-powered feedback, skill gap analysis, project recommendations and career guidance.",
  },
  {
    name: "Resume Builder",
    href: "/tools/resume-builder",
    category: "Career",
    icon: UserRound,
    description:
      "Build a modern, ATS-friendly resume with structured experience, education and project sections, then export to PDF.",
  },

  {
    name: "JSON Formatter",
    href: "/tools/json-formatter",
    category: "Developer",
    icon: FileJson,
    description: "Format, beautify, minify and validate JSON instantly.",
  },
  {
    name: "JSON Validator",
    href: "/tools/json-validator",
    category: "Developer",
    icon: ShieldCheck,
    description: "Validate JSON syntax and catch formatting errors with live stats.",
  },
  {
    name: "JWT Decoder",
    href: "/tools/jwt-decoder",
    category: "Authentication",
    icon: KeyRound,
    description: "Decode and inspect JWT header and payload safely, entirely in your browser.",
  },
  {
    name: "UUID Generator",
    href: "/tools/uuid-generator",
    category: "Developer",
    icon: Braces,
    description: "Generate cryptographically random, RFC-4122 compliant UUIDs in bulk.",
  },
  {
    name: "Regex Tester",
    href: "/tools/regex-tester",
    category: "Developer",
    icon: Regex,
    description: "Build and test regular expressions with live match highlighting.",
  },
  {
    name: "Timestamp Converter",
    href: "/tools/timestamp-converter",
    category: "Developer",
    icon: Clock3,
    description: "Convert between Unix timestamps and human-readable dates, both ways.",
  },
  {
    name: "Password Generator",
    href: "/tools/password-generator",
    category: "Security",
    icon: Lock,
    description: "Generate cryptographically strong passwords with a real strength score.",
  },
  {
    name: "Color Palette Generator",
    href: "/tools/color-palette",
    category: "Design",
    icon: Palette,
    description: "Generate harmonious color schemes — monochromatic, analogous, complementary and triadic.",
  },
  {
    name: "Gradient Generator",
    href: "/tools/gradient-generator",
    category: "Design",
    icon: Wand2,
    description: "Visually build linear or radial CSS gradients with multiple color stops.",
  },
  {
    name: "LeetCode Pattern Finder",
    href: "/tools/leetcode-pattern-finder",
    category: "DSA",
    icon: Brain,
    description: "Describe a problem and get the matching interview pattern, ranked by relevance.",
  },
  {
    name: "Roadmap Generator",
    href: "/tools/roadmap-generator",
    category: "Learning",
    icon: Map,
    description: "Generate step-by-step developer learning roadmaps for any track.",
  },
  {
    name: "HTML Preview",
    href: "/tools/html-preview",
    category: "Frontend",
    icon: Globe,
    description: "Preview HTML/CSS/JS instantly in a sandboxed, isolated iframe.",
  },
  {
    name: "CSS Minifier",
    href: "/tools/css-minifier",
    category: "Frontend",
    icon: Minimize2,
    description: "Safely compress CSS while preserving strings and url() contents.",
  },
  {
    name: "JS Minifier",
    href: "/tools/js-minifier",
    category: "Frontend",
    icon: Zap,
    description: "Minify JavaScript without corrupting strings, regex literals or template strings.",
  },
  {
    name: "Case Converter",
    href: "/tools/case-converter",
    category: "Developer",
    icon: Type,
    description: "Convert text between camelCase, snake_case, kebab-case, Title Case and more.",
  },
  {
    name: "Text Diff Checker",
    href: "/tools/text-diff",
    category: "Developer",
    icon: GitCompare,
    description: "Compare two texts with real word-level diff highlighting.",
  },
  {
    name: "URL Encoder",
    href: "/tools/url-encoder",
    category: "Developer",
    icon: Link2,
    description: "Encode and decode URLs — switch between component and full-URI modes.",
  },
  {
    name: "QR Generator",
    href: "/tools/qr-generator",
    category: "Utility",
    icon: QrCode,
    description: "Generate downloadable QR codes for links and text, fully client-side.",
  },
  {
    name: "Image to Base64",
    href: "/tools/image-base64",
    category: "Utility",
    icon: Image,
    description: "Convert images into Base64 strings via drag-and-drop or file upload.",
  },
  {
    name: "Cron Generator",
    href: "/tools/cron-generator",
    category: "Backend",
    icon: Settings2,
    description: "Build cron schedules visually with validation and an accurate plain-English description.",
  },
  {
    name: "Markdown Preview",
    href: "/tools/markdown-preview",
    category: "Frontend",
    icon: FileText,
    description: "Live-preview Markdown with GitHub-flavored tables, task lists and strikethrough.",
  },
  {
    name: "Code Snippet Generator",
    href: "/tools/code-snippet-generator",
    category: "Developer",
    icon: Terminal,
    description: "Turn a code snippet into a syntax-highlighted, shareable, downloadable card.",
  },
  {
    name: "Base64 Encoder / Decoder",
    href: "/tools/base64-encoder",
    category: "Developer",
    icon: FileCode,
    description: "Encode and decode text to/from Base64 with full Unicode support.",
  },
  {
    name: "Lorem Ipsum Generator",
    href: "/tools/lorem-ipsum",
    category: "Utility",
    icon: AlignLeft,
    description: "Generate placeholder text by paragraphs, sentences or words.",
  },

  {
    name: "Hash Generator",
    href: "/tools/hash-generator",
    category: "Security",
    icon: Hash,
    description: "Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from any text, in your browser.",
    isNew: true,
  },
  {
    name: "CSV ⇄ JSON Converter",
    href: "/tools/csv-json-converter",
    category: "Developer",
    icon: FileSpreadsheet,
    description: "Convert between CSV and JSON, correctly handling quoted fields and escapes.",
    isNew: true,
  },
  {
    name: "Slug Generator",
    href: "/tools/slug-generator",
    category: "Utility",
    icon: Slash,
    description: "Turn any text into a clean, URL-safe slug with a live before/after preview.",
    isNew: true,
  },
  {
    name: "Color Contrast Checker",
    href: "/tools/contrast-checker",
    category: "Design",
    icon: Contrast,
    description: "Check WCAG AA/AAA contrast ratios between text and background colors.",
    isNew: true,
  },
  {
    name: "Unit Converter",
    href: "/tools/unit-converter",
    category: "Utility",
    icon: ArrowLeftRight,
    description: "Convert length, weight, temperature and data size units instantly.",
    isNew: true,
  },
  {
    name: "HTTP Status Codes",
    href: "/tools/http-status-codes",
    category: "Reference",
    icon: Server,
    description: "A searchable reference for every standard HTTP response status code.",
    isNew: true,
  },
  {
    name: "Number Base Converter",
    href: "/tools/number-base-converter",
    category: "Developer",
    icon: Binary,
    description: "Convert numbers between binary, octal, decimal and hexadecimal live.",
    isNew: true,
  },
  {
    name: "Markdown Table Generator",
    href: "/tools/markdown-table-generator",
    category: "Developer",
    icon: Table2,
    description: "Visually build a table and export clean, correctly escaped Markdown.",
    isNew: true,
  },
];

export default function ToolsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(tools.map((tool) => tool.category))];

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const q = search.toLowerCase();

      const matchesSearch =
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);

      const matchesCategory =
        activeCategory === "All" || tool.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const newCount = tools.filter((tool) => tool.isNew).length;

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* HERO */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm">
            <Sparkles size={14} />
            {tools.length} Professional Developer Tools
          </span>

          <h1 className="mt-8 text-6xl font-black">
            Developer
            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Tools Hub
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-400">
            Everything a developer needs in one place. JSON utilities, an AI
            Resume Analyzer, JWT tools, a Regex Tester, a Hash Generator, unit
            and base converters, DSA helpers, a Resume Builder and more — all
            free, all running in your browser.
          </p>
        </div>

        {/* SEARCH */}
        <div className="relative mb-10">
          <Search
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools by name, category or what you need to do..."
            className="w-full rounded-2xl bg-white/[0.03] border border-white/10 pl-12 pr-5 py-4 outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl border transition ${
                activeCategory === category
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white/[0.03] border-white/10 hover:border-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-4 gap-5 mb-14">
          <StatCard title="Tools" value={String(tools.length)} />
          <StatCard title="Categories" value={String(categories.length - 1)} />
          <StatCard title="New This Update" value={String(newCount)} />
          <StatCard title="Cost" value="Free" />
        </div>

        {/* GRID */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-20 rounded-3xl border border-white/10 bg-white/[0.03]">
            <p className="text-gray-400">
              No tools match &ldquo;{search}&rdquo;. Try a different search or category.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="
                    group
                    relative
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    p-7
                    hover:border-blue-500/30
                    hover:bg-white/[0.05]
                    transition
                  "
                >
                  {tool.isNew && (
                    <span className="absolute top-6 right-6 inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      New
                    </span>
                  )}

                  <div className="mb-5">
                    <Icon
                      size={42}
                      className="
                        text-blue-400
                        transition
                        group-hover:scale-110
                        group-hover:text-blue-300
                      "
                    />
                  </div>

                  <span className="inline-flex px-3 py-1 rounded-full text-xs border border-white/10 bg-white/[0.04] text-gray-400">
                    {tool.category}
                  </span>

                  <h2 className="text-2xl font-bold mt-4 group-hover:text-blue-400 transition">
                    {tool.name}
                  </h2>

                  <p className="text-gray-400 mt-3">{tool.description}</p>

                  <div className="mt-6 text-blue-400 font-medium">
                    Open Tool →
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-4xl font-black mt-2">{value}</h2>
    </div>
  );
}
