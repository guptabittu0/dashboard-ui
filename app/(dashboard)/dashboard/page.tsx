import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Button } from "@/components/ui/button";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { UserGrowthChart } from "@/components/dashboard/UserGrowthChart";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { TopProductsTable } from "@/components/dashboard/TopProductsTable";
import { TrafficSourcesChart } from "@/components/dashboard/TrafficSourcesChart";
import { WorldMapStats } from "@/components/dashboard/WorldMapStats";
import { SalesByCategoryChart } from "@/components/dashboard/SalesByCategoryChart";
import { Download, CalendarDays } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of your key metrics, revenue, and recent activity.",
};

export default function DashboardPage() {
  return (
    <PageWrapper>
      {/* Header */}
      <SectionHeader
        title="Dashboard"
        subtitle="Welcome back, Elena. Here's what's happening today."
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <CalendarDays className="h-4 w-4" />
              <span className="hidden sm:inline">Apr 1 – Apr 10, 2026</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        }
      />

      {/* KPI Cards */}
      <KpiGrid />

      {/* Revenue + Activity */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-7">
        <div className="xl:col-span-4">
          <RevenueChart />
        </div>
        <div className="xl:col-span-3">
          <ActivityFeed />
        </div>
      </div>

      {/* User Growth + Traffic Sources */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <UserGrowthChart />
        </div>
        <div className="lg:col-span-2">
          <TrafficSourcesChart />
        </div>
      </div>

      {/* Top Products + World Map */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <TopProductsTable />
        </div>
        <div className="lg:col-span-2">
          <WorldMapStats />
        </div>
      </div>

      {/* Sales by Category (full width) */}
      <SalesByCategoryChart />
    </PageWrapper>
  );
}
