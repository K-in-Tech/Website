import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(
  req: Request
) {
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

    const body =
      await req.json();

    const xp =
      Number(body?.xp) || 0;

    if (xp <= 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "XP must be greater than 0",
        },
        {
          status: 400,
        }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: userId,
        },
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

    const updatedUser =
      await prisma.user.update({
        where: {
          id: user.id,
        },

        data: {
          xp: {
            increment: xp,
          },
        },

        select: {
          id: true,
          name: true,
          xp: true,
          streak: true,
        },
      });

    return NextResponse.json({
      success: true,

      message:
        "XP updated successfully",

      user: updatedUser,
    });
  } catch (error) {
    console.error(
      "UPDATE XP ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to update XP",
      },
      {
        status: 500,
      }
    );
  }
}