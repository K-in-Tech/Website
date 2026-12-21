"use client";

import { useState } from "react";
import { Map } from "lucide-react";
import ToolShell from "../components/ToolShell";

const roadmaps = {
  frontend: {
    label: "Frontend Developer",
    steps: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "State Management",
      "Tailwind CSS",
      "Testing",
      "Deployment",
    ],
  },

  backend: {
    label: "Backend Developer",
    steps: [
      "Programming Language",
      "Node.js",
      "Express",
      "Databases",
      "Authentication",
      "REST APIs",
      "Caching",
      "Docker",
      "CI/CD",
      "Cloud Deployment",
    ],
  },

  fullstack: {
    label: "Full Stack Developer",
    steps: [
      "HTML/CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Authentication",
      "Docker",
      "AWS",
    ],
  },

  dsa: {
    label: "DSA & Interviews",
    steps: [
      "Arrays",
      "Strings",
      "Hashing",
      "Linked Lists",
      "Stacks & Queues",
      "Trees",
      "Graphs",
      "Dynamic Programming",
      "Greedy",
      "System Design Basics",
    ],
  },

  ai: {
    label: "AI Engineer",
    steps: [
      "Python",
      "Statistics",
      "NumPy",
      "Pandas",
      "Data Visualization",
      "Machine Learning",
      "Deep Learning",
      "LLMs",
      "RAG",
      "AI Deployment",
    ],
  },

  devops: {
    label: "DevOps Engineer",
    steps: [
      "Linux",
      "Networking",
      "Git",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Cloud",
      "Monitoring",
      "Security",
      "Infrastructure as Code",
    ],
  },
};

type TrackKey = keyof typeof roadmaps;

async function copyTextToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts that block the async Clipboard API.
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      return success;
    } catch {
      return false;
    }
  }
}

export default function RoadmapGeneratorPage() {
  const [selectedRoadmap, setSelectedRoadmap] = useState<TrackKey>(
    "frontend"
  );
  const [copied, setCopied] = useState(false);

  const roadmap = roadmaps[selectedRoadmap];

  const copyList = async () => {
    const text = roadmap.steps
      .map((step, i) => `${i + 1}. ${step}`)
      .join("\n");
    const success = await copyTextToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <ToolShell
      icon={Map}
      title="Roadmap Generator"
      category="Learning"
      description="Generate a learning roadmap and know exactly what to learn next for your chosen track."
    >
      {/* Track selector */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {(Object.keys(roadmaps) as TrackKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedRoadmap(key)}
            className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition ${
              selectedRoadmap === key
                ? "bg-blue-500 border-blue-500 text-white"
                : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-blue-500/30 hover:bg-white/[0.05]"
            }`}
          >
            {roadmaps[key].label}
          </button>
        ))}
      </div>

      {/* Export */}
      <div className="flex justify-center mb-10">
        <button
          onClick={copyList}
          className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition text-sm font-medium"
        >
          {copied ? "Copied!" : "Copy as List"}
        </button>
      </div>

      {/* Roadmap */}
      <div className="relative max-w-2xl mx-auto">
        {roadmap.steps.map((step, index) => (
          <div
            key={step}
            className="relative flex items-start gap-5 mb-8"
          >
            {/* Line */}
            {index !== roadmap.steps.length - 1 && (
              <div className="absolute left-5 top-12 w-[2px] h-20 bg-white/10" />
            )}

            {/* Circle */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center font-bold shrink-0">
              {index + 1}
            </div>

            {/* Card */}
            <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-blue-500/30 hover:bg-white/[0.05] transition">
              <h3 className="font-bold text-lg">{step}</h3>
              <p className="text-gray-400 text-sm mt-2">
                Complete this topic before moving to the next step.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <InfoCard
          title="Structured Learning"
          text="Follow a proven path without getting overwhelmed."
        />

        <InfoCard
          title="Career Focused"
          text="Learn only what matters for your chosen role."
        />

        <InfoCard
          title="Beginner Friendly"
          text="Step-by-step progression from basics to advanced."
        />
      </div>
    </ToolShell>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}
