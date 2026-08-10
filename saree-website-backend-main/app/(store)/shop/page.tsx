import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/store/ProductCard";
import Link from "next/link";

export const revalidate = 0;

const CATEGORIES = [
  "Kanchipuram",
  "Banarasi",
  "Soft Silk",
  "Festive Cottons",
  "Cotton",
  "Other",
];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  let sarees: Awaited<ReturnType<typeof prisma.saree.findMany>> = [];

  try {
    sarees = await prisma.saree.findMany({
      where: {
        ...(category
          ? {
              category: {
                equals: category,
                mode: "insensitive",
              },
            }
          : {}),
        ...(q
          ? {
              OR: [
                {
                  name: {
                    contains: q,
                    mode: "insensitive",
                  },
                },
                {
                  description: {
                    contains: q,
                    mode: "insensitive",
                  },
                },
              ],
            }
          : {}),
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Failed to load shop products:", error);
  }

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">
        {category
          ? category
          : q
            ? `Results for "${q}"`
            : "All Sarees"}
      </h1>

      <p
        className="text-sm mb-8"
        style={{
          color: "var(--store-on-surface-variant)",
        }}
      >
        {sarees.length} saree{sarees.length === 1 ? "" : "s"}
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        <Link
          href="/shop"
          className="text-xs font-semibold uppercase tracking-wide px-3 py-1.5 border"
          style={{
            borderColor: "var(--store-outline-variant)",
            backgroundColor: !category
              ? "var(--store-primary)"
              : "transparent",
            color: !category ? "#fff" : "inherit",
          }}
        >
          All
        </Link>

        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/shop?category=${encodeURIComponent(c)}`}
            className="text-xs font-semibold uppercase tracking-wide px-3 py-1.5 border"
            style={{
              borderColor: "var(--store-outline-variant)",
              backgroundColor:
                category === c
                  ? "var(--store-primary)"
                  : "transparent",
              color: category === c ? "#fff" : "inherit",
            }}
          >
            {c}
          </Link>
        ))}
      </div>

      {sarees.length === 0 ? (
        <p
          style={{
            color: "var(--store-on-surface-variant)",
          }}
        >
          No sarees match this filter yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {sarees.map((s: (typeof sarees)[number]) => (
            <ProductCard key={s.id} saree={s} />
          ))}
        </div>
      )}
    </div>
  );
}
