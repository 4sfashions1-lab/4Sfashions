import Link from "next/link";

export default function OrderConfirmedPage() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-bold mb-4">Thank You 🙏</h1>
      <p className="text-sm mb-10" style={{ color: "var(--store-on-surface-variant)" }}>
        Your order has been placed. Our team will reach out shortly with shipping details.
      </p>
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
