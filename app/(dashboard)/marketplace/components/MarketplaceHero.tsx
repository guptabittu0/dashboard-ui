"use client";

import React from "react";
import { Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { marketplaceCategories } from "@/lib/marketplace-data";
import { cn } from "@/lib/utils";

interface MarketplaceHeroProps {
  search: string;
  onSearch: (v: string) => void;
  activeCategory: string;
  onCategory: (id: string) => void;
}

export function MarketplaceHero({
  search,
  onSearch,
  activeCategory,
  onCategory,
}: MarketplaceHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
      {/* Gradient mesh background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-10 right-10 h-56 w-56 rounded-full bg-info/15 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-5/10 blur-2xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative px-6 py-10 text-center sm:px-10 sm:py-14">
        {/* Badge */}
        <div className="mb-4 flex justify-center">
          <Badge
            variant="secondary"
            className="gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
          >
            <Sparkles className="h-3 w-3" />
            Explore 20+ Premium Extensions
          </Badge>
        </div>

        <h1 className="mb-2 bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
          Marketplace
        </h1>
        <p className="mx-auto mb-8 max-w-md text-sm text-muted-foreground">
          Discover plugins, templates, AI tools and integrations to supercharge
          your dashboard experience.
        </p>

        {/* Search */}
        <div className="relative mx-auto max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="marketplace-search"
            placeholder="Search templates, plugins, AI tools…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="h-12 rounded-xl pl-11 pr-4 text-sm shadow-sm ring-1 ring-border/80 focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Search marketplace"
          />
          {search && (
            <button
              onClick={() => onSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Quick-pills */}
        <div
          className="mt-6 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter by category"
        >
          {marketplaceCategories.map((cat) => (
            <button
              key={cat.id}
              id={`category-pill-${cat.id}`}
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => onCategory(cat.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150",
                activeCategory === cat.id
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25"
                  : "border-border bg-background/50 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
              )}
            >
              {cat.label}
              <span
                className={cn(
                  "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px]",
                  activeCategory === cat.id
                    ? "bg-white/20 text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
