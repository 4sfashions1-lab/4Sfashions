import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const search = searchParams.get("q");
  const sort = searchParams.get("sort"); // "newest" | "price-asc" | "price-desc"
  const limit = Math.min(Number(searchParams.get("limit")) || 100, 100);

  const orderBy =
    sort === "price-asc"
      ? { price: "asc" as const }
      : sort === "price-desc"
      ? { price: "desc" as const }
      : { createdAt: "desc" as const };

  try {
    const sarees = await prisma.saree.findMany({
      where: {
        ...(category ? { category: { equals: category, mode: "insensitive" } } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { description: { contains: search, mode: "insensitive" } },
                { color: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy,
      take: limit,
    });

    return NextResponse.json({
      sarees: sarees.map((s) => ({
        ...s,
        inStock: s.stock > 0,
        lowStock: s.stock > 0 && s.stock <= 5,
      })),
    });
  } catch (error) {
    console.error("GET /api/sarees failed:", error);
    return NextResponse.json({ error: "Failed to load sarees." }, { status: 500 });
  }
}
