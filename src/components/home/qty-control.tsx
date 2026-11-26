"use client";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";

/** "Add to cart" that turns into a − qty + stepper once the item is in the cart. */
export function AddToCartButton({ id, label, className = "" }: { id: string; label: string; className?: string }) {
  const { qty, add, remove } = useCart();
  const q = qty(id);

  if (q === 0) {
    return (
      <button
        type="button"
        onClick={() => add(id, label)}
        className={`press flex h-[50px] items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white hover:bg-ink ${className}`}
      >
        <ShoppingCart className="h-[18px] w-[18px]" aria-hidden />
        Add to cart
      </button>
    );
  }

  return (
    <div className={`flex h-[50px] items-center gap-1 rounded-full bg-brand px-[5px] ${className}`}>
      <button
        type="button"
        onClick={() => remove(id)}
        aria-label={`Remove one ${label}`}
        className="press flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
      >
        <Minus className="h-4 w-4" aria-hidden />
      </button>
      <span className="min-w-9 text-center text-base font-bold text-white" aria-live="polite">
        {q}
      </span>
      <button
        type="button"
        onClick={() => add(id, label)}
        aria-label={`Add one more ${label}`}
        className="press flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand"
      >
        <Plus className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
