"use client";

import React from "react";
import { Star, Download, ShoppingCart, Eye, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { MarketplaceItem, MarketplaceBadge } from "@/lib/marketplace-data";
import { cn } from "@/lib/utils";

const badgeStyles: Record<MarketplaceBadge, string> = {
  New: "bg-info/15 text-info border-info/25",
  Hot: "bg-destructive/15 text-destructive border-destructive/25",
  Sale: "bg-warning/15 text-warning border-warning/25",
  Featured: "bg-primary/15 text-primary border-primary/25",
  Popular: "bg-success/15 text-success border-success/25",
};

interface ProductCardProps {
  item: MarketplaceItem;
  inCart: boolean;
  onAddToCart: (item: MarketplaceItem) => void;
}

export function ProductCard({ item, inCart, onAddToCart }: ProductCardProps) {
  const isFree = item.price === 0;
  const discount = item.compareAtPrice
    ? Math.round(((item.compareAtPrice - item.price) / item.compareAtPrice) * 100)
    : null;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/30"
      )}
    >
      {/* Badge overlays */}
      {item.badges.length > 0 && (
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1">
          {item.badges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className={cn(
                "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                badgeStyles[badge]
              )}
            >
              {badge}
            </span>
          ))}
        </div>
      )}

      {/* Discount badge */}
      {discount && (
        <div className="absolute right-3 top-3 z-10 rounded-full bg-warning px-2 py-0.5 text-[10px] font-bold text-warning-foreground">
          -{discount}%
        </div>
      )}

      {/* Image */}
      <div className="relative h-36 w-full overflow-hidden bg-gradient-to-br from-muted to-muted/50">
        <img
          src={item.image}
          alt={item.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Quick actions overlay */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 pb-3 transition-transform duration-300 group-hover:translate-y-0">
          <Button
            id={`view-btn-${item.id}`}
            size="sm"
            variant="secondary"
            className="h-7 gap-1 rounded-full px-3 text-xs backdrop-blur-sm"
            aria-label={`View ${item.name}`}
          >
            <Eye className="h-3 w-3" />
            Preview
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Seller + category */}
        <div className="flex items-center gap-2">
          <img
            src={item.sellerAvatar}
            alt={item.seller}
            className="h-5 w-5 rounded-full"
          />
          <span className="truncate text-xs text-muted-foreground">
            {item.seller}
          </span>
          <Badge
            variant="secondary"
            className="ml-auto shrink-0 rounded-full px-2 py-0 text-[10px]"
          >
            {item.subcategory}
          </Badge>
        </div>

        {/* Name + Description */}
        <div>
          <h3 className="line-clamp-1 text-sm font-semibold leading-snug text-foreground">
            {item.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Rating + Downloads */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            <span className="font-medium text-foreground">{item.rating}</span>
            <span>({item.reviewCount.toLocaleString()})</span>
          </span>
          {item.downloads !== undefined && (
            <span className="flex items-center gap-1">
              <Download className="h-3 w-3" />
              {item.downloads >= 1000
                ? `${(item.downloads / 1000).toFixed(1)}k`
                : item.downloads}
            </span>
          )}
        </div>

        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-foreground">
              {isFree ? "Free" : `$${item.price}`}
            </span>
            {item.compareAtPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${item.compareAtPrice}
              </span>
            )}
          </div>

          <Button
            id={`cart-btn-${item.id}`}
            size="sm"
            variant={inCart ? "secondary" : "default"}
            onClick={() => onAddToCart(item)}
            className={cn(
              "h-8 gap-1.5 rounded-full px-3 text-xs font-medium transition-all",
              inCart && "bg-success/15 text-success hover:bg-success/20"
            )}
            aria-label={inCart ? `${item.name} added to cart` : `Add ${item.name} to cart`}
          >
            {inCart ? (
              <>
                <Zap className="h-3 w-3" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="h-3 w-3" />
                {isFree ? "Get Free" : "Add"}
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
