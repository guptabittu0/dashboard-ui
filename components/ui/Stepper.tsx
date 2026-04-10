import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StepperStep {
  /** Step title */
  title: string;
  /** Optional description */
  description?: string;
}

interface StepperProps {
  /** Array of step definitions */
  steps: StepperStep[];
  /** Current active step (0-indexed) */
  currentStep: number;
  /** Orientation */
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Stepper({
  steps,
  currentStep,
  orientation = "horizontal",
  className,
}: StepperProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <div
      className={cn(
        "flex",
        isHorizontal ? "items-start" : "flex-col",
        className
      )}
      role="list"
      aria-label="Progress"
    >
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isUpcoming = index > currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div
            key={index}
            className={cn(
              "flex",
              isHorizontal
                ? cn("flex-1 items-center", !isLast && "pr-2")
                : cn("items-start", !isLast && "pb-6")
            )}
            role="listitem"
          >
            {/* Step indicator + connector */}
            <div
              className={cn(
                "flex items-center",
                isHorizontal ? "flex-1" : "flex-col"
              )}
            >
              {/* Circle */}
              <div
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all",
                  isCompleted &&
                    "border-primary bg-primary text-primary-foreground",
                  isActive &&
                    "border-primary bg-primary/10 text-primary",
                  isUpcoming &&
                    "border-muted-foreground/25 text-muted-foreground/50",
                  "h-9 w-9"
                )}
                aria-current={isActive ? "step" : undefined}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>

              {/* Connector line */}
              {!isLast && (
                <div
                  className={cn(
                    isHorizontal
                      ? "mx-2 h-0.5 flex-1"
                      : "ml-[17px] mt-1 w-0.5 flex-1 min-h-4",
                    isCompleted
                      ? "bg-primary"
                      : "bg-border"
                  )}
                />
              )}
            </div>

            {/* Labels (for horizontal, rendered below; for vertical, beside) */}
            {isHorizontal ? (
              <div className="sr-only">
                <span>{step.title}</span>
                {step.description && <span>{step.description}</span>}
              </div>
            ) : (
              <div className="ml-4 flex-1 pt-1">
                <p
                  className={cn(
                    "text-sm font-medium",
                    isActive && "text-primary",
                    isUpcoming && "text-muted-foreground"
                  )}
                >
                  {step.title}
                </p>
                {step.description && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {step.description}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Horizontal labels row */}
      {isHorizontal && (
        <div className="sr-only" aria-hidden>
          {/* Labels are in sr-only above each step */}
        </div>
      )}
    </div>
  );
}

// Horizontal stepper with visible labels below
export function StepperWithLabels({
  steps,
  currentStep,
  className,
}: Omit<StepperProps, "orientation">) {
  return (
    <div className={cn("w-full", className)}>
      {/* Steps row */}
      <div className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const isUpcoming = index > currentStep;
          const isLast = index === steps.length - 1;

          return (
            <div key={index} className={cn("flex items-center", !isLast && "flex-1")}>
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all",
                  isCompleted && "border-primary bg-primary text-primary-foreground",
                  isActive && "border-primary bg-primary/10 text-primary",
                  isUpcoming && "border-muted-foreground/25 text-muted-foreground/50"
                )}
                aria-current={isActive ? "step" : undefined}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "mx-2 h-0.5 flex-1",
                    isCompleted ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Labels row */}
      <div className="mt-2 flex">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isUpcoming = index > currentStep;
          const isLast = index === steps.length - 1;

          return (
            <div
              key={index}
              className={cn("text-center", !isLast ? "flex-1" : "w-9")}
            >
              <p
                className={cn(
                  "text-xs font-medium leading-tight",
                  isActive && "text-primary",
                  isUpcoming && "text-muted-foreground"
                )}
              >
                {step.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
