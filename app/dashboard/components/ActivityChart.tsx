"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Code2 } from "lucide-react";
import { EmptyState, Panel } from "./Panel";

const DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

type ChartData = {
  date: string;
  solved: number;
};

// The API groups by UTC day, so labels are formatted in UTC too.
function formatDay(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

// The API only returns days with activity. Fill the gaps so that
// quiet days show as empty instead of being skipped.
function lastDays(data: ChartData[]) {
  const byDate = new Map(data.map((d) => [d.date, d.solved]));
  const now = Date.now();

  return Array.from({ length: DAYS }, (_, i) => {
    const date = new Date(now - (DAYS - 1 - i) * DAY_MS)
      .toISOString()
      .split("T")[0];

    return { date, solved: byDate.get(date) || 0 };
  });
}

export default function ActivityChart({
  data,
  className,
}: {
  data: ChartData[];
  className?: string;
}) {
  const days = lastDays(data);
  const total = days.reduce((sum, day) => sum + day.solved, 0);

  return (
    <Panel
      title="Activity"
      description={`${total} ${
        total === 1 ? "problem" : "problems"
      } solved in the last ${DAYS} days`}
      className={className}
    >
      {total === 0 ? (
        <EmptyState
          icon={Code2}
          message="Solve a problem to see your activity here."
          href="/coding"
          cta="Browse problems"
        />
      ) : (
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={days}
              margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
              barCategoryGap={2}
            >
              <CartesianGrid stroke="rgb(255 255 255 / 0.07)" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDay}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                minTickGap={40}
              />
              <YAxis
                width={28}
                allowDecimals={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgb(255 255 255 / 0.05)" }}
                labelFormatter={(label) => formatDay(String(label))}
                formatter={(value) => [String(value), "Solved"]}
                contentStyle={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  fontSize: 13,
                }}
                itemStyle={{ color: "var(--foreground)" }}
                labelStyle={{ color: "var(--muted-foreground)" }}
              />
              <Bar
                dataKey="solved"
                fill="#6366f1"
                radius={[4, 4, 0, 0]}
                maxBarSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}
