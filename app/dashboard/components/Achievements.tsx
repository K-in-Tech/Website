import {
  BookOpen,
  Check,
  Crown,
  Flame,
  Gem,
  Leaf,
  Medal,
  Mountain,
  PenSquare,
  Rocket,
  Swords,
  Target,
  Zap,
} from "lucide-react";
import { Panel } from "./Panel";

type Props = {
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  blogs: number;
  projects: number;
  xp: number;
};

export default function Achievements({
  solved,
  easy,
  medium,
  hard,
  blogs,
  projects,
  xp,
}: Props) {
  const achievements = [
    { title: "First Blood", icon: Target, value: solved, goal: 1, description: "Solve your first problem" },
    { title: "Problem Solver", icon: Medal, value: solved, goal: 10, description: "Solve 10 coding problems" },
    { title: "Algorithm Master", icon: Flame, value: solved, goal: 50, description: "Solve 50 coding problems" },
    { title: "Easy Crusher", icon: Leaf, value: easy, goal: 25, description: "Solve 25 easy problems" },
    { title: "Medium Warrior", icon: Swords, value: medium, goal: 20, description: "Solve 20 medium problems" },
    { title: "Hard Challenger", icon: Mountain, value: hard, goal: 10, description: "Solve 10 hard problems" },
    { title: "Tech Writer", icon: PenSquare, value: blogs, goal: 5, description: "Publish 5 blogs" },
    { title: "Content Creator", icon: BookOpen, value: blogs, goal: 10, description: "Publish 10 blogs" },
    { title: "Builder", icon: Rocket, value: projects, goal: 1, description: "Publish first project" },
    { title: "Startup Founder", icon: Gem, value: projects, goal: 5, description: "Publish 5 projects" },
    { title: "XP Hunter", icon: Zap, value: xp, goal: 500, description: "Reach 500 XP" },
    { title: "Legend", icon: Crown, value: xp, goal: 1000, description: "Reach 1000 XP" },
  ];

  const unlockedCount = achievements.filter((a) => a.value >= a.goal).length;

  return (
    <Panel
      title="Achievements"
      description={`${unlockedCount} of ${achievements.length} unlocked`}
    >
      <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map(({ title, icon: Icon, value, goal, description }) => {
          const unlocked = value >= goal;

          return (
            <li key={title} className="flex items-center gap-3">
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                  unlocked
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "bg-white/5 text-muted-foreground"
                }`}
              >
                <Icon className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <p className="truncate font-medium">{title}</p>
                  {unlocked ? (
                    <span className="flex shrink-0 items-center gap-1 text-xs text-indigo-300">
                      <Check className="size-3.5" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                      {value} / {goal}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {description}
                </p>
                <div
                  aria-hidden
                  className="mt-2 h-1 overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${Math.min(value / goal, 1) * 100}%` }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
