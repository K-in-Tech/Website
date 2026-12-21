import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// ======================================
// GET JOBS
// ======================================

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 10);
    const workType = searchParams.get("workType");
    const employmentType = searchParams.get("employmentType");
    const search = searchParams.get("search");

    const skip = (page - 1) * limit;

    const where: Prisma.JobWhereInput = {};

    if (workType && workType !== "all") {
      where.workType = workType;
    }

    if (employmentType && employmentType !== "all") {
      where.employmentType = employmentType;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: {
          author: {
            select: { id: true, name: true, image: true },
          },
        },
      }),

      prisma.job.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      jobs,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("GET JOBS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch jobs",
      },
      { status: 500 }
    );
  }
}

// ======================================
// CREATE JOB
// ======================================

export async function POST(req: Request) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();

    const {
      title,
      company,
      location,
      workType,
      employmentType,
      description,
      applyUrl,
      isReferral,
      tags,
    } = body;

    if (!title?.trim()) {
      return NextResponse.json(
        { success: false, error: "Title is required" },
        { status: 400 }
      );
    }

    if (!company?.trim()) {
      return NextResponse.json(
        { success: false, error: "Company is required" },
        { status: 400 }
      );
    }

    if (!description?.trim()) {
      return NextResponse.json(
        { success: false, error: "Description is required" },
        { status: 400 }
      );
    }

    if (!applyUrl?.trim()) {
      return NextResponse.json(
        { success: false, error: "Apply link is required" },
        { status: 400 }
      );
    }

    let slug = generateSlug(`${title}-${company}`);

    const existingSlug = await prisma.job.findUnique({ where: { slug } });

    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    const job = await prisma.job.create({
      data: {
        title,
        company,
        location: location || "Remote",
        workType: workType || "Remote",
        employmentType: employmentType || "Full-time",
        description,
        applyUrl,
        isReferral: !!isReferral,
        slug,
        tags: Array.isArray(tags) ? tags.join(",") : tags || "",
        authorId: user.id,
      },

      include: {
        author: {
          select: { id: true, name: true, image: true },
        },
      },
    });

    await prisma.user.update({
      where: { id: user.id },
      data: { xp: { increment: 10 } },
    });

    return NextResponse.json({ success: true, job });
  } catch (error) {
    console.error("CREATE JOB ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to create job",
      },
      { status: 500 }
    );
  }
}
