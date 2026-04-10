"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ChartCard, CHART_COLORS } from "@/components/ui/ChartCard";
import { StatsCard } from "@/components/ui/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, RefreshCw } from "lucide-react";
import { revenueChartData, userGrowthData } from "@/lib/mock-data";
import {

  TrendingUp, Users, Eye, MousePointerClick,
} from "lucide-react";

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border/50 bg-popover/95 px-4 py-3 shadow-xl backdrop-blur-sm">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-xs capitalize text-muted-foreground">{entry.dataKey}</span>
          </div>
          <span className="text-sm font-semibold">{typeof entry.value === "number" && entry.dataKey.includes("revenue") ? `$${entry.value.toLocaleString()}` : entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

const pageViewsData = revenueChartData.map((d) => ({
  name: d.name,
  pageViews: Math.round((d.revenue as number) / 12),
  sessions: Math.round((d.revenue as number) / 20),
  bounceRate: (Math.random() * 20 + 30).toFixed(1),
}));

const deviceData = [
  { name: "Desktop", value: 58 },
  { name: "Mobile", value: 32 },
  { name: "Tablet", value: 10 },
];

export default function AnalyticsPage() {
  return (
    <PageWrapper>
      <SectionHeader
        title="Analytics"
        subtitle="Deep dive into your platform performance metrics."
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCw className="h-4 w-4" /> Refresh
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        }
      />

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatsCard label="Page Views" value="248,320" change={14.2} trend="up" icon={Eye}
          sparkline={[18000, 21000, 19500, 22400, 20100, 24800, 23200, 26500, 24100, 25800, 24320, 24832]} />
        <StatsCard label="Sessions" value="89,410" change={9.8} trend="up" icon={TrendingUp}
          sparkline={[6200, 7100, 6800, 7800, 7200, 8400, 8100, 9200, 8700, 9100, 8941, 8941]} />
        <StatsCard label="Unique Visitors" value="61,204" change={6.3} trend="up" icon={Users}
          sparkline={[4100, 4700, 4500, 5100, 4800, 5600, 5400, 6100, 5800, 6000, 6120, 6120]} />
        <StatsCard label="Click-through Rate" value="3.84%" change={-1.2} trend="down" icon={MousePointerClick}
          sparkline={[4.1, 4.3, 4.0, 3.9, 4.2, 4.1, 3.8, 3.9, 3.7, 3.8, 3.9, 3.84]} />
      </div>

      <Tabs defaultValue="traffic">
        <TabsList>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="acquisition">Acquisition</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
        </TabsList>

        <TabsContent value="traffic" className="space-y-4 pt-4">
          <ChartCard title="Page Views vs Sessions" description="Monthly trend over the last 12 months" chartHeight={300}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={pageViewsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="pv-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS[0]} stopOpacity={0.2} />
                    <stop offset="100%" stopColor={CHART_COLORS[0]} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="sess-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS[2]} stopOpacity={0.15} />
                    <stop offset="100%" stopColor={CHART_COLORS[2]} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dx={-5} />
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="top" align="right" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingBottom: 12 }} />
                <Area type="monotone" dataKey="pageViews" stroke={CHART_COLORS[0]} strokeWidth={2} fill="url(#pv-fill)" dot={false} activeDot={{ r: 4 }} />
                <Area type="monotone" dataKey="sessions" stroke={CHART_COLORS[2]} strokeWidth={2} fill="url(#sess-fill)" dot={false} activeDot={{ r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Device breakdown */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {deviceData.map((d, i) => (
              <Card key={d.name}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{d.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{d.value}%</p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${d.value}%`, backgroundColor: CHART_COLORS[i] }} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="acquisition" className="pt-4">
          <ChartCard title="User Acquisition" description="New users by channel per month" chartHeight={320}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dx={-5} />
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="top" align="right" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingBottom: 12 }} />
                <Bar dataKey="newUsers" name="New Users" fill={CHART_COLORS[1]} radius={[4, 4, 0, 0]} barSize={14} />
                <Bar dataKey="churnedUsers" name="Churned" fill={CHART_COLORS[4]} radius={[4, 4, 0, 0]} barSize={14} opacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>

        <TabsContent value="behavior" className="pt-4">
          <ChartCard title="Bounce Rate Trend" description="Monthly bounce rate percentage" chartHeight={320}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pageViewsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dx={-5} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="bounceRate" stroke={CHART_COLORS[3]} strokeWidth={2} dot={{ fill: CHART_COLORS[3], r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>
      </Tabs>
    </PageWrapper>
  );
}
