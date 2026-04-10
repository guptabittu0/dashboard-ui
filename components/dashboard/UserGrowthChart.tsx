"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ChartCard, CHART_COLORS } from "@/components/ui/ChartCard";
import { userGrowthData } from "@/lib/mock-data";

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border/50 bg-popover/95 px-4 py-3 shadow-xl backdrop-blur-sm">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs capitalize text-muted-foreground">
              {entry.dataKey === "newUsers" ? "New Users" : entry.dataKey === "churnedUsers" ? "Churned" : entry.dataKey}
            </span>
          </div>
          <span className="text-sm font-semibold">
            {entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function UserGrowthChart() {
  return (
    <ChartCard
      title="User Growth"
      description="New users vs churned users per month"
      chartHeight={320}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={userGrowthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            strokeOpacity={0.5}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            dx={-5}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingBottom: 12 }}
          />
          <Bar
            dataKey="newUsers"
            name="New Users"
            fill={CHART_COLORS[1]}
            radius={[4, 4, 0, 0]}
            barSize={16}
          />
          <Bar
            dataKey="churnedUsers"
            name="Churned"
            fill={CHART_COLORS[4]}
            radius={[4, 4, 0, 0]}
            barSize={16}
            opacity={0.7}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
