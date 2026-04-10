"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  type LucideIcon,
} from "lucide-react";

interface StatsCardProps {
  /** Card title/label */
  label: string;
  /** The main value to display (formatted string) */
  value: string;
  /** Percentage change number */
  change?: number;
  /** Description of the change period */
  changeLabel?: string;
  /** Trend direction */
  trend?: "up" | "down" | "neutral";
  /** Icon component */
  icon?: LucideIcon;
  /** Optional sparkline data (array of numbers) */
  sparkline?: number[];
  /** Additional className */
  className?: string;
}

export function StatsCard({
  label,
  value,
  change,
  changeLabel = "vs last month",
  trend = "neutral",
  icon: Icon,
  sparkline,
  className,
}: StatsCardProps) {
  const trendColor =
    trend === "up"
      ? "text-success"
      : trend === "down"
        ? "text-destructive"
        : "text-muted-foreground";

  const TrendIcon =
    trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;

  return (
    <Card className={cn("hover-lift transition-shadow", className)}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold tracking-tight">{value}</p>
            {change !== undefined && (
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold",
                    trend === "up" && "bg-success/10 text-success",
                    trend === "down" && "bg-destructive/10 text-destructive",
                    trend === "neutral" && "bg-muted text-muted-foreground"
                  )}
                >
                  <TrendIcon className="h-3 w-3" />
                  {Math.abs(change)}%
                </span>
                <span className="text-xs text-muted-foreground">{changeLabel}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-end gap-2">
            {Icon && (
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
            )}
          </div>
        </div>

        {/* Sparkline mini-chart */}
        {sparkline && sparkline.length > 1 && (
          <div className="mt-3">
            <SparklineSVG data={sparkline} trend={trend} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Sparkline SVG ----
function SparklineSVG({
  data,
  trend,
}: {
  data: number[];
  trend: "up" | "down" | "neutral";
}) {
  const width = 120;
  const height = 32;
  const padding = 2;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  const strokeColor =
    trend === "up"
      ? "var(--success)"
      : trend === "down"
        ? "var(--destructive)"
        : "var(--muted-foreground)";

  // Create area fill path
  const firstX = padding;
  const lastX = padding + ((data.length - 1) / (data.length - 1)) * (width - padding * 2);
  const areaPath = `M${points[0]} ${points.slice(1).map((p) => `L${p}`).join(" ")} L${lastX},${height} L${firstX},${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-8"
      preserveAspectRatio="none"
    >
      {/* Area fill */}
      <path
        d={areaPath}
        fill={strokeColor}
        opacity={0.08}
      />
      {/* Line */}
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
