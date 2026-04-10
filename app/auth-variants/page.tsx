import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "6 Free Auth Page Designs — Login, Register, OTP",
  description:
    "6 free, production-ready authentication page templates: glassmorphism, split-screen, minimal, multi-step, and OTP/2FA. Built with Next.js 16 and shadcn/ui.",
};


const VARIANTS = [
  {
    id: "glassmorphism-login",
    title: "Glassmorphism Login",
    description:
      "Dark glass-card on a gradient-mesh background. Google OAuth + email/password with show/hide toggle and remember-me.",
    href: "/login",
    badge: "Dark · Glass",
    badgeColor: "bg-violet-500/15 text-violet-400 ring-violet-500/20",
    gradient: "from-violet-600/20 via-indigo-600/10 to-transparent",
    accentColor: "#7c3aed",
    preview: {
      bg: "bg-[oklch(0.14_0.005_285)]",
      card: "bg-white/5 border border-white/10",
      inputBg: "bg-white/5 border border-white/10",
      textPrimary: "text-white",
      textMuted: "text-white/50",
      btnBg: "bg-violet-600",
    },
  },
  {
    id: "split-login",
    title: "Split-Screen Login",
    description:
      "50/50 split: animated brand panel (floating orbs, feature list, testimonial) on the left, clean form panel on the right.",
    href: "/login-split",
    badge: "Split · Brand Panel",
    badgeColor: "bg-indigo-500/15 text-indigo-400 ring-indigo-500/20",
    gradient: "from-indigo-600/20 via-sky-600/10 to-transparent",
    accentColor: "#4f46e5",
    preview: null,
  },
  {
    id: "minimal-login",
    title: "Minimal Login",
    description:
      "Gradient-border card with uppercase label styling. Google + GitHub OAuth above the fold, ultra-clean typography.",
    href: "/login-minimal",
    badge: "Minimal · Gradient Border",
    badgeColor: "bg-sky-500/15 text-sky-400 ring-sky-500/20",
    gradient: "from-sky-600/20 via-cyan-600/10 to-transparent",
    accentColor: "#0369a1",
    preview: null,
  },
  {
    id: "split-register",
    title: "Split-Screen Register",
    description:
      "Reversed layout (brand panel right). Green/teal palette, social proof avatars, full name + email + password + confirm fields.",
    href: "/register-split",
    badge: "Split · Sign Up",
    badgeColor: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/20",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    accentColor: "#059669",
    preview: null,
  },
  {
    id: "otp-verify",
    title: "OTP / 2-FA Verify",
    description:
      "6-digit code input with auto-focus, paste support, animated progress bar, 60s resend countdown, and success animation.",
    href: "/verify-otp",
    badge: "2-Factor Auth",
    badgeColor: "bg-amber-500/15 text-amber-400 ring-amber-500/20",
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
    accentColor: "#d97706",
    preview: null,
  },
  {
    id: "multi-step-register",
    title: "Multi-Step Register",
    description:
      "Stepper-based sign-up flow. Account info → Personal details → Preferences — with validation at each step.",
    href: "/register",
    badge: "Multi-step",
    badgeColor: "bg-rose-500/15 text-rose-400 ring-rose-500/20",
    gradient: "from-rose-600/20 via-pink-600/10 to-transparent",
    accentColor: "#e11d48",
    preview: null,
  },
];

const FLOW_CARDS = [
  {
    href: "/forgot-password",
    label: "Forgot Password",
    desc: "Email prompt to request a reset link",
    icon: "🔑",
  },
  {
    href: "/reset-password",
    label: "Reset Password",
    desc: "Token-validated new-password form",
    icon: "🔐",
  },
  {
    href: "/verify-otp",
    label: "OTP Verification",
    desc: "6-digit email / SMS code entry",
    icon: "📬",
  },
];

export default function AuthVariantsPage() {
  return (
    <div className="min-h-dvh bg-background">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-md shadow-primary/25">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold">Nexus</span>
          </Link>
          <Link href="/dashboard">
            <Button size="sm" className="gap-1.5">
              Go to Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">
        {/* Hero */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Auth UI Kit
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Auth{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
              Variants
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            6 production-ready authentication screens — glassmorphism, split-screen,
            minimal, multi-step, and 2FA. Dark &amp; light mode supported.
          </p>
        </div>

        {/* Main variant cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VARIANTS.map((v) => (
            <Link
              key={v.id}
              id={`variant-card-${v.id}`}
              href={v.href}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-xl hover:shadow-black/20"
            >
              {/* Gradient accent */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${v.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              {/* Preview area */}
              <div className="relative h-36 overflow-hidden border-b border-border/60 bg-muted/30">
                {/* Abstract preview */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="flex h-20 w-44 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-inner"
                    style={{
                      background: `radial-gradient(ellipse at 30% 40%, ${v.accentColor}22 0%, transparent 60%)`,
                      borderColor: `${v.accentColor}30`,
                    }}
                  >
                    <div className="space-y-1.5 px-4 w-full">
                      <div
                        className="h-1.5 w-3/4 rounded-full opacity-60"
                        style={{ background: v.accentColor }}
                      />
                      <div className="h-1 w-full rounded-full bg-white/10" />
                      <div className="h-1 w-5/6 rounded-full bg-white/10" />
                      <div
                        className="mt-2 h-4 w-full rounded-md opacity-80"
                        style={{ background: v.accentColor }}
                      />
                    </div>
                  </div>
                </div>
                {/* Orb decoration */}
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-xl"
                  style={{ background: v.accentColor }}
                />
              </div>

              {/* Body */}
              <div className="relative p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h2 className="font-semibold leading-snug">{v.title}</h2>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <span
                  className={`mb-3 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${v.badgeColor}`}
                >
                  {v.badge}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {v.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-all group-hover:opacity-100">
                  View page
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Supporting flows */}
        <div className="mt-16">
          <h2 className="mb-1 text-xl font-bold">Supporting Flows</h2>
          <p className="mb-6 text-sm text-muted-foreground">
            Utility pages that complete the authentication journey.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {FLOW_CARDS.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                id={`flow-card-${f.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="group flex items-start gap-4 rounded-xl border border-border/60 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-md"
              >
                <span className="text-2xl">{f.icon}</span>
                <div>
                  <p className="font-medium group-hover:text-primary transition-colors">
                    {f.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Feature table */}
        <div className="mt-16 rounded-2xl border border-border/60 bg-card overflow-hidden">
          <div className="border-b border-border/60 px-6 py-4">
            <h2 className="font-semibold">Feature comparison</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 bg-muted/30">
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Variant</th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">Google OAuth</th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">GitHub OAuth</th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">Email + PW</th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">Brand Panel</th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">Animations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {[
                  ["Glassmorphism", "✓", "—", "✓", "—", "✓"],
                  ["Split-Screen Login", "✓", "✓", "✓", "✓", "✓"],
                  ["Minimal", "✓", "✓", "✓", "—", "✓"],
                  ["Split-Screen Register", "✓", "✓", "✓", "✓", "✓"],
                  ["OTP / 2FA", "—", "—", "—", "—", "✓"],
                  ["Multi-Step Register", "—", "—", "✓", "—", "✓"],
                ].map(([name, ...cells]) => (
                  <tr key={name} className="transition-colors hover:bg-muted/20">
                    <td className="px-6 py-3 font-medium">{name}</td>
                    {cells.map((c, i) => (
                      <td
                        key={i}
                        className={`px-4 py-3 text-center ${c === "✓" ? "text-emerald-400" : "text-muted-foreground/40"}`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
