"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Package, CreditCard, UserPlus, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";


interface Notification {
  id: string;
  type: "order" | "user" | "payment" | "alert" | "system";
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  avatar?: string;
  avatarFallback?: string;
}

const notifications: Notification[] = [
  { id: "n1", type: "order", title: "New order received", body: "Order #NX-2026-0011 placed by Fatima Al-Rashid for $1,240.00", timestamp: "2026-04-10T10:45:00Z", read: false },
  { id: "n2", type: "user", title: "New user registered", body: "Priya Sharma just created an account and selected the Pro plan.", timestamp: "2026-04-10T10:30:00Z", read: false, avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=priya", avatarFallback: "PS" },
  { id: "n3", type: "payment", title: "Payment failed", body: "Payment for order #NX-2026-0010 declined. Card ending in 4242 expired.", timestamp: "2026-04-10T09:15:00Z", read: false },
  { id: "n4", type: "alert", title: "High server load detected", body: "CPU usage peaked at 94% for 8 minutes on us-west-2. Auto-scaled to 3 instances.", timestamp: "2026-04-10T08:00:00Z", read: false },
  { id: "n5", type: "order", title: "Order delivered", body: "Order #NX-2026-0001 has been delivered to Aisha Patel in London.", timestamp: "2026-04-09T22:00:00Z", read: true },
  { id: "n6", type: "system", title: "Scheduled maintenance completed", body: "Database migration v1.4.2 completed successfully. All services restored.", timestamp: "2026-04-09T18:30:00Z", read: true },
  { id: "n7", type: "payment", title: "Subscription renewed", body: "TechForge GmbH's Pro plan has been successfully renewed for $29.00.", timestamp: "2026-04-09T12:00:00Z", read: true },
  { id: "n8", type: "user", title: "Account suspended", body: "User Raj Krishnamurthy's account suspended due to policy violation.", timestamp: "2026-04-09T10:00:00Z", read: true, avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=raj", avatarFallback: "RK" },
  { id: "n9", type: "alert", title: "API rate limit warning", body: "Your API usage reached 80% of the monthly limit (800k / 1M calls).", timestamp: "2026-04-08T16:00:00Z", read: true },
  { id: "n10", type: "system", title: "New feature deployed", body: "Dashboard Analytics v2.4.0 with improved charts is now live in production.", timestamp: "2026-04-08T09:42:00Z", read: true },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  order:   { icon: Package,       color: "text-primary",     bg: "bg-primary/10" },
  user:    { icon: UserPlus,      color: "text-success",     bg: "bg-success/10" },
  payment: { icon: CreditCard,    color: "text-warning",     bg: "bg-warning/10" },
  alert:   { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  system:  { icon: Info,          color: "text-info",        bg: "bg-info/10" },
};

function NotificationItem({ notif, onDismiss }: { notif: Notification; onDismiss: (id: string) => void }) {
  const cfg = typeConfig[notif.type];
  const Icon = cfg.icon;

  return (
    <div className={cn(
      "group relative flex items-start gap-4 rounded-xl border p-4 transition-colors hover:bg-muted/30",
      !notif.read && "border-l-2 border-l-primary bg-primary/5"
    )}>
      {/* Icon or Avatar */}
      {notif.avatar ? (
        <Avatar className="h-10 w-10 shrink-0">
          <AvatarImage src={notif.avatar} />
          <AvatarFallback>{notif.avatarFallback}</AvatarFallback>
        </Avatar>
      ) : (
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", cfg.bg)}>
          <Icon className={cn("h-5 w-5", cfg.color)} />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium leading-snug">{notif.title}</p>
          <span className="shrink-0 text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(notif.timestamp), { addSuffix: true })}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{notif.body}</p>
      </div>

      {/* Dismiss */}
      <button
        onClick={() => onDismiss(notif.id)}
        className="absolute right-3 top-3 hidden text-muted-foreground hover:text-foreground group-hover:block"
        aria-label="Dismiss notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      {/* Unread dot */}
      {!notif.read && (
        <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary" />
      )}
    </div>
  );
}

export default function NotificationsPage() {
  const [items, setItems] = React.useState(notifications);
  const unreadCount = items.filter((n) => !n.read).length;

  const dismiss = (id: string) => setItems((prev) => prev.filter((n) => n.id !== id));
  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <PageWrapper>
      <SectionHeader
        title="Notifications"
        subtitle={`You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}.`}
        action={
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllRead}>
                Mark all as read
              </Button>
            )}
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" /> Settings
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="all">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">
              All
              <Badge className="ml-1.5 h-5 min-w-5 rounded-full px-1 text-[10px]">{items.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="unread">
              Unread
              {unreadCount > 0 && <Badge className="ml-1.5 h-5 min-w-5 rounded-full px-1 text-[10px]">{unreadCount}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="mt-4 space-y-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16">
              <CheckCircle2 className="h-12 w-12 text-muted-foreground/40" />
              <p className="text-muted-foreground">All caught up!</p>
            </div>
          ) : (
            items.map((n) => <NotificationItem key={n.id} notif={n} onDismiss={dismiss} />)
          )}
        </TabsContent>

        <TabsContent value="unread" className="mt-4 space-y-2">
          {items.filter((n) => !n.read).map((n) => <NotificationItem key={n.id} notif={n} onDismiss={dismiss} />)}
        </TabsContent>

        <TabsContent value="orders" className="mt-4 space-y-2">
          {items.filter((n) => n.type === "order").map((n) => <NotificationItem key={n.id} notif={n} onDismiss={dismiss} />)}
        </TabsContent>

        <TabsContent value="alerts" className="mt-4 space-y-2">
          {items.filter((n) => n.type === "alert").map((n) => <NotificationItem key={n.id} notif={n} onDismiss={dismiss} />)}
        </TabsContent>
      </Tabs>
    </PageWrapper>
  );
}
