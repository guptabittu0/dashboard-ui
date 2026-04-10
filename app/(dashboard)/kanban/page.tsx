"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, MoreHorizontal, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";


interface KanbanCard {
  id: string;
  title: string;
  priority: "low" | "medium" | "high" | "critical";
  assignee: { name: string; avatar: string };
  tags: string[];
  dueDate?: string;
  comments?: number;
}

interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  cards: KanbanCard[];
}

const columns: KanbanColumn[] = [
  {
    id: "backlog",
    title: "Backlog",
    color: "bg-muted",
    cards: [
      { id: "c1", title: "Implement OAuth2 social login providers", priority: "medium", assignee: { name: "Elena Rodriguez", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=elena" }, tags: ["auth", "backend"], dueDate: "Apr 20" },
      { id: "c2", title: "Design email notification templates", priority: "low", assignee: { name: "Sophia Nakamura", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia" }, tags: ["design", "email"] },
      { id: "c3", title: "Migrate legacy API endpoints to v2", priority: "high", assignee: { name: "Noah Kim", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=noah" }, tags: ["api", "migration"] },
    ],
  },
  {
    id: "todo",
    title: "To Do",
    color: "bg-info",
    cards: [
      { id: "c4", title: "Build DataTable export to CSV/Excel", priority: "medium", assignee: { name: "Marcus Chen", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus" }, tags: ["feature", "export"], dueDate: "Apr 15", comments: 3 },
      { id: "c5", title: "Optimize image delivery with CDN", priority: "high", assignee: { name: "Alexander Volkov", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=alex" }, tags: ["performance", "cdn"], dueDate: "Apr 18" },
      { id: "c6", title: "Add keyboard shortcuts to dashboard", priority: "low", assignee: { name: "Maya Johansson", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=maya" }, tags: ["a11y", "ux"], comments: 1 },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "bg-warning",
    cards: [
      { id: "c7", title: "Dashboard v2.5 — dark mode fixes", priority: "critical", assignee: { name: "Daniel Park", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=daniel" }, tags: ["bug", "ui"], dueDate: "Apr 11", comments: 7 },
      { id: "c8", title: "Implement real-time notifications with SSE", priority: "high", assignee: { name: "Noah Kim", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=noah" }, tags: ["backend", "realtime"], comments: 4 },
    ],
  },
  {
    id: "review",
    title: "In Review",
    color: "bg-primary",
    cards: [
      { id: "c9", title: "Refactor authentication middleware", priority: "high", assignee: { name: "Ethan Brooks", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=ethan" }, tags: ["security", "refactor"], comments: 5 },
      { id: "c10", title: "Write unit tests for payment service", priority: "medium", assignee: { name: "Grace Liu", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=grace" }, tags: ["testing", "payments"], dueDate: "Apr 12" },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "bg-success",
    cards: [
      { id: "c11", title: "Set up CI/CD pipeline with GitHub Actions", priority: "high", assignee: { name: "Alexander Volkov", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=alex" }, tags: ["devops"] },
      { id: "c12", title: "Redesign onboarding flow — 3 steps", priority: "medium", assignee: { name: "Marcus Chen", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus" }, tags: ["design", "onboarding"], comments: 2 },
    ],
  },
];

const priorityConfig: Record<string, { label: string; color: string }> = {
  low:      { label: "Low",      color: "bg-muted text-muted-foreground" },
  medium:   { label: "Medium",   color: "bg-info/10 text-info" },
  high:     { label: "High",     color: "bg-warning/10 text-warning" },
  critical: { label: "Critical", color: "bg-destructive/10 text-destructive" },
};

function KanbanCardComponent({ card }: { card: KanbanCard }) {
  const pri = priorityConfig[card.priority];
  return (
    <div className="group rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-2">
        <GripVertical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">{card.title}</p>
          {card.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {card.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="px-1.5 py-0 text-[10px]">{tag}</Badge>
              ))}
            </div>
          )}
        </div>
        <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 shrink-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={card.assignee.avatar} />
            <AvatarFallback className="text-[8px]">{card.assignee.name[0]}</AvatarFallback>
          </Avatar>
          <Badge variant="secondary" className={cn("px-1.5 py-0 text-[10px]", pri.color)}>
            {pri.label}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {card.comments && <span>💬 {card.comments}</span>}
          {card.dueDate && <span>📅 {card.dueDate}</span>}
        </div>
      </div>
    </div>
  );
}

export default function KanbanPage() {
  return (
    <PageWrapper fullWidth>
      <SectionHeader
        title="Kanban Board"
        subtitle="Visualize and manage your team's workflow."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> Add Card
          </Button>
        }
      />

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => (
          <div key={col.id} className="flex w-72 shrink-0 flex-col gap-3">
            {/* Column header */}
            <Card>
              <CardHeader className="py-3">
                <CardTitle className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className={cn("h-2.5 w-2.5 rounded-full", col.color)} />
                    {col.title}
                    <Badge variant="secondary" className="h-5 w-5 justify-center rounded-full p-0 text-[10px]">
                      {col.cards.length}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon-sm">
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </CardTitle>
              </CardHeader>
            </Card>

            {/* Cards */}
            <div className="flex flex-col gap-2">
              {col.cards.map((card) => (
                <KanbanCardComponent key={card.id} card={card} />
              ))}
            </div>

            {/* Add card button */}
            <Button
              variant="ghost"
              className="w-full justify-start gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <Plus className="h-4 w-4" /> Add card
            </Button>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
