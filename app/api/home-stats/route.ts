import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { problems } from "@/data/problems";
import { curatedExperienceCount, visibleExperiences } from "@/lib/experiences";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [tutorials, projects, experiences, jobs] = await Promise.all([
      prisma.blog.count(),
      prisma.project.count(),
      prisma.experience.count({ where: visibleExperiences }),
      prisma.job.count(),
    ]);

    const stats = {
      subscribers: "10K+",
      tutorials,
      codingProblems: problems.length,
      projects,
      experiences: experiences + curatedExperienceCount,
      jobs,
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error("GET HOME STATS ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}