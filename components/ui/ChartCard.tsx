"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// ---- Chart color tokens (matching our CSS variables) ----
export const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
  "var(--chart-7)",
  "var(--chart-8)",
] as const;

interface ChartCardProps {
  /** Card title */
  title: string;
  /** Optional subtitle/description */
  description?: string;
  /** Date range options for the selector */
  dateRanges?: { label: string; value: string }[];
  /** Currently selected date range */
  selectedRange?: string;
  /** Callback when date range changes */
  onRangeChange?: (value: string) => void;
  /** Chart content (Recharts component) */
  children: React.ReactNode;
  /** Optional action button (rendered in header) */
  action?: React.ReactNode;
  /** Card height for the chart area */
  chartHeight?: number;
  /** Additional className */
  className?: string;
  /** Optional footer content (e.g., legend) */
  footer?: React.ReactNode;
}

const DEFAULT_DATE_RANGES = [
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
  { label: "Last 3 months", value: "3m" },
  { label: "Last 12 months", value: "12m" },
  { label: "Year to date", value: "ytd" },
];

export function ChartCard({
  title,
  description,
  dateRanges = DEFAULT_DATE_RANGES,
  selectedRange,
  onRangeChange,
  children,
  action,
  chartHeight = 300,
  className,
  footer,
}: ChartCardProps) {
  const [range, setRange] = React.useState(selectedRange || dateRanges[3]?.value || "12m");

  const handleRangeChange = (value: string) => {
    setRange(value);
    onRangeChange?.(value);
  };

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <div className="space-y-0.5">
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        <CardAction>
          <div className="flex items-center gap-2">
            {action}
            {dateRanges.length > 0 && (
              <Select value={range} onValueChange={handleRangeChange}>
                <SelectTrigger className="h-8 w-[140px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {dateRanges.map((dr) => (
                    <SelectItem key={dr.value} value={dr.value}>
                      {dr.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div style={{ height: chartHeight }} className="w-full">
          {children}
        </div>
      </CardContent>
      {footer && (
        <div className="border-t px-6 py-3">
          {footer}
        </div>
      )}
    </Card>
  );
}
