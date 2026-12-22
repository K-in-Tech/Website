"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  ChevronDown,
  Code2,
  FolderGit2,
  MessageSquareQuote,
  PenSquare,
  Plus,
} from "lucide-react";
import EditProfileDialog from "@/components/profile/EditProfileDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const XP_PER_LEVEL = 100;

const createLinks = [
  { label: "Write a blog", href: "/blogs/new", icon: PenSquare },
  { label: "Publish a project", href: "/projects/new", icon: FolderGit2 },
  {
    label: "Share an experience",
    href: "/experiences/new",
    icon: MessageSquareQuote,
  },
  { label: "Post a job", href: "/jobs/new", icon: Briefcase },
];

type Props = {
  name: string;
  imageUrl?: string | null;
  xp: number;
  onProfileUpdated?: (user: { name: string; image: string | null }) => void;
};

export default function ProfileHero({
  name,
  imageUrl,
  xp,
  onProfileUpdated,
}: Props) {
  const router = useRouter();
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpInLevel = xp % XP_PER_LEVEL;

  return (
    <section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center gap-4 sm:gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            imageUrl ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=312e81&color=ffffff&size=160`
          }
          alt=""
          className="size-16 shrink-0 rounded-2xl bg-indigo-950 object-cover ring-1 ring-white/10 sm:size-20"
        />

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-bold sm:text-3xl">{name}</h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="font-medium text-indigo-300">Level {level}</span>
            <span className="text-muted-foreground tabular-nums">
              {xp.toLocaleString()} XP · {XP_PER_LEVEL - xpInLevel} to level{" "}
              {level + 1}
            </span>
          </div>

          <div
            role="progressbar"
            aria-label={`Progress to level ${level + 1}`}
            aria-valuemin={0}
            aria-valuemax={XP_PER_LEVEL}
            aria-valuenow={xpInLevel}
            className="mt-2 h-1.5 max-w-72 overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-indigo-500"
              style={{ width: `${(xpInLevel / XP_PER_LEVEL) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 [&>*]:h-10 [&>*]:rounded-xl [&>*]:px-4 [&>*]:py-0 [&>*]:text-sm">
        <Link
          href="/coding"
          className="inline-flex items-center gap-2 bg-indigo-600 font-semibold text-white transition hover:bg-indigo-500"
        >
          <Code2 className="size-4" />
          Solve a problem
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex items-center gap-2 border border-white/10 bg-white/5 font-semibold transition hover:bg-white/10">
            <Plus className="size-4" />
            Create
            <ChevronDown className="size-4 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={8} className="w-52">
            {createLinks.map(({ label, href, icon: Icon }) => (
              <DropdownMenuItem key={href} onClick={() => router.push(href)}>
                <Icon />
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <EditProfileDialog onUpdated={onProfileUpdated} />
      </div>
    </section>
  );
}
