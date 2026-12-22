import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { Prisma } from "@prisma/client";
import {
  filterCuratedExperiences,
  mergeByDate,
  visibleExperiences,
} from "@/lib/experiences";

export const dynamic = "force-dynamic";

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// ======================================
// GET EXPERIENCES
// ======================================

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 10);
    const company = searchParams.get("company");
    const outcome = searchParams.get("outcome");
    const search = searchParams.get("search");

    const skip = (page - 1) * limit;

    const where: Prisma.ExperienceWhereInput = { ...visibleExperiences };

    if (company && company !== "all") {
      where.company = company;
    }

    if (outcome && outcome !== "all") {
      where.outcome = outcome;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
        { role: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ];
    }

    const curated = filterCuratedExperiences({ company, outcome, search });

    const [posts, postCount] = await Promise.all([
      prisma.experience.findMany({
        where,
        orderBy: { createdAt: "desc" },
        // Curated entries are merged in below, so read every post up to this page.
        take: skip + limit,
        include: {
          author: {
            select: { id: true, name: true, image: true },
          },
        },
      }),

      prisma.experience.count({ where }),
    ]);

    const experiences = mergeByDate(posts, curated).slice(skip, skip + limit);
    const total = postCount + curated.length;

    return NextResponse.json({
      success: true,
      experiences,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("GET EXPERIENCES ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch experiences",
      },
      { status: 500 }
    );
  }
}

// ======================================
// CREATE EXPERIENCE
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

    const { title, company, role, outcome, difficulty, content, tags } = body;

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

    if (!role?.trim()) {
      return NextResponse.json(
        { success: false, error: "Role is required" },
        { status: 400 }
      );
    }

    if (!content?.trim()) {
      return NextResponse.json(
        { success: false, error: "Content is required" },
        { status: 400 }
      );
    }

    let slug = generateSlug(`${title}-${company}`);

    const existingSlug = await prisma.experience.findUnique({
      where: { slug },
    });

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

    const experience = await prisma.experience.create({
      data: {
        title,
        company,
        role,
        outcome: outcome || "In Process",
        difficulty: difficulty || "Medium",
        content,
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
      data: { xp: { increment: 25 } },
    });

    return NextResponse.json({ success: true, experience });
  } catch (error) {
    console.error("CREATE EXPERIENCE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to create experience",
      },
      { status: 500 }
    );
  }
}
