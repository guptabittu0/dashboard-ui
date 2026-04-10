import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface TimelineItem {
  /** Unique identifier */
  id: string;
  /** Title text */
  title: string;
  /** Description text */
  description?: string;
  /** Timestamp display string */
  timestamp: string;
  /** Optional icon */
  icon?: LucideIcon;
  /** Dot color variant */
  variant?: "default" | "success" | "warning" | "destructive" | "info" | "primary";
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const dotVariantClasses: Record<string, string> = {
  default: "bg-muted-foreground/30",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  info: "bg-info",
  primary: "bg-primary",
};

const iconVariantClasses: Record<string, string> = {
  default: "bg-muted text-muted-foreground",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  destructive: "bg-destructive/10 text-destructive",
  info: "bg-info/10 text-info",
  primary: "bg-primary/10 text-primary",
};

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("relative space-y-0", className)}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const variant = item.variant || "default";
        const isLast = index === items.length - 1;

        return (
          <div key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
            {/* Vertical line */}
            {!isLast && (
              <div className="absolute left-[15px] top-8 bottom-0 w-px bg-border" />
            )}

            {/* Dot / Icon */}
            <div className="relative z-10 flex shrink-0">
              {Icon ? (
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full",
                    iconVariantClasses[variant]
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
              ) : (
                <div className="flex h-8 w-8 items-center justify-center">
                  <div
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      dotVariantClasses[variant]
                    )}
                  />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pt-0.5">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium">{item.title}</p>
                <span className="text-xs text-muted-foreground">{item.timestamp}</span>
              </div>
              {item.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export type { TimelineItem };
