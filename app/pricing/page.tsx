import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Check,
  Sparkles,
  Zap,
  Building2,
  ArrowRight,
  HelpCircle,
  Mail,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Pricing Page Template — SaaS Pricing UI",
  description:
    "Free SaaS pricing page template with 3-tier pricing cards, feature comparison table, FAQ, and sales CTA. Built with Next.js 16 and shadcn/ui.",
};

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For individuals and small projects getting started.",
    icon: Zap,
    badge: null,
    cta: "Get Started Free",
    ctaVariant: "outline" as const,
    href: "/register",
    features: [
      "Up to 3 team members",
      "5 dashboards",
      "Basic analytics",
      "1,000 API requests / mo",
      "Community support",
      "7-day data retention",
    ],
    excluded: [
      "Custom branding",
      "Advanced reports",
      "Priority support",
      "SSO / SAML",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    period: "per seat / month",
    description: "For growing teams that need powerful analytics and collaboration.",
    icon: Sparkles,
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaVariant: "default" as const,
    href: "/register",
    features: [
      "Unlimited team members",
      "Unlimited dashboards",
      "Advanced analytics & reports",
      "100,000 API requests / mo",
      "Priority email support",
      "90-day data retention",
      "Custom branding",
      "Slack & Webhook integrations",
      "Export to CSV / PDF",
    ],
    excluded: [
      "SSO / SAML",
      "Dedicated account manager",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "tailored pricing",
    description: "For large organizations with compliance and scale requirements.",
    icon: Building2,
    badge: null,
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
    href: "#",
    features: [
      "Everything in Pro",
      "Unlimited API requests",
      "SSO / SAML authentication",
      "Unlimited data retention",
      "Dedicated account manager",
      "99.99% SLA guarantee",
      "On-premise deployment option",
      "Custom integrations",
      "Audit logs & compliance",
      "Phone support",
    ],
    excluded: [],
  },
];

const COMPARISON = [
  { feature: "Team members", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
  { feature: "Dashboards", free: "5", pro: "Unlimited", enterprise: "Unlimited" },
  { feature: "API requests / mo", free: "1K", pro: "100K", enterprise: "Unlimited" },
  { feature: "Data retention", free: "7 days", pro: "90 days", enterprise: "Unlimited" },
  { feature: "Analytics", free: "Basic", pro: "Advanced", enterprise: "Advanced" },
  { feature: "Custom branding", free: "—", pro: "✓", enterprise: "✓" },
  { feature: "SSO / SAML", free: "—", pro: "—", enterprise: "✓" },
  { feature: "Priority support", free: "—", pro: "Email", enterprise: "Phone + Email" },
  { feature: "SLA", free: "—", pro: "99.9%", enterprise: "99.99%" },
  { feature: "On-premise", free: "—", pro: "—", enterprise: "✓" },
];

const FAQ = [
  {
    q: "Can I switch plans any time?",
    a: "Yes. Upgrade or downgrade whenever you want — changes apply at the start of your next billing cycle.",
  },
  {
    q: "Is there a free trial for Pro?",
    a: "Absolutely. Every Pro plan comes with a 14-day free trial, no credit card required.",
  },
  {
    q: "What happens when I exceed my API limit?",
    a: "We'll notify you at 80% usage. If you exceed your limit, requests are throttled (not blocked). Upgrade anytime to increase.",
  },
  {
    q: "Do you offer discounts for annual billing?",
    a: "Yes — save 20% when you switch to annual billing. Contact sales for Enterprise pricing.",
  },
];

export default function PricingPage() {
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
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">Dashboard</Button>
            </Link>
            <Link href="/login">
              <Button size="sm" className="gap-1.5">
                Sign in
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">
        {/* ── Hero ── */}
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4 gap-1.5 rounded-full border-primary/30 bg-primary/10 px-3 py-1 text-primary">
            <Sparkles className="h-3 w-3" />
            Simple, transparent pricing
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Plans that scale with{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
              your team
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Start free, upgrade when you&apos;re ready. No hidden fees, no surprise charges.
            Cancel anytime.
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const isPopular = plan.badge === "Most Popular";
            return (
              <div
                key={plan.name}
                id={`plan-${plan.name.toLowerCase()}`}
                className={`relative flex flex-col overflow-hidden rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-xl ${
                  isPopular
                    ? "border-primary/50 bg-card shadow-lg shadow-primary/10 ring-1 ring-primary/20"
                    : "border-border/60 bg-card"
                }`}
              >
                {/* Popular badge */}
                {isPopular && (
                  <div className="bg-primary px-4 py-1.5 text-center text-xs font-semibold text-primary-foreground">
                    ⭐ Most Popular
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  {/* Plan header */}
                  <div className="mb-6">
                    <div className="mb-3 flex items-center gap-2.5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isPopular
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="text-xl font-bold">{plan.name}</h2>
                    </div>
                    <div className="mb-2 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                      {plan.price !== "Custom" && (
                        <span className="text-sm text-muted-foreground">/{plan.period}</span>
                      )}
                    </div>
                    {plan.price === "Custom" && (
                      <span className="text-sm text-muted-foreground">{plan.period}</span>
                    )}
                    <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                  </div>

                  <Separator className="mb-6" />

                  {/* Features */}
                  <div className="mb-6 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span className="text-sm">{f}</span>
                      </div>
                    ))}
                    {plan.excluded.map((f) => (
                      <div key={f} className="flex items-start gap-2.5 opacity-40">
                        <span className="mt-0.5 h-4 w-4 shrink-0 text-center text-xs">—</span>
                        <span className="text-sm line-through">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button
                    asChild
                    variant={plan.ctaVariant}
                    className={`w-full gap-1.5 rounded-xl ${
                      isPopular ? "shadow-lg shadow-primary/25" : ""
                    }`}
                  >
                    <Link href={plan.href}>
                      {plan.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Comparison Table ── */}
        <div className="mt-20">
          <h2 className="mb-2 text-center text-2xl font-bold">Compare plans in detail</h2>
          <p className="mb-8 text-center text-sm text-muted-foreground">
            Everything you need, at a glance.
          </p>
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/30">
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold">Free</th>
                    <th className="px-6 py-4 text-center font-semibold text-primary">Pro</th>
                    <th className="px-6 py-4 text-center font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {COMPARISON.map((row) => (
                    <tr key={row.feature} className="transition-colors hover:bg-muted/20">
                      <td className="px-6 py-3 font-medium">{row.feature}</td>
                      {[row.free, row.pro, row.enterprise].map((val, i) => (
                        <td
                          key={i}
                          className={`px-6 py-3 text-center ${
                            val === "✓"
                              ? "text-emerald-400"
                              : val === "—"
                              ? "text-muted-foreground/40"
                              : ""
                          }`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="mt-20">
          <h2 className="mb-2 text-center text-2xl font-bold">Frequently asked questions</h2>
          <p className="mb-8 text-center text-sm text-muted-foreground">
            Can&apos;t find what you&apos;re looking for? Reach out to our team.
          </p>
          <div className="mx-auto max-w-3xl space-y-4">
            {FAQ.map(({ q, a }) => (
              <div
                key={q}
                className="rounded-xl border border-border/60 bg-card p-5 transition-all hover:border-border hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">{q}</p>
                    <p className="mt-1.5 text-sm text-muted-foreground">{a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="mt-20 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 p-10 text-center">
          <h2 className="text-2xl font-bold">Still have questions?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Our team is happy to help you choose the right plan.
            Get a personalized demo or chat with sales.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button className="gap-1.5 rounded-xl">
              <Mail className="h-4 w-4" />
              Contact Sales
            </Button>
            <Button variant="outline" asChild className="gap-1.5 rounded-xl">
              <Link href="/dashboard">
                Explore Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
