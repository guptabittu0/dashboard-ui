import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  LayoutDashboard,
  KeyRound,
  CreditCard,
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  Command,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexus Admin — Premium Dashboard UI Kit",
  description:
    "A beautifully crafted, production-ready Admin Dashboard and SaaS UI Kit built with Next.js 16, Tailwind CSS v4, and shadcn/ui.",
};

const FEATURE_CARDS = [
  {
    icon: LayoutDashboard,
    title: "15+ Dashboard Pages",
    description: "Analytics, Kanban, Calendar, File Manager, Reports, and more — all production-ready.",
    href: "/dashboard",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    ring: "ring-violet-500/20",
  },
  {
    icon: KeyRound,
    title: "6 Auth Variants",
    description: "Glassmorphism, Split-Screen, Minimal, Multi-Step, OTP/2FA — all unique and beautiful.",
    href: "/auth-variants",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    ring: "ring-sky-500/20",
  },
  {
    icon: CreditCard,
    title: "Pricing Page",
    description: "3-tier pricing with feature comparison table, FAQ section, and sales CTA.",
    href: "/pricing",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    ring: "ring-emerald-500/20",
  },
  {
    icon: Command,
    title: "Command Palette",
    description: "Global ⌘K fuzzy search for pages, actions, and theme switching.",
    href: "/dashboard",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    ring: "ring-amber-500/20",
  },
  {
    icon: BarChart3,
    title: "Rich Charts",
    description: "Recharts-powered area, bar, pie, line, and radar charts with an 8-color palette.",
    href: "/analytics",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    ring: "ring-pink-500/20",
  },
  {
    icon: Shield,
    title: "Utility Pages",
    description: "404, 403, 500 error pages plus Coming Soon and Maintenance with countdown timers.",
    href: "/coming-soon",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    ring: "ring-indigo-500/20",
  },
];

const QUICK_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Analytics", href: "/analytics" },
  { label: "Kanban Board", href: "/kanban" },
  { label: "Auth Variants", href: "/auth-variants" },
  { label: "Pricing", href: "/pricing" },
  { label: "Coming Soon", href: "/coming-soon" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "403 Page", href: "/forbidden" },
  { label: "500 Page", href: "/error-500" },
];

export default function HomePage() {
  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center px-4 pb-20">
      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]" />
        <div className="absolute top-3/4 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-chart-4/8 blur-[120px]" />
      </div>

      {/* ── Hero ── */}
      <div className="animate-fade-in flex w-full max-w-4xl flex-col items-center pt-24 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-sm">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Nexus Admin v1.0 — Now with Command Palette
        </div>

        {/* Heading */}
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
          The Premium{" "}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
            Admin Dashboard
          </span>{" "}
          UI Kit
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          A production-grade SaaS template with 15+ pages, 6 auth variants,
          rich charts, Kanban, dark mode, and a global command palette.
          Built with Next.js 16, Tailwind CSS v4, and shadcn/ui.
        </p>

        {/* CTA row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="gap-2 rounded-xl px-7 shadow-lg shadow-primary/25">
            <Link href="/dashboard">
              <LayoutDashboard className="h-4 w-4" />
              Enter Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 rounded-xl px-7">
            <Link href="/auth-variants">
              <KeyRound className="h-4 w-4" />
              Auth Variants
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 rounded-xl border-primary/30 px-7 text-primary hover:bg-primary/10">
            <Link href="/pricing">
              <Zap className="h-4 w-4" />
              View Pricing
            </Link>
          </Button>
        </div>

        {/* ⌘K hint */}
        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground/50">
          <Command className="h-3 w-3" />
          Press
          <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
          to open the command palette from anywhere
        </p>
      </div>

      {/* ── Feature Cards ── */}
      <div className="mt-20 w-full max-w-5xl">
        <h2 className="mb-2 text-center text-2xl font-bold">Everything included</h2>
        <p className="mb-8 text-center text-sm text-muted-foreground">
          A complete toolkit — no extra setup needed.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-1 hover:border-border hover:shadow-xl hover:shadow-black/20"
            >
              <div
                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${f.bg} ${f.ring}`}
              >
                <f.icon className={`h-5 w-5 ${f.color}`} />
              </div>
              <h3 className="mb-1.5 font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              <div className={`mt-3 flex items-center gap-1 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 ${f.color}`}>
                Explore <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Quick Links ── */}
      <div className="mt-16 w-full max-w-5xl">
        <h2 className="mb-6 text-center text-lg font-semibold text-muted-foreground">
          Quick navigation
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          {QUICK_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Tech Stack ── */}
      <div className="mt-16 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground/40">
        {["Next.js 16", "Tailwind CSS v4", "shadcn/ui", "TypeScript", "Recharts", "TanStack Table", "React Hook Form", "Zod", "Bun"].map((t, i, arr) => (
          <span key={t} className="flex items-center gap-4">
            {t}
            {i < arr.length - 1 && <span>·</span>}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 text-xs text-muted-foreground/30">
        © 2026 Nexus Admin. MIT License.
      </div>
    </div>
  );
}
