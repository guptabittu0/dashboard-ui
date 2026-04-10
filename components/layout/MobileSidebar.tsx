"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/use-sidebar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Users,
  Package,
  ShoppingCart,
  Mail,
  Bell,
  Receipt,
  ArrowLeftRight,
  Settings,
  Calendar,
  Kanban,
  FolderOpen,
  Sparkles,
  Bot,
  Store,
  Inbox,
  MessageCircle,
} from "lucide-react";

// ---- Mobile Navigation Data (duplicated flat for simplicity) ----
const mobileNavItems = [
  { group: "Overview", items: [
    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { title: "Analytics", href: "/analytics", icon: BarChart3 },
    { title: "Reports", href: "/reports", icon: FileText },
  ]},
  { group: "Management", items: [
    { title: "Users", href: "/users", icon: Users, badge: "25" },
    { title: "Products", href: "/products", icon: Package },
    { title: "Orders", href: "/orders", icon: ShoppingCart, badge: "3" },
  ]},
  { group: "Communication", items: [
    { title: "Chat", href: "/chat", icon: MessageCircle, badge: "11" },
    { title: "Inbox", href: "/inbox", icon: Inbox, badge: "12" },
    { title: "Messages", href: "/messages", icon: Mail },
    { title: "Notifications", href: "/notifications", icon: Bell },
  ]},
  { group: "Finance", items: [
    { title: "Invoices", href: "/invoices", icon: Receipt },
    { title: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  ]},
  { group: "Apps", items: [
    { title: "Calendar", href: "/calendar", icon: Calendar },
    { title: "Kanban Board", href: "/kanban", icon: Kanban },
    { title: "File Manager", href: "/file-manager", icon: FolderOpen },
    { title: "Coding Agent", href: "/coding-agent", icon: Bot },
    { title: "Marketplace", href: "/marketplace", icon: Store, badge: "New" },
  ]},
  { group: "Settings", items: [
    { title: "Settings", href: "/settings/profile", icon: Settings },
  ]},
];

export function MobileSidebar() {
  const { isOpen, close, isMobile } = useSidebar();
  const pathname = usePathname();

  if (!isMobile) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && close()}>
      <SheetContent
        side="left"
        className="w-[280px] p-0 sm:max-w-[280px]"
        showCloseButton={false}
      >
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

        {/* Logo */}
        <div className="flex h-[var(--header-height)] items-center border-b border-border px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5" onClick={close}>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold tracking-tight">Nexus</span>
          </Link>
        </div>

        {/* Navigation */}
        <ScrollArea className="h-[calc(100dvh-var(--header-height))]">
          <nav className="flex flex-col gap-1 p-3" aria-label="Mobile navigation">
            {mobileNavItems.map((group) => (
              <div key={group.group} className="mb-1">
                <div className="mb-1 px-3 pt-3 pb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/40">
                    {group.group}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/dashboard" && pathname.startsWith(item.href));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        className={cn(
                          "group relative flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                          isActive
                            ? "bg-accent text-primary"
                            : "text-muted-foreground hover:bg-accent/60 hover:text-accent-foreground"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
                        )}
                        <Icon
                          className={cn(
                            "h-[18px] w-[18px] shrink-0",
                            isActive ? "text-primary" : "text-muted-foreground/60"
                          )}
                        />
                        <span className="flex-1">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px] font-semibold"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
