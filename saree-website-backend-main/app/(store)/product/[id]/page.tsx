import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/components/store/AddToCartButton";

export const revalidate = 0;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const saree = await prisma.saree.findUnique({ where: { id } });

  if (!saree) notFound();

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid lg:grid-cols-2 gap-12">
      <div className="relative aspect-[3/4]">
        {saree.imageUrl ? (
          <Image src={saree.imageUrl} alt={saree.name} fill className="object-cover" sizes="50vw" priority />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center text-sm uppercase tracking-widest"
            style={{
              background: "linear-gradient(150deg, var(--store-primary-container), var(--store-primary))",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            {saree.category}
          </div>
        )}
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--store-on-surface-variant)" }}>
          {saree.category}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">{saree.name}</h1>
        <p className="font-display text-2xl font-semibold mb-6">₹{saree.price.toLocaleString("en-IN")}</p>

        <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--store-on-surface-variant)" }}>
          {saree.description}
        </p>

        <div className="flex items-center gap-4 mb-8 text-sm">
          <span className="font-semibold">Color:</span>
          <span>{saree.color}</span>
        </div>

        <div className="mb-8">
          {saree.stock <= 0 ? (
            <span
              className="text-xs uppercase tracking-wide px-3 py-1.5 text-white"
              style={{ backgroundColor: "#1c1b1b" }}
            >
              Out of Stock
            </span>
          ) : saree.stock <= 5 ? (
            <span
              className="text-xs uppercase tracking-wide px-3 py-1.5 text-white"
              style={{ backgroundColor: "var(--store-error)" }}
            >
              Only {saree.stock} left in stock
            </span>
          ) : (
            <span
              className="text-xs uppercase tracking-wide px-3 py-1.5 border"
              style={{ borderColor: "var(--store-outline-variant)" }}
            >
              In Stock
            </span>
          )}
        </div>

        <AddToCartButton saree={saree} className="w-full sm:w-auto py-3.5 px-10 text-sm" />
      </div>
    </div>
  );
}
