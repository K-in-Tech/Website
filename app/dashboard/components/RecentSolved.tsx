import Link from "next/link";
import { Code2 } from "lucide-react";
import { EmptyState, Panel, PanelLink, formatDate } from "./Panel";

type SolvedProblem = {
  id: string;
  problemSlug: string;
  difficulty: string;
  createdAt: string;
};

const difficultyStyles: Record<string, string> = {
  Easy: "bg-teal-500/10 text-teal-300",
  Medium: "bg-amber-500/10 text-amber-300",
  Hard: "bg-rose-500/10 text-rose-300",
};

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function RecentSolved({ solved }: { solved: SolvedProblem[] }) {
  return (
    <Panel
      title="Recently solved"
      action={<PanelLink href="/coding">All problems</PanelLink>}
    >
      {solved.length === 0 ? (
        <EmptyState
          icon={Code2}
          message="Problems you solve will show up here."
          href="/coding"
          cta="Browse problems"
        />
      ) : (
        <ul className="-mx-2">
          {solved.slice(0, 5).map((problem) => (
            <li key={problem.id}>
              <Link
                href={`/coding/${problem.problemSlug}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition hover:bg-white/5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {titleFromSlug(problem.problemSlug)}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {formatDate(problem.createdAt)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    difficultyStyles[problem.difficulty] || "bg-white/5"
                  }`}
                >
                  {problem.difficulty}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
