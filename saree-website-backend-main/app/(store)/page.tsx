import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/store/ProductCard";

export const revalidate = 0;

const COLLECTIONS = [
  { title: "Kanjeevaram Pure Silk", category: "Kanchipuram" },
  { title: "Banarasi & Organza", category: "Banarasi" },
  { title: "Lightweight Soft Silk", category: "Soft Silk" },
  { title: "Festive Cottons & Linen", category: "Festive Cottons" },
];

export default async function HomePage() {
  let bestsellers: Awaited<ReturnType<typeof prisma.saree.findMany>> = [];

  try {
    bestsellers = await prisma.saree.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    });
  } catch (error) {
    console.error("Failed to load bestsellers:", error);
  }

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase border px-3 py-1.5 mb-6"
            style={{ borderColor: "var(--store-outline-variant)" }}
          >
            100% Silk Mark Certified
          </span>

          <h1 className="font-display text-5xl sm:text-6xl font-bold leading-[1.05] mb-6">
            Wrap Yourself in Timeless Tradition
          </h1>

          <p
            className="max-w-md text-sm leading-relaxed mb-8"
            style={{ color: "var(--store-on-surface-variant)" }}
          >
            Discover 100% Handwoven Silk &amp; Designer Sarees curated for
            every celebration. Experience luxury minimalism with authentic
            Indian heritage.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link
              href="/shop"
              className="px-7 py-3 text-xs font-semibold uppercase tracking-wide text-white"
              style={{ backgroundColor: "var(--store-primary)" }}
            >
              Shop New Collection
            </Link>

            <Link
              href="/shop?category=Bridal"
              className="px-7 py-3 text-xs font-semibold uppercase tracking-wide border"
              style={{ borderColor: "var(--store-on-surface)" }}
            >
              Bridal Edit
            </Link>
          </div>

          <div
            className="flex flex-wrap gap-x-8 gap-y-2 pt-6 border-t text-xs"
            style={{
              borderColor: "var(--store-outline-variant)",
              color: "var(--store-on-surface-variant)",
            }}
          >
            <span>Free Shipping</span>
            <span>COD Available</span>
            <span>7-Day Returns</span>
          </div>
        </div>

        <div
          className="relative aspect-[4/5]"
          style={{
            background:
              "linear-gradient(150deg, var(--store-primary-container), var(--store-primary))",
          }}
        >
          {bestsellers[0]?.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={bestsellers[0].imageUrl}
              alt={bestsellers[0].name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : null}
        </div>
      </section>

      {/* Curated collections */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-2">
          Curated Collections
        </h2>

        <p
          className="text-center text-sm mb-10"
          style={{ color: "var(--store-on-surface-variant)" }}
        >
          Explore our finest weaves, categorized for your discerning taste.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.category}
              href={`/shop?category=${encodeURIComponent(c.category)}`}
              className="group relative aspect-[3/4] block overflow-hidden"
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, var(--store-primary-container), #1c1b1b)",
                }}
              />

              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="font-display text-white text-xl font-semibold leading-tight mb-1">
                  {c.title}
                </p>

                <span className="text-white text-xs font-semibold uppercase tracking-widest">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers — live from the database */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Bestsellers
          </h2>

          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-widest hover:opacity-70"
          >
            View All →
          </Link>
        </div>

        {bestsellers.length === 0 ? (
          <p
            style={{ color: "var(--store-on-surface-variant)" }}
            className="text-sm"
          >
            No sarees added yet — add your first one from the admin dashboard.
          </p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((s: (typeof bestsellers)[number]) => (
              <ProductCard key={s.id} saree={s} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
