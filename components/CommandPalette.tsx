"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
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
  UserCircle,
  KeyRound,
  Sun,
  Moon,
  Monitor,
  LogOut,
  CreditCard,
  Shield,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

interface CommandItem {
  title: string;
  href?: string;
  icon: React.ElementType;
  shortcut?: string;
  action?: () => void;
  group: string;
}

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  // ⌘K / Ctrl+K
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runAction = (item: CommandItem) => {
    setOpen(false);
    if (item.action) {
      item.action();
    } else if (item.href) {
      router.push(item.href);
    }
  };

  const pages: CommandItem[] = [
    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard, group: "Pages" },
    { title: "Analytics", href: "/analytics", icon: BarChart3, group: "Pages" },
    { title: "Reports", href: "/reports", icon: FileText, group: "Pages" },
    { title: "Users", href: "/users", icon: Users, group: "Pages" },
    { title: "Products", href: "/products", icon: Package, group: "Pages" },
    { title: "Orders", href: "/orders", icon: ShoppingCart, group: "Pages" },
    { title: "Messages", href: "/messages", icon: Mail, group: "Pages" },
    { title: "Notifications", href: "/notifications", icon: Bell, group: "Pages" },
    { title: "Invoices", href: "/invoices", icon: Receipt, group: "Pages" },
    { title: "Transactions", href: "/transactions", icon: ArrowLeftRight, group: "Pages" },
    { title: "Calendar", href: "/calendar", icon: Calendar, group: "Pages" },
    { title: "Kanban Board", href: "/kanban", icon: Kanban, group: "Pages" },
    { title: "File Manager", href: "/file-manager", icon: FolderOpen, group: "Pages" },
    { title: "Profile", href: "/profile", icon: UserCircle, group: "Pages" },
    { title: "Settings", href: "/settings", icon: Settings, group: "Pages" },
    { title: "Pricing", href: "/pricing", icon: CreditCard, group: "Pages" },
    { title: "Auth Variants", href: "/auth-variants", icon: KeyRound, group: "Pages" },
  ];

  const quickActions: CommandItem[] = [
    { title: "Add New Product", href: "/products/new", icon: Plus, group: "Quick Actions" },
    { title: "New Invoice", href: "/invoices", icon: Receipt, group: "Quick Actions" },
    { title: "Invite Team Member", href: "/settings", icon: Users, group: "Quick Actions" },
    { title: "View API Keys", href: "/settings", icon: Shield, group: "Quick Actions" },
  ];

  const themeActions: CommandItem[] = [
    {
      title: "Switch to Light Mode",
      icon: Sun,
      group: "Theme",
      action: () => setTheme("light"),
    },
    {
      title: "Switch to Dark Mode",
      icon: Moon,
      group: "Theme",
      action: () => setTheme("dark"),
    },
    {
      title: "Use System Theme",
      icon: Monitor,
      group: "Theme",
      action: () => setTheme("system"),
    },
  ];

  const accountActions: CommandItem[] = [
    { title: "My Profile", href: "/profile", icon: UserCircle, group: "Account" },
    { title: "Billing & Plans", href: "/pricing", icon: CreditCard, group: "Account" },
    {
      title: "Sign Out",
      icon: LogOut,
      group: "Account",
      action: () => router.push("/login"),
    },
  ];

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>
          <div className="flex flex-col items-center gap-2 py-6">
            <Search className="h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">No results found.</p>
            <p className="text-xs text-muted-foreground/60">
              Try searching for pages, actions, or settings.
            </p>
          </div>
        </CommandEmpty>

        {/* Pages */}
        <CommandGroup heading="Pages">
          {pages.map((item) => (
            <CommandItem
              key={item.title}
              onSelect={() => runAction(item)}
              className="gap-2.5"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span>{item.title}</span>
              {item.shortcut && (
                <span className="ml-auto text-xs text-muted-foreground/50">
                  {item.shortcut}
                </span>
              )}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Quick Actions */}
        <CommandGroup heading="Quick Actions">
          {quickActions.map((item) => (
            <CommandItem
              key={item.title}
              onSelect={() => runAction(item)}
              className="gap-2.5"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span>{item.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Theme */}
        <CommandGroup heading="Theme">
          {themeActions.map((item) => (
            <CommandItem
              key={item.title}
              onSelect={() => runAction(item)}
              className="gap-2.5"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span>{item.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Account */}
        <CommandGroup heading="Account">
          {accountActions.map((item) => (
            <CommandItem
              key={item.title}
              onSelect={() => runAction(item)}
              className="gap-2.5"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span>{item.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border px-3 py-2">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/50">
          <Sparkles className="h-3 w-3" />
          Nexus Command Palette
        </div>
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground/50">
          <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[10px]">↑↓</kbd>
          Navigate
          <kbd className="ml-1 rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[10px]">↵</kbd>
          Select
          <kbd className="ml-1 rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd>
          Close
        </div>
      </div>
    </CommandDialog>
  );
}
