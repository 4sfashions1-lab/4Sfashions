"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";

export default function AddToCartButton({
  saree,
  quantity = 1,
  className = "",
}: {
  saree: { id: string; name: string; price: number; imageUrl: string | null; stock: number };
  quantity?: number;
  className?: string;
}) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const disabled = saree.stock <= 0;

  return (
    <button
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        addItem(
          { sareeId: saree.id, name: saree.name, price: saree.price, imageUrl: saree.imageUrl, stock: saree.stock },
          quantity
        );
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1500);
      }}
      className={`text-xs font-semibold uppercase tracking-wide py-2.5 px-4 text-white transition-opacity disabled:opacity-40 ${className}`}
      style={{ backgroundColor: "var(--store-primary)" }}
    >
      {disabled ? "Out of Stock" : justAdded ? "Added ✓" : "Add to Bag"}
    </button>
  );
}
