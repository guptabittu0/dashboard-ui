"use client";

import React from "react";
import { X, ShoppingCart, Trash2, Minus, Plus, ArrowRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { MarketplaceItem } from "@/lib/marketplace-data";
import { cn } from "@/lib/utils";

interface CartItem extends MarketplaceItem {
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onQty: (id: string, qty: number) => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onRemove,
  onQty,
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-card shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-primary" />
            <span className="text-base font-semibold">Your Cart</span>
            {totalItems > 0 && (
              <Badge className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]">
                {totalItems}
              </Badge>
            )}
          </div>
          <button
            id="cart-close-btn"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Cart is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse the marketplace and add items to get started.
              </p>
            </div>
            <Button
              id="cart-browse-btn"
              variant="outline"
              size="sm"
              className="rounded-xl"
              onClick={onClose}
            >
              Browse Marketplace
            </Button>
          </div>
        ) : (
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-1 p-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-xl border border-border bg-background/50 p-3"
                >
                  {/* Image */}
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col gap-1 min-w-0">
                    <p className="line-clamp-1 text-xs font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{item.seller}</p>

                    <div className="mt-auto flex items-center justify-between">
                      {/* Qty */}
                      <div className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 p-0.5">
                        <button
                          onClick={() => onQty(item.id, item.qty - 1)}
                          disabled={item.qty <= 1}
                          className="flex h-5 w-5 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground disabled:opacity-40"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-[11px] font-semibold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onQty(item.id, item.qty + 1)}
                          className="flex h-5 w-5 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-foreground">
                        {item.price === 0 ? "Free" : `$${(item.price * item.qty).toFixed(2)}`}
                      </span>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => onRemove(item.id)}
                    className="self-start rounded-md p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="text-base font-bold text-foreground">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <Button
              id="cart-checkout-btn"
              size="default"
              className="group w-full gap-2 rounded-xl py-5 text-sm font-semibold shadow-lg shadow-primary/20"
            >
              Checkout
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <p className="mt-2.5 text-center text-xs text-muted-foreground">
              Secure checkout with 30-day money-back guarantee
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
