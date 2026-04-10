"use client";

import React from "react";
import { SlidersHorizontal, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { marketplaceCategories, marketplaceTags } from "@/lib/marketplace-data";
import { cn } from "@/lib/utils";

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  tags: string[];
  badges: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilter: (patch: Partial<FilterState>) => void;
  onReset: () => void;
  resultCount: number;
}

const badgeOptions = ["New", "Hot", "Sale", "Featured", "Popular"];

export function FilterSidebar({
  filters,
  onFilter,
  onReset,
  resultCount,
}: FilterSidebarProps) {
  const activeFilterCount =
    (filters.category !== "all" ? 1 : 0) +
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < 500 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    filters.tags.length +
    filters.badges.length;

  function toggleTag(tag: string) {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onFilter({ tags: newTags });
  }

  function toggleBadge(badge: string) {
    const newBadges = filters.badges.includes(badge)
      ? filters.badges.filter((b) => b !== badge)
      : [...filters.badges, badge];
    onFilter({ badges: newBadges });
  }

  return (
    <aside
      className="flex h-fit flex-col gap-5 rounded-2xl border border-border bg-card p-5"
      aria-label="Marketplace filters"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-semibold">Filters</span>
          {activeFilterCount > 0 && (
            <Badge className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            id="filter-reset-btn"
            onClick={onReset}
            className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs text-muted-foreground hover:text-destructive"
            aria-label="Reset all filters"
          >
            <X className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">{resultCount}</span>{" "}
        results found
      </p>

      {/* Category */}
      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Category
        </p>
        <div className="flex flex-col gap-0.5">
          {marketplaceCategories.map((cat) => (
            <button
              key={cat.id}
              id={`sidebar-cat-${cat.id}`}
              onClick={() => onFilter({ category: cat.id })}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors",
                filters.category === cat.id
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              aria-pressed={filters.category === cat.id}
            >
              <span>{cat.label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  filters.category === cat.id
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Price Range
        </p>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
              $
            </span>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              max={filters.maxPrice}
              value={filters.minPrice}
              onChange={(e) => onFilter({ minPrice: Number(e.target.value) })}
              className="h-8 w-full rounded-lg border border-border bg-background pl-6 pr-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              aria-label="Minimum price"
            />
          </div>
          <span className="text-xs text-muted-foreground">—</span>
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
              $
            </span>
            <input
              id="filter-max-price"
              type="number"
              min={filters.minPrice}
              max={500}
              value={filters.maxPrice}
              onChange={(e) => onFilter({ maxPrice: Number(e.target.value) })}
              className="h-8 w-full rounded-lg border border-border bg-background pl-6 pr-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              aria-label="Maximum price"
            />
          </div>
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
          <button onClick={() => onFilter({ minPrice: 0 })} className="hover:text-foreground">Free</button>
          <button onClick={() => onFilter({ minPrice: 0, maxPrice: 50 })} className="hover:text-foreground">Under $50</button>
          <button onClick={() => onFilter({ minPrice: 50, maxPrice: 100 })} className="hover:text-foreground">$50–$100</button>
          <button onClick={() => onFilter({ minPrice: 0, maxPrice: 500 })} className="hover:text-foreground">Any</button>
        </div>
      </div>

      {/* Min Rating */}
      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Minimum Rating
        </p>
        <div className="flex flex-col gap-1">
          {[4.5, 4.0, 3.5, 0].map((rating) => (
            <button
              key={rating}
              id={`filter-rating-${rating}`}
              onClick={() => onFilter({ minRating: rating })}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors",
                filters.minRating === rating
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              aria-pressed={filters.minRating === rating}
            >
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={cn(
                      "h-3 w-3",
                      s <= Math.round(rating)
                        ? "fill-warning text-warning"
                        : "text-muted"
                    )}
                  />
                ))}
              </div>
              <span>
                {rating === 0 ? "Any" : `${rating}+`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Labels
        </p>
        <div className="flex flex-wrap gap-1.5">
          {badgeOptions.map((badge) => (
            <button
              key={badge}
              id={`filter-badge-${badge.toLowerCase()}`}
              onClick={() => toggleBadge(badge)}
              aria-pressed={filters.badges.includes(badge)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                filters.badges.includes(badge)
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {badge}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tags
        </p>
        <div className="flex flex-wrap gap-1.5">
          {marketplaceTags.map((tag) => (
            <button
              key={tag}
              id={`filter-tag-${tag}`}
              onClick={() => toggleTag(tag)}
              aria-pressed={filters.tags.includes(tag)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                filters.tags.includes(tag)
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Apply button */}
      {activeFilterCount > 0 && (
        <Button
          id="filter-apply-btn"
          size="sm"
          className="w-full rounded-xl"
          onClick={onReset}
          variant="outline"
        >
          Clear All Filters
        </Button>
      )}
    </aside>
  );
}
