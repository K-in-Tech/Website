"use client";

import { useEffect, useState } from "react";

import Container from "@/components/layout/container";
import ErrorState from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import ProfileHero from "./components/ProfileHero";
import StatsGrid from "./components/StatsGrid";
import ActivityChart from "./components/ActivityChart";
import DifficultyChart from "./components/DifficultyChart";
import Achievements from "./components/Achievements";
import MyContent from "./components/MyContent";
import RecentSolved from "./components/RecentSolved";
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

  const deleteBlog = async (id: string) => {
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
  };

  if (loading) {
    return (
      <Container className="space-y-4 py-8 sm:space-y-6 sm:py-10">
        <div className="flex items-center gap-5">
          <Skeleton className="size-16 rounded-2xl sm:size-20" />
          <div className="space-y-3">
            <Skeleton className="h-7 w-44" />
            <Skeleton className="h-4 w-56" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          <Skeleton className="h-80 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <Skeleton className="h-72 rounded-2xl" />
          <Skeleton className="h-72 rounded-2xl" />
        </div>
      </Container>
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

  const solved = {
    total: data.solved?.total || 0,
    easy: data.solved?.easy || 0,
    medium: data.solved?.medium || 0,
    hard: data.solved?.hard || 0,
  };

  const counts = {
    blogs: data.stats?.blogs || 0,
    projects: data.stats?.projects || 0,
    experiences: data.stats?.experiences || 0,
    jobs: data.stats?.jobs || 0,
  };

  return (
    <Container className="space-y-4 py-8 sm:space-y-6 sm:py-10">
      <ProfileHero
        name={getDisplayName()}
        imageUrl={data.user?.imageUrl}
        xp={data.xp || 0}
        onProfileUpdated={(user) =>
          setData((prev: typeof data) => ({
            ...prev,
            user: { ...prev.user, name: user.name, imageUrl: user.image },
          }))
        }
      />

      <StatsGrid
        solved={solved.total}
        streak={data.streak || 0}
        roadmaps={data.stats?.roadmaps || 0}
        bookmarks={data.stats?.bookmarks || 0}
      />

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
        <ActivityChart data={data.chartData || []} className="lg:col-span-2" />
        <DifficultyChart
          easy={solved.easy}
          medium={solved.medium}
          hard={solved.hard}
        />
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <RecentSolved solved={data.recentSolved || []} />
        <RecentRoadmaps roadmaps={data.recentRoadmaps || []} />
      </div>

      <MyContent
        blogs={data.recentBlogs || []}
        projects={data.recentProjects || []}
        experiences={data.recentExperiences || []}
        jobs={data.recentJobs || []}
        counts={counts}
        onDeleteBlog={deleteBlog}
      />

      <Achievements
        xp={data.xp || 0}
        solved={solved.total}
        easy={solved.easy}
        medium={solved.medium}
        hard={solved.hard}
        blogs={counts.blogs}
        projects={counts.projects}
      />
    </Container>
  );
}
