"use client";

import { type LucideIcon } from "lucide-react";
import { StatsCard } from "@/components/ui/StatsCard";
import { DollarSign, ShoppingCart, Users, Target } from "lucide-react";
import { kpiStats } from "@/lib/mock-data";

const iconMap: Record<string, LucideIcon> = {
  DollarSign,
  ShoppingCart,
  Users,
  Target,
};

// Sparkline data for each KPI
const sparklineData: Record<string, number[]> = {
  kpi_revenue: [28400, 31200, 29800, 35600, 33100, 38500, 42300, 51200, 39800, 41600, 45200, 48295],
  kpi_orders: [120, 134, 128, 156, 142, 168, 182, 210, 165, 174, 189, 198],
  kpi_customers: [2100, 2395, 2690, 2850, 2980, 3120, 3280, 3150, 3340, 3420, 3540, 3621],
  kpi_conversion: [2.1, 2.4, 2.3, 2.8, 2.6, 3.0, 3.1, 3.4, 2.9, 3.0, 3.2, 3.24],
};

export function KpiGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiStats.map((stat) => {
        const Icon = iconMap[stat.icon] || DollarSign;
        return (
          <StatsCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            changeLabel={stat.changeLabel}
            trend={stat.trend}
            icon={Icon}
            sparkline={sparklineData[stat.id]}
          />
        );
      })}
    </div>
  );
}
