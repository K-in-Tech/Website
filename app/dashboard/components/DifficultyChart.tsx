import { Panel } from "./Panel";

type Props = {
  easy: number;
  medium: number;
  hard: number;
};

export default function DifficultyChart({ easy, medium, hard }: Props) {
  const total = easy + medium + hard;

  const levels = [
    { name: "Easy", value: easy, color: "bg-teal-600" },
    { name: "Medium", value: medium, color: "bg-amber-600" },
    { name: "Hard", value: hard, color: "bg-rose-600" },
  ];

  return (
    <Panel title="Difficulty" description="Solved problems by level">
      <div
        aria-hidden
        className="flex h-3 gap-0.5 overflow-hidden rounded-full"
      >
        {total === 0 ? (
          <div className="flex-1 bg-white/10" />
        ) : (
          levels
            .filter((level) => level.value > 0)
            .map((level) => (
              <div
                key={level.name}
                className={`min-w-1 ${level.color}`}
                style={{ flexGrow: level.value }}
              />
            ))
        )}
      </div>

      <dl className="mt-5 flex flex-1 flex-col justify-around divide-y divide-white/5">
        {levels.map((level) => (
          <div key={level.name} className="flex items-center gap-3 py-3">
            <span className={`size-2.5 rounded-full ${level.color}`} />
            <dt className="flex-1 text-sm">{level.name}</dt>
            <dd className="text-sm tabular-nums">
              <span className="font-semibold">{level.value}</span>
              <span className="ml-3 inline-block w-10 text-right text-muted-foreground">
                {total ? Math.round((level.value / total) * 100) : 0}%
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
