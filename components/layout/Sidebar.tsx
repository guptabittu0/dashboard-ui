"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/use-sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
  ChevronsLeft,
  ChevronsRight,
  Sparkles,
  UserCircle,
  KeyRound,
  CreditCard,
  Wrench,
  Rocket,
  Bot,
  Store,
  Inbox,
  MessageCircle,
  DollarSign,
  Palette,
} from "lucide-react";

// ---- Navigation Data ----
interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  children?: { title: string; href: string }[];
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navigation: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
      { title: "Reports", href: "/reports", icon: FileText },
    ],
  },
  {
    title: "Management",
    items: [
      { title: "Users", href: "/users", icon: Users, badge: "25" },
      {
        title: "Products",
        href: "/products",
        icon: Package,
        children: [
          { title: "All Products", href: "/products" },
          { title: "Add Product", href: "/products/new" },
        ],
      },
      { title: "Orders", href: "/orders", icon: ShoppingCart, badge: "3" },
    ],
  },
  {
    title: "Communication",
    items: [
      { title: "Chat", href: "/chat", icon: MessageCircle, badge: "11" },
      { title: "Inbox", href: "/inbox", icon: Inbox, badge: "12" },
      { title: "Messages", href: "/messages", icon: Mail },
      { title: "Notifications", href: "/notifications", icon: Bell },
    ],
  },
  {
    title: "Finance",
    items: [
      { title: "Invoices", href: "/invoices", icon: Receipt },
      { title: "Transactions", href: "/transactions", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Apps",
    items: [
      { title: "Calendar", href: "/calendar", icon: Calendar },
      { title: "Kanban Board", href: "/kanban", icon: Kanban },
      { title: "File Manager", href: "/file-manager", icon: FolderOpen },
      { title: "Coding Agent", href: "/coding-agent", icon: Bot },
      { title: "Marketplace", href: "/marketplace", icon: Store, badge: "New" },
    ],
  },
  {
    title: "UI Kit",
    items: [
      {
        title: "Auth Variants",
        href: "/auth-variants",
        icon: KeyRound,
        badge: "6",
      },
      { title: "Pricing", href: "/pricing", icon: CreditCard },
      { title: "Chat Cost Calculator", href: "/chat-price", icon: DollarSign, badge: "New" },
      { title: "Theme Editor", href: "/theme-editor", icon: Palette, badge: "New" },
      {
        title: "Utility Pages",
        href: "/coming-soon",
        icon: Rocket,
        children: [
          { title: "Coming Soon", href: "/coming-soon" },
          { title: "Maintenance", href: "/maintenance" },
          { title: "403 Forbidden", href: "/forbidden" },
          { title: "500 Error", href: "/error-500" },
          { title: "404 Not Found", href: "/not-a-real-page" },
        ],
      },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "Profile", href: "/profile", icon: UserCircle },
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
        children: [
          { title: "General", href: "/settings#general" },
          { title: "Notifications", href: "/settings#notifications" },
          { title: "Security", href: "/settings#security" },
          { title: "Billing", href: "/settings#billing" },
          { title: "Team", href: "/settings#team" },
          { title: "API Keys", href: "/settings#api-keys" },
        ],
      },
    ],
  },
];

// ---- Sidebar Component ----
export function Sidebar() {
  const { isCollapsed, isMobile, toggleCollapse } = useSidebar();
  const pathname = usePathname();

  if (isMobile) return null;

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex flex-col overflow-hidden border-r border-sidebar-border bg-sidebar transition-all duration-300 ease-in-out",
        isCollapsed ? "w-[var(--sidebar-collapsed-width)]" : "w-[var(--sidebar-width)]"
      )}
    >
      {/* Logo */}
      <div className="flex h-[var(--header-height)] items-center border-b border-sidebar-border px-4">
        <Link
          href="/dashboard"
          className={cn(
            "flex items-center gap-2.5 transition-all",
            isCollapsed && "justify-center"
          )}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          {!isCollapsed && (
            <span className="text-base font-semibold tracking-tight text-sidebar-foreground">
              Nexus
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="min-h-0 flex-1 py-3">
        <nav className="flex flex-col gap-1 px-2" aria-label="Main navigation">
          {navigation.map((group) => (
            <NavGroupComponent
              key={group.title}
              group={group}
              isCollapsed={isCollapsed}
              pathname={pathname}
            />
          ))}
        </nav>
      </ScrollArea>

      {/* Collapse Toggle */}
      <div className="border-t border-sidebar-border p-2">
        <button
          onClick={toggleCollapse}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            isCollapsed && "justify-center px-0"
          )}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronsLeft className="h-4 w-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

// ---- Nav Group ----
function NavGroupComponent({
  group,
  isCollapsed,
  pathname,
}: {
  group: NavGroup;
  isCollapsed: boolean;
  pathname: string;
}) {
  return (
    <div className="mb-1">
      {!isCollapsed && (
        <div className="mb-1 px-3 pt-3 pb-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
            {group.title}
          </span>
        </div>
      )}
      {isCollapsed && <div className="my-1.5 mx-3 h-px bg-sidebar-border" />}
      <div className="flex flex-col gap-0.5">
        {group.items.map((item) => (
          <NavItemComponent
            key={item.href}
            item={item}
            isCollapsed={isCollapsed}
            pathname={pathname}
          />
        ))}
      </div>
    </div>
  );
}

// ---- Nav Item ----
function NavItemComponent({
  item,
  isCollapsed,
  pathname,
}: {
  item: NavItem;
  isCollapsed: boolean;
  pathname: string;
}) {
  const isActive =
    pathname === item.href ||
    (item.children?.some((child) => pathname === child.href) ?? false) ||
    (item.href !== "/dashboard" && pathname.startsWith(item.href));

  const [isExpanded, setIsExpanded] = React.useState(isActive);

  // Auto-expand if child is active
  React.useEffect(() => {
    if (isActive && item.children) {
      setIsExpanded(true);
    }
  }, [isActive, item.children]);

  const Icon = item.icon;

  const linkContent = (
    <Link
      href={item.children ? "#" : item.href}
      onClick={(e) => {
        if (item.children) {
          e.preventDefault();
          setIsExpanded(!isExpanded);
        }
      }}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all",
        isActive
          ? "bg-sidebar-accent text-sidebar-primary"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
        isCollapsed && "justify-center px-0"
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {/* Active indicator bar */}
      {isActive && (
        <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-sidebar-primary" />
      )}

      <Icon
        className={cn(
          "h-[18px] w-[18px] shrink-0 transition-colors",
          isActive ? "text-sidebar-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground"
        )}
      />

      {!isCollapsed && (
        <>
          <span className="flex-1 truncate">{item.title}</span>
          {item.badge && (
            <Badge
              variant="secondary"
              className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px] font-semibold"
            >
              {item.badge}
            </Badge>
          )}
          {item.children && (
            <svg
              className={cn(
                "h-3.5 w-3.5 shrink-0 text-sidebar-foreground/40 transition-transform duration-200",
                isExpanded && "rotate-90"
              )}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </>
      )}
    </Link>
  );

  return (
    <div>
      {isCollapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
          <TooltipContent side="right" sideOffset={8}>
            {item.title}
            {item.badge && (
              <Badge
                variant="secondary"
                className="ml-2 h-4 min-w-4 justify-center rounded-full px-1 text-[9px]"
              >
                {item.badge}
              </Badge>
            )}
          </TooltipContent>
        </Tooltip>
      ) : (
        linkContent
      )}

      {/* Children */}
      {item.children && !isCollapsed && (
        <div
          className={cn(
            "grid transition-all duration-200",
            isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="ml-5 flex flex-col gap-0.5 border-l border-sidebar-border pl-3 pt-1">
              {item.children.map((child) => {
                const isChildActive = pathname === child.href;
                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-[13px] transition-colors",
                      isChildActive
                        ? "font-medium text-sidebar-primary"
                        : "text-sidebar-foreground/60 hover:text-sidebar-accent-foreground"
                    )}
                    aria-current={isChildActive ? "page" : undefined}
                  >
                    {child.title}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
