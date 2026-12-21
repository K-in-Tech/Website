import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { roadmaps } from "@/data/roadmaps";

export const dynamic = "force-dynamic";

const userIncludes = {
  blogs: {
    orderBy: { createdAt: "desc" as const },
    take: 5,
  },

  projects: {
    orderBy: { createdAt: "desc" as const },
    take: 5,
  },

  experiences: {
    orderBy: { createdAt: "desc" as const },
    take: 5,
  },

  jobs: {
    orderBy: { createdAt: "desc" as const },
    take: 5,
  },

  solved: {
    orderBy: { createdAt: "desc" as const },
  },

  roadmapEnrollments: {
    orderBy: { createdAt: "desc" as const },
    take: 5,
  },

  bookmarks: true,
  notes: true,

  _count: {
    select: {
      blogs: true,
      projects: true,
      experiences: true,
      jobs: true,
      bookmarks: true,
      notes: true,
      roadmapEnrollments: true,
    },
  },
};

export async function GET() {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },

      include: userIncludes,
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    // ==================================
    // SOLVED STATS
    // ==================================

    const easySolved = user.solved.filter(
      (p) => p.difficulty === "Easy"
    ).length;

    const mediumSolved = user.solved.filter(
      (p) => p.difficulty === "Medium"
    ).length;

    const hardSolved = user.solved.filter(
      (p) => p.difficulty === "Hard"
    ).length;

    const totalSolved =
      easySolved +
      mediumSolved +
      hardSolved;

    // ==================================
    // ACTIVITY CHART
    // ==================================

    const chartMap = new Map<
      string,
      number
    >();

    user.solved.forEach((item) => {
      const date = item.createdAt
        .toISOString()
        .split("T")[0];

      chartMap.set(
        date,
        (chartMap.get(date) || 0) + 1
      );
    });

    const chartData = Array.from(
      chartMap.entries()
    ).map(([date, solved]) => ({
      date,
      solved,
    }));

    const heatmap = Array.from(
      chartMap.entries()
    ).map(([date, count]) => ({
      date,
      count,
    }));

    const recentSolved =
      user.solved.slice(0, 10);

    // ==================================
    // ENROLLED ROADMAPS
    // ==================================

    const recentRoadmaps = user.roadmapEnrollments.map((enrollment) => {
      const roadmap = roadmaps.find(
        (r) => r.slug === enrollment.roadmapSlug
      );

      return {
        slug: enrollment.roadmapSlug,
        enrolledAt: enrollment.createdAt,
        title: roadmap?.title || enrollment.roadmapSlug,
        description: roadmap?.description || "",
        category: roadmap?.category || "",
        difficulty: roadmap?.difficulty || "",
        duration: roadmap?.duration || "",
      };
    });

    // ==================================
    // RESPONSE
    // ==================================

    return NextResponse.json({
      success: true,

      user: {
        id: user.id,
        name:
          user.name ||
          "Developer",

        email:
          user.email || null,

        imageUrl:
          user.image || null,
      },

      xp: user.xp,

      streak:
        user.streak || 0,

      solved: {
        easy: easySolved,
        medium: mediumSolved,
        hard: hardSolved,
        total: totalSolved,
      },

      stats: {
        solved: totalSolved,

        easySolved,

        mediumSolved,

        hardSolved,

        blogs:
          user._count.blogs,

        projects:
          user._count.projects,

        experiences:
          user._count.experiences,

        jobs:
          user._count.jobs,

        notes:
          user._count.notes,

        bookmarks:
          user._count.bookmarks,

        roadmaps:
          user._count.roadmapEnrollments,

        xp: user.xp,
      },

      recentBlogs:
        user.blogs,

      recentProjects:
        user.projects,

      recentExperiences:
        user.experiences,

      recentJobs:
        user.jobs,

      recentSolved,

      recentRoadmaps,

      chartData,

      heatmap,
    });
  } catch (error) {
    console.error(
      "DASHBOARD ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to load dashboard",
      },
      {
        status: 500,
      }
    );
  }
}