import Link from "next/link";
import { Bookmark, Code2, Flame, Map } from "lucide-react";

type Props = {
  streak: number;
  solved: number;
  bookmarks: number;
  roadmaps: number;
};

export default function StatsGrid({
  streak,
  solved,
  bookmarks,
  roadmaps,
}: Props) {
  const stats = [
    { title: "Problems solved", value: solved, icon: Code2, href: "/coding" },
    { title: "Day streak", value: streak, icon: Flame, href: "/leaderboard" },
    { title: "Roadmaps", value: roadmaps, icon: Map, href: "/roadmaps" },
    { title: "Bookmarks", value: bookmarks, icon: Bookmark, href: "/bookmarks" },
  ];

  return (
    <section
      aria-label="Your stats"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      {stats.map(({ title, value, icon: Icon, href }) => (
        <Link
          key={title}
          href={href}
          className="card-surface card-surface-hover p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2 text-muted-foreground">
            <p className="text-sm">{title}</p>
            <Icon className="size-4 shrink-0" />
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight">
            {value.toLocaleString()}
          </p>
        </Link>
      ))}
    </section>
  );
}
