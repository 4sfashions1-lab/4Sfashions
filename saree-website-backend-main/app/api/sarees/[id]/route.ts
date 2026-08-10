import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const saree = await prisma.saree.findUnique({ where: { id } });
    if (!saree) {
      return NextResponse.json({ error: "Saree not found." }, { status: 404 });
    }
    return NextResponse.json({
      saree: {
        ...saree,
        inStock: saree.stock > 0,
        lowStock: saree.stock > 0 && saree.stock <= 5,
      },
    });
  } catch (error) {
    console.error(`GET /api/sarees/${id} failed:`, error);
    return NextResponse.json({ error: "Failed to load saree." }, { status: 500 });
  }
}
