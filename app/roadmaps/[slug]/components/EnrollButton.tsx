"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { CheckCircle2, Loader2, Rocket } from "lucide-react";

export default function EnrollButton({
  slug,
}: {
  slug: string;
}) {
  const router = useRouter();
  const { status } = useSession();
  const isSignedIn = status === "authenticated";
  const isLoaded = status !== "loading";

  const [enrolled, setEnrolled] = useState(false);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;

    async function checkEnrollment() {
      try {
        if (isSignedIn) {
          const res = await fetch("/api/roadmaps/enroll");
          const data = await res.json();
          setEnrolled(
            Array.isArray(data?.enrolled) && data.enrolled.includes(slug)
          );
        }
      } catch {
        // ignore — defaults to not-enrolled
      } finally {
        setChecking(false);
      }
    }

    checkEnrollment();
  }, [isLoaded, isSignedIn, slug]);

  const toggleEnroll = async () => {
    if (!isSignedIn) {
      router.push(
        `/sign-in?redirect_url=${encodeURIComponent(`/roadmaps/${slug}`)}`
      );
      return;
    }

    const next = !enrolled;

    try {
      setSaving(true);

      const res = await fetch("/api/roadmaps/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roadmapSlug: slug,
          enrolled: next,
        }),
      });

      if (res.ok) {
        setEnrolled(next);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <button
      onClick={toggleEnroll}
      disabled={checking || saving}
      className={`inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-medium transition disabled:opacity-60 ${
        enrolled
          ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15"
          : "bg-indigo-500 text-white hover:bg-indigo-400"
      }`}
    >
      {saving || checking ? (
        <Loader2 className="size-4 animate-spin" />
      ) : enrolled ? (
        <CheckCircle2 className="size-4" />
      ) : (
        <Rocket className="size-4" />
      )}
      {checking
        ? "Loading..."
        : enrolled
        ? "Enrolled"
        : "Enroll in Roadmap"}
    </button>
  );
}
