import { NextRequest, NextResponse } from "next/server";
import { createOrdersFromCart, OrderError, type CartItemInput } from "@/lib/orders";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customerName = (body.customerName as string)?.trim();
    const items = body.items as CartItemInput[];

    if (!customerName) {
      return NextResponse.json({ error: "Customer name is required." }, { status: 400 });
    }

    const orders = await createOrdersFromCart(customerName, items);
    return NextResponse.json({ orders }, { status: 201 });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("POST /api/orders failed:", error);
    return NextResponse.json({ error: "Failed to create order." }, { status: 500 });
  }
}
