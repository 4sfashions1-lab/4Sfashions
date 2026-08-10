"use client";

export default function StoreFooter() {
  return (
    <footer
      className="border-t mt-16"
      style={{ borderColor: "var(--store-outline-variant)", backgroundColor: "var(--store-surface-container-lowest)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold italic mb-3">4S FASHION</p>
          <p className="text-xs font-semibold tracking-widest uppercase mb-3">Join the 4S Fashion Club</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 border px-3 py-2 text-sm outline-none"
              style={{ borderColor: "var(--store-outline-variant)" }}
            />
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shrink-0"
              style={{ backgroundColor: "var(--store-primary)" }}
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="md:col-span-2 flex flex-wrap gap-x-10 gap-y-4 md:justify-center text-sm">
          <a href="#" className="hover:opacity-70 transition-opacity">Newsletter</a>
          <a href="#" className="hover:opacity-70 transition-opacity">Care Guides</a>
          <a href="#" className="hover:opacity-70 transition-opacity">Shipping Policy</a>
          <a href="#" className="hover:opacity-70 transition-opacity">Returns</a>
          <a href="#" className="hover:opacity-70 transition-opacity">Terms of Service</a>
        </div>
      </div>
      <div
        className="text-xs text-center py-4 border-t"
        style={{ borderColor: "var(--store-outline-variant)", color: "var(--store-on-surface-variant)" }}
      >
        © {new Date().getFullYear()} 4S Fashion. All rights reserved.
      </div>
    </footer>
  );
}
