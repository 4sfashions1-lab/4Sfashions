import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { priceCart, OrderError, type CartItemInput } from "@/lib/orders";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const items = body.items as CartItemInput[];

    // Price is always recomputed from the database here — never trust an
    // amount sent from the client, or a shopper could pay whatever they want.
    const { totalPrice } = await priceCart(items);

    const order = await razorpay.orders.create({
      amount: Math.round(totalPrice * 100), // rupees -> paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    return NextResponse.json({ ...order, computedTotal: totalPrice });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("POST /api/create-order failed:", error);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}
