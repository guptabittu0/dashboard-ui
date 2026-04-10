import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Slot for action buttons (right side) */
  action?: React.ReactNode;
  className?: string;
}

/**
 * Consistent section header with title, optional subtitle, and action button slot.
 * Used at the top of pages and within card sections.
 */
export function SectionHeader({ title, subtitle, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between", className)}>
      <div className="space-y-0.5">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {action && <div className="flex items-center gap-2 pt-2 sm:pt-0">{action}</div>}
    </div>
  );
}
