import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        // Order statuses
        pending: "bg-warning/10 text-warning dark:bg-warning/15",
        processing: "bg-info/10 text-info dark:bg-info/15",
        shipped: "bg-primary/10 text-primary dark:bg-primary/15",
        delivered: "bg-success/10 text-success dark:bg-success/15",
        cancelled: "bg-destructive/10 text-destructive dark:bg-destructive/15",
        refunded: "bg-muted text-muted-foreground",

        // User statuses
        active: "bg-success/10 text-success dark:bg-success/15",
        inactive: "bg-muted text-muted-foreground",
        suspended: "bg-destructive/10 text-destructive dark:bg-destructive/15",

        // Product statuses
        in_stock: "bg-success/10 text-success dark:bg-success/15",
        low_stock: "bg-warning/10 text-warning dark:bg-warning/15",
        out_of_stock: "bg-destructive/10 text-destructive dark:bg-destructive/15",
        discontinued: "bg-muted text-muted-foreground",

        // Invoice statuses
        draft: "bg-muted text-muted-foreground",
        sent: "bg-info/10 text-info dark:bg-info/15",
        paid: "bg-success/10 text-success dark:bg-success/15",
        overdue: "bg-destructive/10 text-destructive dark:bg-destructive/15",

        // Payment statuses
        failed: "bg-destructive/10 text-destructive dark:bg-destructive/15",

        // Generic
        success: "bg-success/10 text-success dark:bg-success/15",
        warning: "bg-warning/10 text-warning dark:bg-warning/15",
        error: "bg-destructive/10 text-destructive dark:bg-destructive/15",
        info: "bg-info/10 text-info dark:bg-info/15",
        neutral: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

// Status display labels
const statusLabels: Record<string, string> = {
  pending: "Pending",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
  active: "Active",
  inactive: "Inactive",
  suspended: "Suspended",
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
  discontinued: "Discontinued",
  draft: "Draft",
  sent: "Sent",
  paid: "Paid",
  overdue: "Overdue",
  failed: "Failed",
  success: "Success",
  warning: "Warning",
  error: "Error",
  info: "Info",
  neutral: "Neutral",
};

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  /** Override the display label */
  label?: string;
  /** Show a dot indicator before the label */
  showDot?: boolean;
  className?: string;
}

export function StatusBadge({
  variant = "neutral",
  label,
  showDot = true,
  className,
}: StatusBadgeProps) {
  const displayLabel = label || statusLabels[variant as string] || (variant as string);

  return (
    <span className={cn(statusBadgeVariants({ variant }), className)}>
      {showDot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      )}
      {displayLabel}
    </span>
  );
}

export { statusBadgeVariants };
