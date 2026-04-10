"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  Inbox,
  Send,
  FileText,
  AlertCircle,
  Trash2,
  Star,
  StarOff,
  Search,
  Pencil,
  Reply,
  ReplyAll,
  Forward,
  Archive,
  MoreVertical,
  Paperclip,
  Tag,
  ChevronDown,
  X,
  Check,
  RefreshCw,
  Filter,
  Download,
  ExternalLink,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────

interface Email {
  id: string;
  from: { name: string; email: string; avatar?: string };
  to: string;
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  timeRelative: string;
  read: boolean;
  starred: boolean;
  folder: FolderKey;
  labels: LabelKey[];
  hasAttachment: boolean;
  attachments?: { name: string; size: string; type: string }[];
}

type FolderKey = "inbox" | "sent" | "drafts" | "spam" | "trash" | "starred";
type LabelKey = "work" | "personal" | "finance" | "design" | "urgent";

// ─── Data ───────────────────────────────────────────────────────────────────

const LABELS: Record<LabelKey, { label: string; color: string; bg: string }> = {
  work: { label: "Work", color: "text-blue-500", bg: "bg-blue-500/15" },
  personal: { label: "Personal", color: "text-emerald-500", bg: "bg-emerald-500/15" },
  finance: { label: "Finance", color: "text-amber-500", bg: "bg-amber-500/15" },
  design: { label: "Design", color: "text-violet-500", bg: "bg-violet-500/15" },
  urgent: { label: "Urgent", color: "text-red-500", bg: "bg-red-500/15" },
};

const FOLDERS: { key: FolderKey; label: string; icon: React.ElementType; count?: number }[] = [
  { key: "inbox", label: "Inbox", icon: Inbox, count: 12 },
  { key: "starred", label: "Starred", icon: Star },
  { key: "sent", label: "Sent", icon: Send },
  { key: "drafts", label: "Drafts", icon: FileText, count: 3 },
  { key: "spam", label: "Spam", icon: AlertCircle, count: 1 },
  { key: "trash", label: "Trash", icon: Trash2 },
];

const EMAILS: Email[] = [
  {
    id: "e1",
    from: { name: "Sarah Chen", email: "sarah.chen@acmecorp.com", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sarah" },
    to: "me@nexus.io",
    subject: "Q2 Dashboard Design Review — Final Feedback",
    preview: "Hey! Reviewed the new Nexus dashboard designs. The glassmorphism cards and the violet palette look absolutely stunning. A few minor tweaks…",
    body: `Hi there,\n\nI just had a chance to thoroughly review the new Nexus dashboard designs and I have to say — I'm genuinely impressed. The glassmorphism approach works beautifully with the dark theme, and the violet accent palette gives it a premium, cohesive feel that really sets it apart from other admin kits.\n\nA few notes from the team:\n\n**What's Working Great:**\n- The chart components look exceptional, especially the sparkline cards with gradient fills\n- Sidebar collapse animation is smooth and feels premium\n- Stats card hover effects are subtle but delightful\n- Dark mode implementation is flawless\n\n**Minor Tweaks:**\n1. Could we slightly increase the contrast on the muted text in light mode? Some team members flagged it in accessibility review.\n2. The Kanban board could use drag handles that are more visually obvious.\n3. Mobile sidebar transition could be slightly faster (200ms instead of 300ms).\n\nOverall, this is exceptional work. The client is going to love this. Let's sync Thursday to finalize.\n\nBest,\nSarah`,
    timestamp: "2026-04-11T08:30:00Z",
    timeRelative: "2h ago",
    read: false,
    starred: true,
    folder: "inbox",
    labels: ["work", "design"],
    hasAttachment: true,
    attachments: [
      { name: "design-feedback.pdf", size: "2.4 MB", type: "pdf" },
      { name: "mockups-v3.fig", size: "18.2 MB", type: "figma" },
    ],
  },
  {
    id: "e2",
    from: { name: "Stripe", email: "receipts@stripe.com", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=stripe" },
    to: "me@nexus.io",
    subject: "Your subscription receipt — April 2026",
    preview: "Thanks for your payment of $149.00 for the Nexus Pro annual plan. Your next billing date is April 11, 2027.",
    body: `Thank you for your payment.\n\nReceipt Details:\n- Plan: Nexus Admin UI Kit (Annual)\n- Amount: $149.00\n- Date: April 11, 2026\n- Invoice ID: IN-2026-001482\n\nYour plan is active and will renew on April 11, 2027.\n\nDownload your invoice from the link below or visit your billing dashboard.\n\nQuestions? Contact support@nexus.io\n\n— The Nexus Team`,
    timestamp: "2026-04-11T07:00:00Z",
    timeRelative: "3h ago",
    read: false,
    starred: false,
    folder: "inbox",
    labels: ["finance"],
    hasAttachment: true,
    attachments: [{ name: "receipt-apr-2026.pdf", size: "84 KB", type: "pdf" }],
  },
  {
    id: "e3",
    from: { name: "Marcus Kim", email: "marcus@devteam.io", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus" },
    to: "me@nexus.io",
    subject: "Re: Authentication flow — Zod v4 upgrade",
    preview: "Pushed the Zod v4 refactor to the branch. All the schemas are updated and the register form is now fully typed. Also fixed the issue with…",
    body: `Hey!\n\nPushed the Zod v4 refactor branch. Here's what changed:\n\n1. Migrated all schemas to the new z.object() API — much cleaner now\n2. Fixed the required_error → message rename that was breaking the register form\n3. Updated @hookform/resolvers to v5 to match\n4. Added coerce.number() for price/stock fields in the product form\n\nAll TypeScript errors in the old schemas are cleared. CI is green.\n\nPR link: github.com/nexus-ui/auth-refactor\n\nLet me know if you want any changes!\n\nMarcus`,
    timestamp: "2026-04-11T05:45:00Z",
    timeRelative: "5h ago",
    read: true,
    starred: false,
    folder: "inbox",
    labels: ["work"],
    hasAttachment: false,
  },
  {
    id: "e4",
    from: { name: "Priya Nair", email: "priya@uxreview.co", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=priya" },
    to: "me@nexus.io",
    subject: "UX Audit Report — Nexus Admin v2.1",
    preview: "Completed the full UX audit. Great news — the overall score improved to 94/100! The new onboarding flow reduced the drop-off rate by 38%…",
    body: `Hello,\n\nI've completed the comprehensive UX audit for Nexus Admin v2.1. Here are the highlights:\n\n**Overall Score: 94/100** (up from 87 in v2.0)\n\n**Key Improvements:**\n- Onboarding drop-off reduced by 38%\n- Task completion time improved by 22%\n- User satisfaction score: 4.7/5.0\n\n**Areas to watch:**\n- Mobile table overflow on screens < 360px\n- Tooltip delay could be reduced to 300ms\n\nFull report attached. Schedule a call to go through the findings?\n\nPriya`,
    timestamp: "2026-04-10T18:00:00Z",
    timeRelative: "Yesterday",
    read: true,
    starred: true,
    folder: "inbox",
    labels: ["work", "design"],
    hasAttachment: true,
    attachments: [{ name: "ux-audit-v2.1.pdf", size: "5.8 MB", type: "pdf" }],
  },
  {
    id: "e5",
    from: { name: "GitHub", email: "noreply@github.com", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=github" },
    to: "me@nexus.io",
    subject: "[nexus-ui] PR #142 merged — Add coding agent page",
    preview: "Your pull request #142 'feat: add coding agent page with full flow UI' was merged into main by @guptabittu0.",
    body: `Pull request #142 was successfully merged into main.\n\nTitle: feat: add coding agent page with full flow UI\nMerged by: @guptabittu0\nCommits: 3\nFiles changed: 4\n\nChanges:\n+ app/(dashboard)/coding-agent/page.tsx\n± components/layout/Sidebar.tsx\n± components/layout/MobileSidebar.tsx\n\nView the merged PR on GitHub.`,
    timestamp: "2026-04-10T14:30:00Z",
    timeRelative: "Yesterday",
    read: true,
    starred: false,
    folder: "inbox",
    labels: ["work"],
    hasAttachment: false,
  },
  {
    id: "e6",
    from: { name: "Lena Müller", email: "lena@clients.de", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=lena" },
    to: "me@nexus.io",
    subject: "🚨 Urgent: Production deployment issue",
    preview: "Hi, we are experiencing a critical issue on production since 2PM. The dashboard is showing blank cards on the reports page for all enterprise users…",
    body: `Hi,\n\nWe are experiencing a critical production issue affecting all enterprise tier users.\n\n**Issue:** Dashboard shows blank cards on the /reports page\n**Started:** ~2:00 PM CET\n**Affected users:** All enterprise plan (234 accounts)\n**Error in console:** Cannot read properties of undefined (reading 'data')\n\nThis needs to be resolved urgently. Our SLA requires 99.9% uptime and we're currently at risk of breaching it.\n\nPlease let us know the ETA for a fix.\n\nLena Müller\nCTO, Acme Corp Enterprise`,
    timestamp: "2026-04-10T12:00:00Z",
    timeRelative: "Yesterday",
    read: false,
    starred: true,
    folder: "inbox",
    labels: ["urgent", "work"],
    hasAttachment: false,
  },
  {
    id: "e7",
    from: { name: "Product Hunt", email: "hello@producthunt.com", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=producthunt" },
    to: "me@nexus.io",
    subject: "🏆 Nexus Admin is trending — #3 Product of the Day!",
    preview: "Congratulations! Nexus Admin UI Kit is trending on Product Hunt with 847 upvotes and counting. You're currently #3 Product of the Day!",
    body: `Congratulations! 🎉\n\nYour product "Nexus Admin UI Kit" is currently:\n\n🥉 #3 Product of the Day\n⬆️ 847 upvotes\n💬 124 comments\n\nKeep engaging with the community — reply to comments, share on social, and keep the momentum going!\n\n— The Product Hunt Team`,
    timestamp: "2026-04-09T09:00:00Z",
    timeRelative: "2 days ago",
    read: true,
    starred: false,
    folder: "inbox",
    labels: [],
    hasAttachment: false,
  },
];

// ─── Compose Modal ───────────────────────────────────────────────────────────

function ComposeModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 w-[540px] max-w-[calc(100vw-2rem)] animate-slide-up">
      <Card className="overflow-hidden shadow-2xl shadow-black/20 ring-1 ring-border/60">
        {/* Header */}
        <div className="flex items-center justify-between bg-muted/60 px-4 py-3">
          <span className="text-sm font-semibold">New Message</span>
          <button onClick={onClose} aria-label="Close email" className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-border/60">
          <div className="flex items-center gap-3 px-4 py-2">
            <span className="w-8 text-[11px] font-medium text-muted-foreground">To</span>
            <Input placeholder="recipient@example.com" className="h-7 border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0" />
          </div>
          <div className="flex items-center gap-3 px-4 py-2">
            <span className="w-8 text-[11px] font-medium text-muted-foreground">Subj</span>
            <Input placeholder="Subject" className="h-7 border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0" />
          </div>
          <textarea
            rows={8}
            placeholder="Write your message…"
            className="w-full resize-none bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60"
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border/60 bg-muted/30 px-4 py-2">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm"><Paperclip className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon-sm"><Tag className="h-4 w-4" /></Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>Discard</Button>
            <Button size="sm" className="gap-2">
              <Send className="h-3.5 w-3.5" />
              Send
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Email List Item ─────────────────────────────────────────────────────────

function EmailListItem({
  email,
  isSelected,
  onClick,
  onStar,
}: {
  email: Email;
  isSelected: boolean;
  onClick: () => void;
  onStar: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full px-3 py-3 text-left transition-colors",
        isSelected ? "bg-primary/8" : email.read ? "hover:bg-muted/50" : "bg-muted/30 hover:bg-muted/60"
      )}
    >
      {/* Unread indicator */}
      {!email.read && (
        <span className="absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
      )}

      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="relative shrink-0 pt-0.5">
          <Avatar className="h-9 w-9">
            <AvatarImage src={email.from.avatar} alt={email.from.name} />
            <AvatarFallback className="text-[11px] font-semibold">
              {email.from.name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={cn("flex-1 truncate text-[13px]", !email.read ? "font-semibold" : "font-medium text-muted-foreground")}>
              {email.from.name}
            </span>
            <span className="shrink-0 text-[10px] text-muted-foreground">{email.timeRelative}</span>
          </div>

          <p className={cn("truncate text-[12px]", !email.read ? "font-medium text-foreground" : "text-muted-foreground")}>
            {email.subject}
          </p>
          <p className="truncate text-[11px] text-muted-foreground/70">
            {email.preview}
          </p>

          {/* Labels & icons row */}
          <div className="mt-1.5 flex items-center gap-1.5">
            {email.labels.slice(0, 2).map((l) => (
              <span key={l} className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-semibold leading-none", LABELS[l].bg, LABELS[l].color)}>
                {LABELS[l].label}
              </span>
            ))}
            {email.hasAttachment && (
              <Paperclip className="ml-auto h-3 w-3 text-muted-foreground/50" />
            )}
          </div>
        </div>
      </div>

      {/* Star button (hover reveal) */}
      <button
        onClick={onStar}
        className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100"
      >
        {email.starred ? (
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        ) : (
          <StarOff className="h-3.5 w-3.5 text-muted-foreground/40 hover:text-amber-400" />
        )}
      </button>
    </button>
  );
}

// ─── Email Reader ─────────────────────────────────────────────────────────────

function EmailReader({ email, onClose }: { email: Email; onClose: () => void }) {
  const [replied, setReplied] = React.useState(false);

  const ATTACHMENT_ICONS: Record<string, string> = {
    pdf: "📄",
    figma: "🎨",
    default: "📎",
  };

  return (
    <div className="flex h-full flex-col">
      {/* Reader Header */}
      <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" onClick={onClose} title="Back">
            <X className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" title="Archive">
            <Archive className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" title="Delete">
            <Trash2 className="h-4 w-4" />
          </Button>
          <Separator orientation="vertical" className="mx-1 h-5" />
          <Button variant="ghost" size="icon-sm" title="Mark unread">
            <Check className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="ghost" size="icon-sm">
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>

      {/* Email content */}
      <ScrollArea className="flex-1">
        <div className="px-6 py-5">
          {/* Subject */}
          <h2 className="text-xl font-semibold leading-snug">{email.subject}</h2>

          {/* Labels */}
          {email.labels.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {email.labels.map((l) => (
                <span key={l} className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", LABELS[l].bg, LABELS[l].color)}>
                  {LABELS[l].label}
                </span>
              ))}
            </div>
          )}

          {/* From / To */}
          <div className="mt-4 flex items-start gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={email.from.avatar} alt={email.from.name} />
              <AvatarFallback className="text-xs font-semibold">
                {email.from.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{email.from.name}</span>
                <span className="hidden text-[11px] text-muted-foreground sm:inline">&lt;{email.from.email}&gt;</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <span>to {email.to}</span>
                <span>·</span>
                <span>{email.timeRelative}</span>
              </div>
            </div>
            <button className="text-muted-foreground/50 hover:text-muted-foreground transition-colors">
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <Separator className="my-4" />

          {/* Body */}
          <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
            {email.body.split("\n").map((para, i) => {
              if (para.startsWith("**") && para.endsWith("**")) {
                return <p key={i} className="font-semibold text-foreground">{para.slice(2, -2)}</p>;
              }
              if (para === "") return <div key={i} className="h-2" />;
              // Handle **bold** inline
              return (
                <p key={i}>
                  {para.split(/(\*\*.*?\*\*)/g).map((chunk, j) =>
                    chunk.startsWith("**") && chunk.endsWith("**") ? (
                      <strong key={j}>{chunk.slice(2, -2)}</strong>
                    ) : (
                      <span key={j}>{chunk}</span>
                    )
                  )}
                </p>
              );
            })}
          </div>

          {/* Attachments */}
          {email.attachments && email.attachments.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                <Paperclip className="h-3 w-3" />
                Attachments ({email.attachments.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {email.attachments.map((att) => (
                  <button
                    key={att.name}
                    className="group flex items-center gap-2.5 rounded-xl border border-border/60 bg-muted/40 px-3 py-2 transition-colors hover:bg-muted hover:border-border"
                  >
                    <span className="text-lg leading-none">
                      {ATTACHMENT_ICONS[att.type] || ATTACHMENT_ICONS.default}
                    </span>
                    <div className="text-left">
                      <p className="text-[12px] font-medium">{att.name}</p>
                      <p className="text-[10px] text-muted-foreground">{att.size}</p>
                    </div>
                    <Download className="ml-1 h-3.5 w-3.5 text-muted-foreground/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Reply bar */}
      {!replied ? (
        <div className="border-t border-border/60 px-5 py-3">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => setReplied(true)}
            >
              <Reply className="h-3.5 w-3.5" />
              Reply
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <ReplyAll className="h-3.5 w-3.5" />
              Reply All
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Forward className="h-3.5 w-3.5" />
              Forward
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-t border-border/60 px-5 py-4 space-y-3">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <Reply className="h-3.5 w-3.5" />
            <span>Replying to <strong>{email.from.name}</strong></span>
          </div>
          <textarea
            autoFocus
            rows={3}
            placeholder="Write a reply…"
            className="w-full resize-none rounded-xl border border-border/60 bg-muted/30 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm"><Paperclip className="h-3.5 w-3.5" /></Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setReplied(false)}>Cancel</Button>
              <Button size="sm" className="gap-2">
                <Send className="h-3.5 w-3.5" />
                Send Reply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Empty Reader State ──────────────────────────────────────────────────────

function EmptyReader() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-violet-500/10 ring-1 ring-primary/20">
        <Inbox className="h-10 w-10 text-primary/50" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">Select an email</p>
        <p className="max-w-[220px] text-sm text-muted-foreground">
          Choose a message from the list to read it here
        </p>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function InboxPage() {
  const [activeFolder, setActiveFolder] = React.useState<FolderKey>("inbox");
  const [selectedEmail, setSelectedEmail] = React.useState<Email | null>(null);
  const [emails, setEmails] = React.useState<Email[]>(EMAILS);
  const [search, setSearch] = React.useState("");
  const [isComposing, setIsComposing] = React.useState(false);
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const filteredEmails = emails.filter((e) => {
    const matchFolder =
      activeFolder === "starred" ? e.starred : e.folder === activeFolder;
    const matchSearch =
      !search ||
      e.subject.toLowerCase().includes(search.toLowerCase()) ||
      e.from.name.toLowerCase().includes(search.toLowerCase()) ||
      e.preview.toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  const unreadCount = emails.filter((e) => !e.read && e.folder === "inbox").length;

  const handleSelectEmail = (email: Email) => {
    setSelectedEmail(email);
    // Mark as read
    setEmails((prev) =>
      prev.map((e) => (e.id === email.id ? { ...e, read: true } : e))
    );
  };

  const handleToggleStar = (e: React.MouseEvent, emailId: string) => {
    e.stopPropagation();
    setEmails((prev) =>
      prev.map((em) => (em.id === emailId ? { ...em, starred: !em.starred } : em))
    );
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsRefreshing(false);
  };

  return (
    <>
      <PageWrapper fullWidth>
        <Card className="overflow-hidden">
          <div className="flex h-[calc(100dvh-148px)] min-h-[560px]">

            {/* ── Column 1: Folders sidebar ─────────────────────────── */}
            <div className="flex w-52 shrink-0 flex-col border-r border-border/60 bg-muted/20">
              {/* Compose */}
              <div className="p-3">
                <Button
                  className="w-full gap-2 shadow-sm"
                  onClick={() => setIsComposing(true)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Compose
                </Button>
              </div>

              {/* Folders */}
              <ScrollArea className="flex-1 px-2 pb-2">
                <div className="space-y-0.5">
                  <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/50">
                    Folders
                  </p>
                  {FOLDERS.map(({ key, label, icon: Icon, count }) => {
                    const isActive = activeFolder === key;
                    return (
                      <button
                        key={key}
                        onClick={() => { setActiveFolder(key); setSelectedEmail(null); }}
                        className={cn(
                          "group relative flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
                        )}
                        <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-primary" : "text-muted-foreground/60")} />
                        <span className="flex-1 text-left">{label}</span>
                        {count !== undefined && count > 0 && (
                          <Badge
                            className={cn(
                              "h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]",
                              isActive ? "" : "bg-muted-foreground/20 text-muted-foreground"
                            )}
                            variant={isActive ? "default" : "secondary"}
                          >
                            {count}
                          </Badge>
                        )}
                      </button>
                    );
                  })}

                  {/* Labels */}
                  <p className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/50">
                    Labels
                  </p>
                  {(Object.entries(LABELS) as [LabelKey, typeof LABELS[LabelKey]][]).map(([key, config]) => (
                    <button
                      key={key}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <span className={cn("h-2.5 w-2.5 rounded-full", config.bg, config.color.replace("text-", "bg-").replace("/15", ""))} />
                      {config.label}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* ── Column 2: Email list ───────────────────────────────── */}
            <div className="flex w-[320px] shrink-0 flex-col border-r border-border/60">
              {/* List header */}
              <div className="space-y-2 border-b border-border/60 px-3 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold capitalize">{activeFolder}</h2>
                    {unreadCount > 0 && activeFolder === "inbox" && (
                      <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
                        {unreadCount} new
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5">
                    <Button variant="ghost" size="icon-sm" onClick={handleRefresh}>
                      <RefreshCw className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin")} />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <Filter className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/60" />
                  <Input
                    placeholder="Search emails…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-8 pl-8 text-[12px]"
                  />
                </div>
              </div>

              {/* Email list */}
              <ScrollArea className="flex-1">
                {filteredEmails.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                    <Inbox className="h-10 w-10 text-muted-foreground/20" />
                    <p className="text-sm text-muted-foreground">No emails found</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border/40">
                    {filteredEmails.map((email) => (
                      <EmailListItem
                        key={email.id}
                        email={email}
                        isSelected={selectedEmail?.id === email.id}
                        onClick={() => handleSelectEmail(email)}
                        onStar={(e) => handleToggleStar(e, email.id)}
                      />
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>

            {/* ── Column 3: Email reader ────────────────────────────── */}
            <div className="flex flex-1 flex-col min-w-0">
              {selectedEmail ? (
                <EmailReader
                  email={selectedEmail}
                  onClose={() => setSelectedEmail(null)}
                />
              ) : (
                <EmptyReader />
              )}
            </div>

          </div>
        </Card>
      </PageWrapper>

      {/* Compose modal */}
      {isComposing && <ComposeModal onClose={() => setIsComposing(false)} />}
    </>
  );
}
