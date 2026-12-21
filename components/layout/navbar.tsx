"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Bookmark,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Pencil,
} from "lucide-react";
import { useProgress } from "@/store/use-progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import EditProfileDialog from "@/components/profile/EditProfileDialog";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const isSignedIn = !!session;
  const isLoaded = status !== "loading";
  const displayName = session?.user?.name || session?.user?.email || "User";
  const initial = displayName[0].toUpperCase();

  const xp = useProgress((state) => state.xp);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const openEditProfile = () => {
    // Deferred so the dropdown/mobile menu finishes closing first,
    // otherwise its own close handling immediately dismisses the dialog too.
    setTimeout(() => setEditProfileOpen(true), 0);
  };

  const navLinks = [
    {
      href: "/blogs",
      label: "Blogs",
    },
    {
      href: "/projects",
      label: "Projects",
    },
    {
      href: "/roadmaps",
      label: "Roadmaps",
    },
    {
      href: "/coding",
      label: "Coding",
    },
    {
      href: "/tools",
      label: "Tools",
    },
    {
      href: "/experiences",
      label: "Experiences",
    },
    {
      href: "/jobs",
      label: "Jobs",
    },
    {
      href: "/leaderboard",
      label: "Leaderboard",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-18 items-center justify-between">

          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600 text-lg font-black text-white shadow-lg shadow-blue-500/20">
              K
            </div>

            <div>
              <h1 className="text-lg font-bold text-white">
                K in Tech
              </h1>

              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                Learn • Build • Grow
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${active
                      ? "bg-white/10 text-white"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="hidden lg:flex items-center gap-3">

            {!isLoaded ? (
              <div className="text-sm text-gray-500">
                Loading...
              </div>
            ) : !isSignedIn ? (
              <>
                <Link
                  href="/sign-in"
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="flex items-center gap-2 rounded-full border border-white/10 py-1 pr-3 pl-1 text-sm text-gray-200 transition hover:bg-white/5 data-open:bg-white/5"
                >
                  {session?.user?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt={displayName}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
                      {initial}
                    </div>
                  )}
                  <span className="max-w-32 truncate font-medium">
                    {displayName}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-gray-500" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" sideOffset={10} className="w-56">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <div className="truncate text-sm font-semibold text-foreground">
                        {session?.user?.name || "Developer"}
                      </div>
                      {session?.user?.email && (
                        <div className="truncate text-xs text-muted-foreground">
                          {session.user.email}
                        </div>
                      )}
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                    <LayoutDashboard />
                    Dashboard
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => router.push("/bookmarks")}>
                    <Bookmark />
                    Bookmarks
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={openEditProfile}>
                    <Pencil />
                    Edit Profile
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    <LogOut />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {isSignedIn && (
            <EditProfileDialog
              showTrigger={false}
              open={editProfileOpen}
              onOpenChange={setEditProfileOpen}
            />
          )}

          {/* MOBILE BUTTON */}
          <button
            onClick={() =>
              setMobileOpen(!mobileOpen)
            }
            className="lg:hidden rounded-xl border border-white/10 p-2 text-white"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden">
          <div className="space-y-2 px-6 py-5">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={`block rounded-xl px-4 py-3 transition ${pathname === link.href
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:bg-white/5"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            {isSignedIn && (
              <>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3">
                  {session?.user?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt={displayName}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white">
                      {initial}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">
                      {session?.user?.name || "Developer"}
                    </div>
                    {session?.user?.email && (
                      <div className="truncate text-xs text-gray-500">
                        {session.user.email}
                      </div>
                    )}
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-white"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>

                <Link
                  href="/bookmarks"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-gray-300 hover:bg-white/5"
                >
                  <Bookmark className="h-4 w-4" />
                  Bookmarks
                </Link>

                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openEditProfile();
                  }}
                  className="flex w-full items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-left text-gray-300 hover:bg-white/5"
                >
                  <Pencil className="h-4 w-4" />
                  Edit Profile
                </button>

                <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 px-4 py-3 font-medium text-purple-300">
                  ⚡ {xp.toLocaleString()} XP
                </div>
              </>
            )}

            {!isLoaded ? (
              <div className="text-gray-500">
                Loading...
              </div>
            ) : !isSignedIn ? (
              <div className="flex gap-3 pt-2">
                <Link
                  href="/sign-in"
                  className="rounded-xl border border-white/10 px-4 py-2 text-gray-300"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-white"
                >
                  Get Started
                </Link>
              </div>
            ) : (
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="flex w-full items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2 text-left text-red-400 hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}