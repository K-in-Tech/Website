import Link from "next/link";
import { ChevronRight, Map } from "lucide-react";
import { EmptyState, Panel, PanelLink } from "./Panel";

type Roadmap = {
  slug: string;
  title: string;
  category?: string;
  difficulty?: string;
  duration?: string;
};

export default function RecentRoadmaps({ roadmaps }: { roadmaps: Roadmap[] }) {
  return (
    <Panel
      title="Your roadmaps"
      action={<PanelLink href="/roadmaps">All roadmaps</PanelLink>}
    >
      {roadmaps.length === 0 ? (
        <EmptyState
          icon={Map}
          message="Join a roadmap to follow it from here."
          href="/roadmaps"
          cta="Explore roadmaps"
        />
      ) : (
        <ul className="-mx-2">
          {roadmaps.map((roadmap) => (
            <li key={roadmap.slug}>
              <Link
                href={`/roadmaps/${roadmap.slug}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition hover:bg-white/5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{roadmap.title}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {[roadmap.category, roadmap.difficulty, roadmap.duration]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
