"use client";

import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FeaturedBannerProps {
  title: string;
  subtitle: string;
  badgeLabel: string;
  ctaLabel: string;
  gradient?: string;
}

export function FeaturedBanner({
  title,
  subtitle,
  badgeLabel,
  ctaLabel,
  gradient = "from-primary via-chart-4 to-chart-5",
}: FeaturedBannerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${gradient} p-0.5`}
    >
      <div className="relative flex flex-col items-start gap-4 overflow-hidden rounded-[calc(1rem-1px)] bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Background glow orbs */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-10 right-1/3 h-32 w-32 rounded-full bg-chart-4/10 blur-2xl" aria-hidden="true" />

        <div className="relative flex flex-col gap-2">
          <Badge
            variant="secondary"
            className="w-fit gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary"
          >
            <Sparkles className="h-3 w-3" />
            {badgeLabel}
          </Badge>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            {title}
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">{subtitle}</p>
        </div>

        <Button
          id="featured-banner-cta"
          size="default"
          className="group relative shrink-0 gap-2 overflow-hidden rounded-xl px-6 py-5 text-sm font-semibold shadow-lg shadow-primary/25"
          aria-label={ctaLabel}
        >
          <span className="relative z-10">{ctaLabel}</span>
          <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
          {/* Shimmer */}
          <span
            className="absolute inset-0 -translate-x-full skew-x-12 bg-white/10 transition-transform duration-700 group-hover:translate-x-full"
            aria-hidden="true"
          />
        </Button>
      </div>
    </div>
  );
}
