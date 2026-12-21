import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const publicRoutes = [
  "/",
  "/sign-in",
  "/sign-up",

  // marketing / content pages
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/blogs",
  "/projects",
  "/roadmaps",
  "/coding",
  "/tools",
  "/leaderboard",
  "/u",
  "/jobs",
  "/experiences",

  // read-only / public APIs
  "/api/auth",
  "/api/register",
  "/api/blogs",
  "/api/leaderboard",
  "/api/projects",
  "/api/home-stats",
  "/api/subscribe",
  "/api/jobs",
  "/api/experiences",
];

const protectedRoutes = [
  "/dashboard",
  "/bookmarks",
  "/projects/new",
  "/blogs/new",
  "/blogs/edit",
  "/jobs/new",
  "/experiences/new",
];

function matchesPrefix(pathname: string, prefixes: string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProtectedPage = matchesPrefix(pathname, protectedRoutes);
  const isPublicRoute = matchesPrefix(pathname, publicRoutes);

  if (isPublicRoute && !isProtectedPage) {
    return NextResponse.next();
  }

  const session = await auth();

  if (!session?.user) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const signInUrl = new URL("/sign-in", req.url);
    signInUrl.searchParams.set("redirect_url", req.url);

    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next
     * - static files
     * - images
     */
    "/((?!_next|.*\\..*).*)",
    "/api/(.*)",
  ],
};
