import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

// ========================================
// GET ENROLLED ROADMAPS
// ========================================

export async function GET() {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json({ enrolled: [] });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        roadmapEnrollments: true,
      },
    });

    return NextResponse.json({
      enrolled: user?.roadmapEnrollments.map((e) => e.roadmapSlug) ?? [],
    });
  } catch (error) {
    console.error("GET ROADMAP ENROLLMENTS ERROR:", error);
    return NextResponse.json({ enrolled: [] });
  }
}

// ========================================
// ENROLL / UNENROLL
// ========================================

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

    const { roadmapSlug, enrolled } = await req.json();

    if (!roadmapSlug) {
      return NextResponse.json(
        { success: false, error: "roadmapSlug is required" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    if (enrolled) {
      await prisma.roadmapEnrollment.upsert({
        where: {
          userId_roadmapSlug: {
            userId: user.id,
            roadmapSlug,
          },
        },
        update: {},
        create: {
          userId: user.id,
          roadmapSlug,
        },
      });
    } else {
      await prisma.roadmapEnrollment.deleteMany({
        where: {
          userId: user.id,
          roadmapSlug,
        },
      });
    }

    return NextResponse.json({ success: true, enrolled: !!enrolled });
  } catch (error) {
    console.error("POST ROADMAP ENROLLMENT ERROR:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update enrollment" },
      { status: 500 }
    );
  }
}
