"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Trash2, type LucideIcon } from "lucide-react";

interface ConfirmDialogProps {
  /** Whether the dialog is open */
  open: boolean;
  /** Callback when dialog state changes */
  onOpenChange: (open: boolean) => void;
  /** Dialog title */
  title?: string;
  /** Dialog description */
  description?: string;
  /** Confirm button label */
  confirmLabel?: string;
  /** Cancel button label */
  cancelLabel?: string;
  /** Callback on confirm */
  onConfirm: () => void | Promise<void>;
  /** Visual variant */
  variant?: "destructive" | "warning" | "default";
  /** Override icon */
  icon?: LucideIcon;
  /** Whether the confirm action is in progress */
  isLoading?: boolean;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  variant = "destructive",
  icon: IconOverride,
  isLoading = false,
}: ConfirmDialogProps) {
  const [loading, setLoading] = React.useState(false);
  const isProcessing = isLoading || loading;

  const defaults = {
    destructive: {
      icon: Trash2,
      title: "Delete item?",
      description: "This action cannot be undone. This will permanently delete this item and all associated data.",
      confirmLabel: "Delete",
    },
    warning: {
      icon: AlertTriangle,
      title: "Are you sure?",
      description: "This action may have unintended consequences. Please proceed with caution.",
      confirmLabel: "Continue",
    },
    default: {
      icon: AlertTriangle,
      title: "Confirm action",
      description: "Are you sure you want to proceed?",
      confirmLabel: "Confirm",
    },
  };

  const config = defaults[variant];
  const Icon = IconOverride || config.icon;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <div className="flex items-start gap-4">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                variant === "destructive"
                  ? "bg-destructive/10 text-destructive"
                  : variant === "warning"
                    ? "bg-warning/10 text-warning"
                    : "bg-primary/10 text-primary"
              }`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <DialogTitle>{title || config.title}</DialogTitle>
              <DialogDescription>
                {description || config.description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isProcessing}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "destructive" ? "destructive" : "default"}
            onClick={handleConfirm}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : confirmLabel || config.confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
