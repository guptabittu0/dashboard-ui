"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/hooks/use-sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  CreditCard,
  ChevronRight,
  Command,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import React from "react";

// ---- Breadcrumb helpers ----
const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  analytics: "Analytics",
  reports: "Reports",
  users: "Users",
  products: "Products",
  orders: "Orders",
  messages: "Messages",
  notifications: "Notifications",
  invoices: "Invoices",
  transactions: "Transactions",
  settings: "Settings",
  profile: "Profile",
  account: "Account",
  appearance: "Appearance",
  billing: "Billing",
  team: "Team",
  integrations: "Integrations",
  security: "Security",
  calendar: "Calendar",
  kanban: "Kanban Board",
  "file-manager": "File Manager",
  new: "New",
  edit: "Edit",
};

function generateBreadcrumbs(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  return segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const label = routeLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    const isLast = index === segments.length - 1;
    return { label, href, isLast };
  });
}

// ---- Header Component ----
export function Header() {
  const { toggle, isMobile } = useSidebar();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const breadcrumbs = generateBreadcrumbs(pathname);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  return (
    <header
      className="sticky top-0 z-20 flex h-[var(--header-height)] items-center border-b border-border bg-background/80 backdrop-blur-xl"
    >
      <div className="flex w-full items-center gap-3 px-4 lg:px-6">
        {/* Mobile menu button */}
        {isMobile && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggle}
            aria-label="Toggle navigation menu"
            className="shrink-0"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-sm md:flex">
          {breadcrumbs.map((crumb) => (
            <React.Fragment key={crumb.href}>
              {crumb.isLast ? (
                <span className="font-medium text-foreground">{crumb.label}</span>
              ) : (
                <>
                  <Link
                    href={crumb.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {crumb.label}
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
                </>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search — opens Command Palette */}
        <div className="hidden w-full max-w-sm lg:block">
          <button
            className="relative flex w-full items-center"
            onClick={() => {
              const event = new KeyboardEvent("keydown", {
                key: "k",
                metaKey: true,
                bubbles: true,
              });
              document.dispatchEvent(event);
            }}
            aria-label="Open command palette"
          >
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <div className="flex h-9 w-full items-center rounded-xl border-transparent bg-muted/50 pl-9 pr-12 text-sm text-muted-foreground/60 transition-colors hover:bg-muted">
              Search anything...
            </div>
            <kbd className="pointer-events-none absolute right-2 top-1/2 flex h-5 -translate-y-1/2 items-center gap-0.5 rounded-md border border-border/60 bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground/60">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>
        </div>

        {/* Mobile search — opens Command Palette */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          aria-label="Search"
          onClick={() => {
            const event = new KeyboardEvent("keydown", {
              key: "k",
              metaKey: true,
              bubbles: true,
            });
            document.dispatchEvent(event);
          }}
        >
          <Search className="h-4 w-4" />
        </Button>

        {/* Theme toggle */}
        {mounted && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        )}

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative"
          aria-label="View notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-8 gap-2 rounded-xl px-1.5 hover:bg-muted"
              aria-label="User menu"
            >
              <Avatar className="h-7 w-7">
                <AvatarImage
                  src="https://api.dicebear.com/9.x/notionists/svg?seed=elena"
                  alt="Elena Rodriguez"
                />
                <AvatarFallback className="text-xs">ER</AvatarFallback>
              </Avatar>
              <div className="hidden flex-col items-start text-left lg:flex">
                <span className="text-xs font-medium">Elena Rodriguez</span>
                <span className="text-[10px] text-muted-foreground">Admin</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Elena Rodriguez</p>
                <p className="text-xs text-muted-foreground">elena.rodriguez@nexusapp.io</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/settings/profile">
                  <User className="h-4 w-4" />
                  Profile
                  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings/billing">
                  <CreditCard className="h-4 w-4" />
                  Billing
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings/account">
                  <Settings className="h-4 w-4" />
                  Settings
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut className="h-4 w-4" />
              Log out
              <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
