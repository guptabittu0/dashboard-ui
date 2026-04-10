"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {

  Search,
  Star,
  Download,
  Sparkles,
  BarChart3,
  Layout,
  Mail,
  CreditCard,
  Shield,
  Globe,
  Palette,
  Zap,
  ExternalLink,
  Filter,
  TrendingUp,
} from "lucide-react";

interface MarketplaceItem {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  author: string;
  rating: number;
  downloads: string;
  price: "Free" | string;
  tags: string[];
  featured?: boolean;
  isNew?: boolean;
}

const ITEMS: MarketplaceItem[] = [
  {
    id: "1", name: "Analytics Pro",
    description: "Advanced analytics dashboard with real-time data visualization, funnel analysis, and cohort tracking.",
    category: "Dashboards", icon: BarChart3, iconColor: "text-violet-400", iconBg: "bg-violet-500/10 ring-violet-500/20",
    author: "Nexus Team", rating: 4.9, downloads: "12.4k", price: "Free", tags: ["charts", "analytics", "real-time"], featured: true,
  },
  {
    id: "2", name: "E-commerce Kit",
    description: "Complete online store UI — product grid, cart, checkout flow, order tracking, and admin panel.",
    category: "Templates", icon: CreditCard, iconColor: "text-emerald-400", iconBg: "bg-emerald-500/10 ring-emerald-500/20",
    author: "Commerce Labs", rating: 4.8, downloads: "8.7k", price: "$24", tags: ["e-commerce", "store", "payments"], featured: true,
  },
  {
    id: "3", name: "Auth UI Pack",
    description: "6 premium authentication screens — glassmorphism, split-screen, minimal, OTP, and multi-step.",
    category: "Components", icon: Shield, iconColor: "text-sky-400", iconBg: "bg-sky-500/10 ring-sky-500/20",
    author: "Nexus Team", rating: 4.9, downloads: "15.2k", price: "Free", tags: ["auth", "login", "signup"], isNew: true,
  },
  {
    id: "4", name: "Email Templates",
    description: "Responsive HTML email templates for transactional, marketing, and notification emails.",
    category: "Templates", icon: Mail, iconColor: "text-amber-400", iconBg: "bg-amber-500/10 ring-amber-500/20",
    author: "MailCraft Co", rating: 4.7, downloads: "6.1k", price: "$12", tags: ["email", "marketing", "responsive"],
  },
  {
    id: "5", name: "Landing Blocks",
    description: "50+ modular landing page sections — hero, features, testimonials, pricing, CTA, and footers.",
    category: "Components", icon: Layout, iconColor: "text-pink-400", iconBg: "bg-pink-500/10 ring-pink-500/20",
    author: "UI Blocks", rating: 4.6, downloads: "9.3k", price: "$19", tags: ["landing", "sections", "modular"], featured: true,
  },
  {
    id: "6", name: "i18n Toolkit",
    description: "Internationalization plugin with language switcher, RTL support, and auto-translation hooks.",
    category: "Plugins", icon: Globe, iconColor: "text-indigo-400", iconBg: "bg-indigo-500/10 ring-indigo-500/20",
    author: "GlobalUI", rating: 4.5, downloads: "3.8k", price: "Free", tags: ["i18n", "localization", "RTL"],
  },
  {
    id: "7", name: "Theme Studio",
    description: "Visual theme editor with live preview — customize colors, typography, spacing, and borders.",
    category: "Plugins", icon: Palette, iconColor: "text-rose-400", iconBg: "bg-rose-500/10 ring-rose-500/20",
    author: "Design Systems Co", rating: 4.8, downloads: "5.6k", price: "$15", tags: ["theme", "colors", "customization"], isNew: true,
  },
  {
    id: "8", name: "Performance Monitor",
    description: "Real-time Web Vitals dashboard — CLS, LCP, FID tracking with lighthouse score history.",
    category: "Plugins", icon: Zap, iconColor: "text-orange-400", iconBg: "bg-orange-500/10 ring-orange-500/20",
    author: "SpeedStack", rating: 4.4, downloads: "2.9k", price: "Free", tags: ["performance", "web-vitals", "monitoring"],
  },
  {
    id: "9", name: "SaaS Starter",
    description: "Full SaaS boilerplate — auth, billing, team management, onboarding, and settings.",
    category: "Templates", icon: TrendingUp, iconColor: "text-cyan-400", iconBg: "bg-cyan-500/10 ring-cyan-500/20",
    author: "Nexus Team", rating: 4.9, downloads: "18.5k", price: "$49", tags: ["saas", "starter", "boilerplate"], featured: true,
  },
];

const CATEGORIES = ["All", "Dashboards", "Templates", "Components", "Plugins"];

function MarketplaceCard({ item }: { item: MarketplaceItem }) {
  const Icon = item.icon;
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-lg">
      <div className="flex items-start gap-3 p-5 pb-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${item.iconBg}`}>
          <Icon className={`h-5 w-5 ${item.iconColor}`} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold leading-tight">{item.name}</h3>
            {item.isNew && (
              <Badge className="h-4 bg-emerald-500/15 px-1.5 text-[9px] text-emerald-400 ring-1 ring-emerald-500/20">New</Badge>
            )}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{item.author}</p>
        </div>
        <Badge variant={item.price === "Free" ? "secondary" : "default"} className="shrink-0">
          {item.price}
        </Badge>
      </div>

      <div className="flex-1 px-5 pb-4">
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/60 px-5 py-3">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />{item.rating}
          </span>
          <span className="flex items-center gap-1">
            <Download className="h-3 w-3" />{item.downloads}
          </span>
        </div>
        <Button variant="ghost" size="sm" className="gap-1 text-xs opacity-0 transition-opacity group-hover:opacity-100">
          View <ExternalLink className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");

  const filtered = ITEMS.filter((item) => {
    const matchesSearch = !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some((t) => t.includes(search.toLowerCase()));
    const matchesCategory = category === "All" || item.category === category;
    return matchesSearch && matchesCategory;
  });

  const featured = filtered.filter((i) => i.featured);
  const rest = filtered.filter((i) => !i.featured);

  return (
    <PageWrapper>
      <SectionHeader
        title="Marketplace"
        subtitle="Discover templates, components, and plugins"
        action={
          <Button className="gap-1.5 rounded-xl">
            <Sparkles className="h-4 w-4" />
            Submit Plugin
          </Button>
        }
      />

      {/* Search + Tabs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search marketplace..." className="h-10 rounded-xl pl-10" />
        </div>
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="rounded-xl">
            {CATEGORIES.map((c) => (
              <TabsTrigger key={c} value={c} className="rounded-lg text-xs">{c}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Stats bar */}
      <div className="flex flex-wrap gap-6 rounded-xl border border-border/60 bg-card p-4">
        {[
          { label: "Total items", value: ITEMS.length.toString() },
          { label: "Free", value: ITEMS.filter((i) => i.price === "Free").length.toString() },
          { label: "Premium", value: ITEMS.filter((i) => i.price !== "Free").length.toString() },
          { label: "Total downloads", value: "82k+" },
        ].map(({ label, value }) => (
          <div key={label}>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Featured */}
      {featured.length > 0 && (
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="h-4 w-4 text-amber-400" />
            Featured
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((item) => <MarketplaceCard key={item.id} item={item} />)}
          </div>
        </div>
      )}

      {/* All items */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {category === "All" ? "All items" : category}
          <Badge variant="secondary" className="text-[10px]">{filtered.length}</Badge>
        </h2>
        {rest.length === 0 && featured.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border/60 py-16">
            <Search className="h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">No items found</p>
            <p className="text-xs text-muted-foreground/50">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((item) => <MarketplaceCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
