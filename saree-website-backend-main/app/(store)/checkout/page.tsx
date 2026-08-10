"use client";

import { useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { lines, totalPrice, clear } = useCart();
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [loading, setLoading] = useState<"razorpay" | "cod" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const items = lines.map((l) => ({ sareeId: l.sareeId, quantity: l.quantity }));

  const handleRazorpayPayment = async () => {
    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }
    setError(null);
    setLoading("razorpay");

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const orderData = await res.json();

      if (!res.ok || !orderData.id) {
        setError(orderData.error || "Failed to start payment. Please try again.");
        setLoading(null);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "4S Fashion",
        description: "Payment for Saree Order",
        order_id: orderData.id,
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              customerName,
              items,
            }),
          });
          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            clear();
            router.push("/order-confirmed");
          } else {
            setError(verifyData.message || "Payment verification failed.");
          }
          setLoading(null);
        },
        modal: {
          ondismiss: () => setLoading(null),
        },
        prefill: { name: customerName },
        theme: { color: "#490003" },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error("Payment error:", err);
      setError("Something went wrong starting payment.");
      setLoading(null);
    }
  };

  const handleCashOnDelivery = async () => {
    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }
    setError(null);
    setLoading("cod");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, items }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to place order.");
        setLoading(null);
        return;
      }

      clear();
      router.push("/order-confirmed");
    } catch (err) {
      console.error("COD order error:", err);
      setError("Something went wrong placing your order.");
      setLoading(null);
    }
  };

  if (lines.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Your bag is empty</h1>
        <p style={{ color: "var(--store-on-surface-variant)" }}>Add something to your bag before checking out.</p>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-10">
        <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>

        <div className="mb-8 space-y-3">
          {lines.map((l) => (
            <div key={l.sareeId} className="flex justify-between text-sm">
              <span>
                {l.name} × {l.quantity}
              </span>
              <span>₹{(l.price * l.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
          <div
            className="flex justify-between pt-3 border-t font-semibold"
            style={{ borderColor: "var(--store-outline-variant)" }}
          >
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="customerName" className="text-xs font-medium block mb-1.5">
            Full Name
          </label>
          <input
            id="customerName"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="w-full border px-4 py-2.5 text-sm outline-none"
            style={{ borderColor: "var(--store-outline-variant)" }}
          />
        </div>

        {error && (
          <p className="text-sm mb-4" style={{ color: "var(--store-error)" }}>
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={handleRazorpayPayment}
            disabled={loading !== null}
            className="py-3.5 text-xs font-semibold uppercase tracking-wide text-white disabled:opacity-50"
            style={{ backgroundColor: "var(--store-primary)" }}
          >
            {loading === "razorpay" ? "Processing…" : `Pay ₹${totalPrice.toLocaleString("en-IN")} Now`}
          </button>
          <button
            onClick={handleCashOnDelivery}
            disabled={loading !== null}
            className="py-3.5 text-xs font-semibold uppercase tracking-wide border disabled:opacity-50"
            style={{ borderColor: "var(--store-on-surface)" }}
          >
            {loading === "cod" ? "Placing Order…" : "Cash on Delivery"}
          </button>
        </div>
      </div>
    </>
  );
}
