import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reports — Free Admin Dashboard Template",
  description:
    "Filterable reports with chart previews and data summaries. Part of the free Nexus Admin Next.js + shadcn/ui dashboard.",
  robots: { index: false, follow: false },
};


import { SectionHeader } from "@/components/layout/SectionHeader";
import { PageWrapper } from "@/components/layout/PageWrapper";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  FileText, Download, Plus, TrendingUp, DollarSign,
  Clock, CheckCircle2, FilePieChart, FileBarChart, FileLineChart,
} from "lucide-react";
import { revenueChartData } from "@/lib/mock-data";
import { format } from "date-fns";


const reports = [
  { id: "r1", title: "Monthly Revenue Summary", type: "financial", status: "ready", size: "2.4 MB", generated: "2026-04-10T06:00:00Z", icon: DollarSign },
  { id: "r2", title: "User Activity Report — Q1 2026", type: "users", status: "ready", size: "1.8 MB", generated: "2026-04-01T06:00:00Z", icon: TrendingUp },
  { id: "r3", title: "Product Performance Analysis", type: "products", status: "ready", size: "3.1 MB", generated: "2026-04-05T06:00:00Z", icon: FileBarChart },
  { id: "r4", title: "Order Fulfillment Report", type: "orders", status: "ready", size: "956 KB", generated: "2026-04-08T06:00:00Z", icon: CheckCircle2 },
  { id: "r5", title: "Traffic & SEO Analytics", type: "analytics", status: "generating", size: "—", generated: "2026-04-10T08:30:00Z", icon: FileLineChart },
  { id: "r6", title: "Annual Financial Statement 2025", type: "financial", status: "ready", size: "5.2 MB", generated: "2026-01-05T06:00:00Z", icon: FilePieChart },
];

const typeColors: Record<string, string> = {
  financial: "bg-success/10 text-success",
  users: "bg-primary/10 text-primary",
  products: "bg-warning/10 text-warning",
  orders: "bg-info/10 text-info",
  analytics: "bg-chart-6/10 text-muted-foreground",
};

export default function ReportsPage() {
  const totalRevenue = revenueChartData.reduce((s, d) => s + (d.revenue as number), 0);
  const avgMonthly = totalRevenue / revenueChartData.length;

  return (
    <PageWrapper>
      <SectionHeader
        title="Reports"
        subtitle="Generate, download, and schedule automated reports."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> New Report
          </Button>
        }
      />

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
              <DollarSign className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue (YTD)</p>
              <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Monthly Average</p>
              <p className="text-2xl font-bold">${Math.round(avgMonthly).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-info/10">
              <FileText className="h-6 w-6 text-info" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Reports Generated</p>
              <p className="text-2xl font-bold">{reports.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports list */}
      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>Download or share your scheduled and on-demand reports</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <div
                key={report.id}
                className="flex items-center justify-between rounded-xl border p-4 transition-colors hover:bg-muted/30"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{report.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{format(new Date(report.generated), "MMM d, yyyy 'at' h:mm a")}</span>
                      {report.size !== "—" && <span>· {report.size}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className={`capitalize ${typeColors[report.type] || ""}`}
                  >
                    {report.type}
                  </Badge>
                  {report.status === "generating" ? (
                    <StatusBadge variant="processing" label="Generating..." />
                  ) : (
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Download className="h-3.5 w-3.5" /> Download
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </PageWrapper>
  );
}
