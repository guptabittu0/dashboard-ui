import { cn } from "@/lib/utils";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Full-width mode (no max-width constraint) */
  fullWidth?: boolean;
}

/**
 * Consistent page wrapper with standard padding and optional max-width.
 * Used by all dashboard pages for uniform layout.
 */
export function PageWrapper({ children, className, fullWidth }: PageWrapperProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 px-4 py-6 lg:px-6",
        !fullWidth && "mx-auto w-full max-w-[1600px]",
        className
      )}
    >
      {children}
    </div>
  );
}
