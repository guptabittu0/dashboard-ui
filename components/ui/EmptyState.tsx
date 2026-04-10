import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FileSearch, Inbox, SearchX, ServerCrash, type LucideIcon } from "lucide-react";

type EmptyStateVariant = "no-data" | "no-results" | "error" | "empty-inbox";

interface EmptyStateProps {
  /** The variant determines the default icon and message */
  variant?: EmptyStateVariant;
  /** Override the icon */
  icon?: LucideIcon;
  /** Title text */
  title?: string;
  /** Description text */
  description?: string;
  /** CTA button label */
  actionLabel?: string;
  /** CTA button click handler */
  onAction?: () => void;
  /** Secondary action label */
  secondaryActionLabel?: string;
  /** Secondary action click handler */
  onSecondaryAction?: () => void;
  className?: string;
}

const variantDefaults: Record<
  EmptyStateVariant,
  { icon: LucideIcon; title: string; description: string }
> = {
  "no-data": {
    icon: FileSearch,
    title: "No data yet",
    description: "Get started by creating your first item.",
  },
  "no-results": {
    icon: SearchX,
    title: "No results found",
    description: "Try adjusting your search or filters to find what you're looking for.",
  },
  error: {
    icon: ServerCrash,
    title: "Something went wrong",
    description: "An error occurred while loading data. Please try again.",
  },
  "empty-inbox": {
    icon: Inbox,
    title: "All caught up!",
    description: "You have no new items to review.",
  },
};

export function EmptyState({
  variant = "no-data",
  icon: IconOverride,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className,
}: EmptyStateProps) {
  const defaults = variantDefaults[variant];
  const Icon = IconOverride || defaults.icon;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-12 text-center",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/50">
        <Icon className="h-8 w-8 text-muted-foreground/60" />
      </div>
      <div className="max-w-sm space-y-1.5">
        <h3 className="text-base font-semibold">{title || defaults.title}</h3>
        <p className="text-sm text-muted-foreground">
          {description || defaults.description}
        </p>
      </div>
      {(actionLabel || secondaryActionLabel) && (
        <div className="flex items-center gap-2 pt-2">
          {actionLabel && (
            <Button size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && (
            <Button variant="outline" size="sm" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
