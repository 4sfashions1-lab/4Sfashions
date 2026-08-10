"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = {
  sareeId: string;
  name: string;
  price: number;
  imageUrl: string | null;
  stock: number;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  addItem: (item: Omit<CartLine, "quantity">, quantity?: number) => void;
  removeItem: (sareeId: string) => void;
  setQuantity: (sareeId: string, quantity: number) => void;
  clear: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "4s-fashion-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage once on mount (client only).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  // Persist on every change, after initial hydration.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const addItem: CartContextValue["addItem"] = (item, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.sareeId === item.sareeId);
      const cappedQty = Math.min(item.stock, (existing?.quantity ?? 0) + quantity);
      if (existing) {
        return prev.map((l) =>
          l.sareeId === item.sareeId ? { ...l, quantity: cappedQty } : l
        );
      }
      return [...prev, { ...item, quantity: Math.min(item.stock, quantity) }];
    });
  };

  const removeItem = (sareeId: string) =>
    setLines((prev) => prev.filter((l) => l.sareeId !== sareeId));

  const setQuantity = (sareeId: string, quantity: number) =>
    setLines((prev) =>
      prev
        .map((l) =>
          l.sareeId === sareeId
            ? { ...l, quantity: Math.max(1, Math.min(l.stock, quantity)) }
            : l
        )
        .filter((l) => l.quantity > 0)
    );

  const clear = () => setLines([]);

  const totalItems = useMemo(() => lines.reduce((n, l) => n + l.quantity, 0), [lines]);
  const totalPrice = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{ lines, addItem, removeItem, setQuantity, clear, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
