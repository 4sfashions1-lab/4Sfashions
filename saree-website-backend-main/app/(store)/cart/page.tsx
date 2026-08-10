"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { lines, removeItem, setQuantity, totalPrice, totalItems } = useCart();

  if (lines.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Your bag is empty</h1>
        <Link
          href="/shop"
          className="inline-block px-7 py-3 text-xs font-semibold uppercase tracking-wide text-white"
          style={{ backgroundColor: "var(--store-primary)" }}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
      <h1 className="font-display text-3xl font-bold mb-8">Your Bag ({totalItems})</h1>

      <div className="space-y-6 mb-10">
        {lines.map((l) => (
          <div
            key={l.sareeId}
            className="flex items-center gap-4 pb-6 border-b"
            style={{ borderColor: "var(--store-outline-variant)" }}
          >
            <div className="relative w-20 h-24 shrink-0" style={{ backgroundColor: "var(--store-surface-container)" }}>
              {l.imageUrl && <Image src={l.imageUrl} alt={l.name} fill className="object-cover" sizes="80px" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium mb-1">{l.name}</p>
              <p className="text-sm" style={{ color: "var(--store-on-surface-variant)" }}>
                ₹{l.price.toLocaleString("en-IN")}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <label className="text-xs" htmlFor={`qty-${l.sareeId}`}>
                  Qty
                </label>
                <input
                  id={`qty-${l.sareeId}`}
                  type="number"
                  min={1}
                  max={l.stock}
                  value={l.quantity}
                  onChange={(e) => setQuantity(l.sareeId, Number(e.target.value))}
                  className="w-16 border px-2 py-1 text-sm"
                  style={{ borderColor: "var(--store-outline-variant)" }}
                />
                <button
                  onClick={() => removeItem(l.sareeId)}
                  className="text-xs underline"
                  style={{ color: "var(--store-error)" }}
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="font-display font-semibold">₹{(l.price * l.quantity).toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-8">
        <p className="text-lg font-semibold">Total</p>
        <p className="font-display text-2xl font-bold">₹{totalPrice.toLocaleString("en-IN")}</p>
      </div>

      <Link
        href="/checkout"
        className="block text-center py-3.5 text-xs font-semibold uppercase tracking-wide text-white"
        style={{ backgroundColor: "var(--store-primary)" }}
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}
