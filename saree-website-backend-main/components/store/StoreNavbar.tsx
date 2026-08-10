"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

const NAV_LINKS = [
  { label: "Kanjeevaram", category: "Kanchipuram" },
  { label: "Banarasi", category: "Banarasi" },
  { label: "Soft Silk", category: "Soft Silk" },
  { label: "Festive Cottons", category: "Festive Cottons" },
];

export default function StoreNavbar() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <div
        className="text-center py-2 px-4 text-xs tracking-wide"
        style={{ backgroundColor: "var(--store-primary)", color: "#ffffff" }}
      >
        ✨ Free Express Shipping across India | Use Code &apos;4SFIRST&apos; for 10% Off
      </div>

      <header
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--store-surface-container-lowest)",
          borderColor: "var(--store-outline-variant)",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="font-display text-xl sm:text-2xl font-bold tracking-wide shrink-0">
            4S FASHION
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.category}
                href={`/shop?category=${encodeURIComponent(l.category)}`}
                className="text-xs font-semibold tracking-widest uppercase hover:opacity-70 transition-opacity"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen((s) => !s)}
              className="hover:opacity-70 transition-opacity"
            >
              <SearchIcon />
            </button>
            <Link href="/cart" aria-label="Cart" className="relative hover:opacity-70 transition-opacity">
              <BagIcon />
              {totalItems > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: "var(--store-primary)" }}
                >
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden hover:opacity-70 transition-opacity"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {searchOpen && (
          <form
            action="/shop"
            className="max-w-7xl mx-auto px-5 sm:px-8 pb-4 flex items-center gap-3"
          >
            <input
              autoFocus
              name="q"
              type="text"
              placeholder="Search sarees…"
              className="flex-1 border px-4 py-2 text-sm outline-none"
              style={{ borderColor: "var(--store-outline-variant)" }}
            />
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
              style={{ backgroundColor: "var(--store-primary)" }}
            >
              Search
            </button>
          </form>
        )}
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div
            className="absolute right-0 top-0 h-full w-4/5 max-w-xs p-6 flex flex-col gap-5"
            style={{ backgroundColor: "var(--store-surface)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-lg font-bold">4S FASHION</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <CloseIcon />
              </button>
            </div>
            {NAV_LINKS.map((l) => (
              <Link
                key={l.category}
                href={`/shop?category=${encodeURIComponent(l.category)}`}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold tracking-wide uppercase"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
