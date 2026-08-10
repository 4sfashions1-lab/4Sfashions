import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createOrdersFromCart, OrderError, type CartItemInput } from "@/lib/orders";

export async function POST(request: NextRequest) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customerName,
      items,
    }: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
      customerName: string;
      items: CartItemInput[];
    } = await request.json();

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // Signature verified — payment is genuine. Now persist the order and
    // decrement stock. If this fails, the payment still succeeded, so we
    // surface a distinct error the client should show as "contact support"
    // rather than "payment failed".
    try {
      const orders = await createOrdersFromCart(customerName?.trim() || "Guest", items);
      return NextResponse.json({ success: true, message: "Payment verified successfully", orders });
    } catch (orderError) {
      console.error("Payment verified but order creation failed:", orderError);
      const message =
        orderError instanceof OrderError
          ? orderError.message
          : "Payment succeeded but we could not record your order automatically.";
      return NextResponse.json(
        { success: true, orderRecorded: false, message },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("POST /api/verify-payment failed:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
