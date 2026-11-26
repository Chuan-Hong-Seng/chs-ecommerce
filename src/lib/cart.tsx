"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

type CartContextValue = {
  /** Quantity per item id. */
  items: Record<string, number>;
  count: number;
  /** Bumps for a moment after each add, so the header cart can pulse. */
  bump: number;
  toast: string | null;
  add: (id: string, label: string) => void;
  remove: (id: string) => void;
  qty: (id: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Client-side cart for the storefront UI. It only lives in memory for now;
 * swap in a real cart API when checkout is connected.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const add = useCallback((id: string, label: string) => {
    setItems((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    setBump((b) => b + 1);
    setToast(`${label} added to cart`);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((c) => {
      const next = { ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: Object.values(items).reduce((a, b) => a + b, 0),
      bump,
      toast,
      add,
      remove,
      qty: (id) => items[id] ?? 0,
    }),
    [items, bump, toast, add, remove],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
