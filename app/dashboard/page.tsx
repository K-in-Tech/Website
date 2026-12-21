"use client";

import { useEffect, useState } from "react";

import ErrorState from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import ProfileHero from "./components/ProfileHero";
import QuickActions from "./components/QuickActions";
import StatsGrid from "./components/StatsGrid";
import ActivityChart from "./components/ActivityChart";
import DifficultyChart from "./components/DifficultyChart";
import Achievements from "./components/Achievements";
import RecentSolved from "./components/RecentSolved";
import RecentProjects from "./components/RecentProjects";
import RecentBlogs from "./components/RecentBlogs";
import RecentExperiences from "./components/RecentExperiences";
import RecentJobs from "./components/RecentJobs";
import RecentRoadmaps from "./components/RecentRoadmaps";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/dashboard", {
        cache: "no-store",
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to load dashboard");
      }

      setData(json);
    } catch (error) {
      console.error(error);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 SAFE NAME RESOLVER (IMPORTANT FIX)
  const getDisplayName = () => {
    const user = data?.user;

    return (
      user?.fullName ||
      user?.name ||
      user?.firstName ||
      user?.username ||
      user?.email ||
      "User"
    );
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">

          {/* HERO */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <Skeleton className="h-[110px] w-[110px] rounded-full" />
                <div className="space-y-3 text-center sm:text-left">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-8 w-48" />
                  <div className="flex justify-center gap-2 sm:justify-start">
                    <Skeleton className="h-6 w-20 rounded-full" />
                    <Skeleton className="h-6 w-28 rounded-full" />
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Skeleton className="h-11 w-32 rounded-xl" />
                <Skeleton className="h-11 w-32 rounded-xl" />
                <Skeleton className="h-11 w-28 rounded-xl" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-2xl" />
              ))}
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>

          {/* STATS GRID */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[...Array(11)].map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>

          {/* CHARTS */}
          <div className="grid gap-6 xl:grid-cols-2">
            <Skeleton className="h-80 rounded-3xl" />
            <Skeleton className="h-80 rounded-3xl" />
          </div>

          {/* RECENT SECTIONS */}
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-3xl" />
          ))}

        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <ErrorState
        message="Couldn't load your dashboard data. Please try again."
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">

        {/* HERO */}
        <ProfileHero
          name={getDisplayName()}
          imageUrl={data.user?.imageUrl}
          xp={data.xp || 0}
          streak={data.streak || 0}
          solved={data.solved?.total || 0}
          blogs={data.stats?.blogs || 0}
          projects={data.stats?.projects || 0}
          experiences={data.stats?.experiences || 0}
          jobs={data.stats?.jobs || 0}
          onProfileUpdated={(user) =>
            setData((prev: typeof data) => ({
              ...prev,
              user: { ...prev.user, name: user.name, imageUrl: user.image },
            }))
          }
        />

        {/* ACTIONS */}
        <QuickActions />

        {/* STATS */}
        <StatsGrid
          xp={data.xp || 0}
          streak={data.streak || 0}
          solved={data.solved?.total || 0}
          easy={data.solved?.easy || 0}
          medium={data.solved?.medium || 0}
          hard={data.solved?.hard || 0}
          blogs={data.stats?.blogs || 0}
          projects={data.stats?.projects || 0}
          experiences={data.stats?.experiences || 0}
          jobs={data.stats?.jobs || 0}
          bookmarks={data.stats?.bookmarks || 0}
          roadmaps={data.stats?.roadmaps || 0}
        />

        {/* CHARTS */}
        <div className="grid xl:grid-cols-2 gap-6">
          <ActivityChart data={data.chartData || []} />

          <DifficultyChart
            easy={data.solved?.easy || 0}
            medium={data.solved?.medium || 0}
            hard={data.solved?.hard || 0}
          />
        </div>

        {/* ACHIEVEMENTS */}
        <Achievements
  xp={data.xp || 0}
  solved={data.solved?.total || 0}
  blogs={data.stats?.blogs || 0}
  projects={data.stats?.projects || 0}
  easy={data.solved?.easy || 0}
  medium={data.solved?.medium || 0}
  hard={data.solved?.hard || 0}
/>

        {/* RECENT SOLVED */}
        <RecentSolved solved={data.recentSolved || []} />

        {/* ROADMAPS */}
        <RecentRoadmaps roadmaps={data.recentRoadmaps || []} />

        {/* PROJECTS */}
        <RecentProjects projects={data.recentProjects || []} />

        {/* EXPERIENCES */}
        <RecentExperiences experiences={data.recentExperiences || []} />

        {/* JOBS */}
        <RecentJobs jobs={data.recentJobs || []} />

        {/* BLOGS */}
        <RecentBlogs
          blogs={data.recentBlogs || []}
          onDelete={async (id) => {
            const ok = confirm("Delete this blog?");
            if (!ok) return;

            try {
              const res = await fetch(`/api/blogs/${id}`, {
                method: "DELETE",
              });

              if (!res.ok) throw new Error();

              loadDashboard();
            } catch {
              alert("Failed to delete blog");
            }
          }}
        />

      </div>
    </main>
  );
}