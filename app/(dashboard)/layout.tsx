"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { SidebarProvider, useSidebar } from "@/hooks/use-sidebar";
import { cn } from "@/lib/utils";

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
  const { isCollapsed, isMobile } = useSidebar();

  return (
    <div className="relative min-h-dvh bg-background">
      {/* Sidebar (desktop) */}
      <Sidebar />

      {/* Mobile sidebar (sheet drawer) */}
      <MobileSidebar />

      {/* Main content area */}
      <div
        className={cn(
          "flex min-h-dvh flex-col transition-all duration-300",
          !isMobile && !isCollapsed && "lg:pl-[var(--sidebar-width)]",
          !isMobile && isCollapsed && "lg:pl-[var(--sidebar-collapsed-width)]"
        )}
      >
        {/* Header */}
        <Header />

        {/* Page content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardLayoutInner>{children}</DashboardLayoutInner>
    </SidebarProvider>
  );
}
