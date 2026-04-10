"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartCard, CHART_COLORS } from "@/components/ui/ChartCard";
import { salesByCategoryData } from "@/lib/mock-data";

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border/50 bg-popover/95 px-4 py-3 shadow-xl backdrop-blur-sm">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-6">
          <span className="text-xs capitalize text-muted-foreground">
            {entry.dataKey === "revenue" ? "Revenue" : "Sales"}
          </span>
          <span className="text-sm font-semibold">
            {entry.dataKey === "revenue"
              ? `$${entry.value.toLocaleString()}`
              : entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SalesByCategoryChart() {
  return (
    <ChartCard
      title="Sales by Category"
      description="Revenue breakdown by product category"
      chartHeight={280}
      dateRanges={[]}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={salesByCategoryData}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          layout="vertical"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            strokeOpacity={0.5}
            horizontal={false}
          />
          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            width={85}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="revenue"
            fill={CHART_COLORS[0]}
            radius={[0, 6, 6, 0]}
            barSize={20}
            opacity={0.85}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
