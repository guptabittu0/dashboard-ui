import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  LayoutDashboard,
  KeyRound,
  CreditCard,
  Sparkles,
  Shield,
  BarChart3,
  Command,
} from "lucide-react";
import type { Metadata } from "next";
import { JsonLd, softwareAppSchema, websiteSchema, faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Nexus Admin — Free Next.js + shadcn/ui Dashboard",
  description:
    "Free, open-source admin dashboard UI kit. 30+ pages, 6 auth variants, dark mode, Marketplace, Chat, Kanban. Built with Next.js 16, Tailwind CSS v4, and shadcn/ui. MIT License.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nexus Admin — Free Next.js + shadcn/ui Dashboard",
    description:
      "Free admin dashboard template. 30+ pages, dark mode, Marketplace, Chat, Kanban. MIT licensed.",
    url: "/",
  },
};

const FEATURE_CARDS = [
  {
    icon: LayoutDashboard,
    title: "30+ Dashboard Pages",
    description:
      "Analytics, Kanban, Calendar, File Manager, Chat, Marketplace, Reports, and more — all production-ready.",
    href: "/dashboard",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    ring: "ring-violet-500/20",
  },
  {
    icon: KeyRound,
    title: "6 Free Auth Variants",
    description:
      "Glassmorphism, Split-Screen, Minimal, Multi-Step, OTP/2FA — all unique, polished, and free.",
    href: "/auth-variants",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    ring: "ring-sky-500/20",
  },
  {
    icon: CreditCard,
    title: "Pricing Page",
    description:
      "3-tier pricing with feature comparison table, FAQ section, and sales CTA.",
    href: "/pricing",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    ring: "ring-emerald-500/20",
  },
  {
    icon: Command,
    title: "Command Palette",
    description:
      "Global ⌘K fuzzy search for pages, actions, and theme switching.",
    href: "/dashboard",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    ring: "ring-amber-500/20",
  },
  {
    icon: BarChart3,
    title: "Rich Charts",
    description:
      "Recharts-powered area, bar, pie, line, and radar charts with an 8-color palette.",
    href: "/analytics",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    ring: "ring-pink-500/20",
  },
  {
    icon: Shield,
    title: "Utility Pages",
    description:
      "404, 403, 500 error pages plus Coming Soon and Maintenance with countdown timers.",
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
  { label: "Marketplace", href: "/marketplace" },
  { label: "Chat", href: "/chat" },
  { label: "Auth Variants", href: "/auth-variants" },
  { label: "Pricing", href: "/pricing" },
  { label: "Coming Soon", href: "/coming-soon" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "403 Page", href: "/forbidden" },
  { label: "500 Page", href: "/error-500" },
];

const FAQ_ITEMS = [
  {
    question: "Is Nexus Admin completely free?",
    answer:
      "Yes — Nexus Admin is 100% free and open-source under the MIT License. You can use it for personal and commercial projects with no attribution required.",
  },
  {
    question: "What technologies does it use?",
    answer:
      "Built with Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui, TypeScript, Recharts, TanStack Table, React Hook Form, and Zod.",
  },
  {
    question: "Does it include dark mode?",
    answer:
      "Yes. It ships with a beautiful dark theme (deep slate + violet accent) and a clean light theme. Toggle between them with a single click or keyboard shortcut.",
  },
  {
    question: "How many pages are included?",
    answer:
      "30+ pages: Dashboard, Analytics, Reports, Users, Products, Orders, Kanban, Calendar, File Manager, Chat/Messenger, Marketplace, Coding Agent, Invoices, Transactions, Notifications, Messages, Profile, Settings, Pricing, 6 Auth variants, and 5 utility pages.",
  },
  {
    question: "Can I use this as a SaaS boilerplate?",
    answer:
      "Absolutely. It includes auth page variants, pricing pages, and a complete design system you can customize to match your brand.",
  },
  {
    question: "Does it work with Next.js App Router?",
    answer:
      "Yes — built entirely with the Next.js App Router. Uses Server Components where possible and Client Components for interactive parts.",
  },
];

export default function HomePage() {
  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center px-4 pb-20">
      {/* Structured Data */}
      <JsonLd data={softwareAppSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema(FAQ_ITEMS)} />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]" />
        <div className="absolute top-3/4 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-chart-4/8 blur-[120px]" />
      </div>

      {/* ── Hero ── */}
      <div className="animate-fade-in flex w-full max-w-4xl flex-col items-center pt-24 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-sm">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Free &amp; Open Source — MIT License
        </div>

        {/* H1 — "Free" is the first word for SEO */}
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
          Free{" "}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
            Admin Dashboard
          </span>{" "}
          UI Kit
        </h1>

        {/* Subtitle — keyword rich */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          A free, production-ready <strong className="text-foreground/80">admin dashboard template</strong> and{" "}
          <strong className="text-foreground/80">SaaS UI kit</strong> with 30+ pages,
          6 auth variants, dark mode, Marketplace, Chat, Kanban, and a global command palette.
          Built with{" "}
          <strong className="text-foreground/80">Next.js 16</strong>,{" "}
          <strong className="text-foreground/80">Tailwind CSS v4</strong>, and{" "}
          <strong className="text-foreground/80">shadcn/ui</strong>.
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
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 rounded-xl border-primary/30 px-7 text-primary hover:bg-primary/10"
          >
            <a
              href="https://github.com/guptabittu0/dashboard-ui"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Sparkles className="h-4 w-4" />
              GitHub
            </a>
          </Button>
        </div>

        {/* Stats bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-border/40 pt-8">
          {[
            { label: "Pages", value: "30+" },
            { label: "Auth Variants", value: "6" },
            { label: "Components", value: "50+" },
            { label: "License", value: "MIT" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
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
      <section className="mt-20 w-full max-w-5xl" aria-labelledby="features-heading">
        <h2 id="features-heading" className="mb-2 text-center text-2xl font-bold">
          Everything included — completely free
        </h2>
        <p className="mb-8 text-center text-sm text-muted-foreground">
          A complete free dashboard toolkit — no paywalls, no setup fees.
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
      </section>

      {/* ── Quick Links ── */}
      <nav className="mt-16 w-full max-w-5xl" aria-label="Quick navigation">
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
      </nav>

      {/* ── FAQ ── */}
      <section className="mt-20 w-full max-w-3xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-8 text-center text-2xl font-bold">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-border/60 bg-card px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <div className="mt-16 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground/40">
        {[
          "Next.js 16",
          "Tailwind CSS v4",
          "shadcn/ui",
          "TypeScript",
          "Recharts",
          "TanStack Table",
          "React Hook Form",
          "Zod",
          "Bun",
        ].map((t, i, arr) => (
          <span key={t} className="flex items-center gap-4">
            {t}
            {i < arr.length - 1 && <span>·</span>}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 flex items-center gap-4 text-xs text-muted-foreground/30">
        <span>© 2026 Nexus Admin.</span>
        <span>MIT License.</span>
        <a
          href="https://github.com/guptabittu0/dashboard-ui"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-muted-foreground/60"
        >
          GitHub ↗
        </a>
      </div>
    </div>
  );
}
