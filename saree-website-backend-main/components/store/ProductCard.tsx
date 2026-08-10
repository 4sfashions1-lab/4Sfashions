import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "@/components/store/AddToCartButton";

export type ProductCardData = {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string | null;
};

export default function ProductCard({ saree }: { saree: ProductCardData }) {
  return (
    <div className="group">
      <Link href={`/product/${saree.id}`} className="block relative aspect-[3/4] overflow-hidden mb-3">
        {saree.imageUrl ? (
          <Image
            src={saree.imageUrl}
            alt={saree.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-widest"
            style={{
              background: "linear-gradient(150deg, var(--store-primary-container), var(--store-primary))",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            {saree.category}
          </div>
        )}
        {saree.stock <= 0 && (
          <span className="absolute top-2 left-2 bg-black/80 text-white text-[10px] uppercase tracking-wide px-2 py-1">
            Out of Stock
          </span>
        )}
        {saree.stock > 0 && saree.stock <= 5 && (
          <span
            className="absolute top-2 left-2 text-[10px] uppercase tracking-wide px-2 py-1 text-white"
            style={{ backgroundColor: "var(--store-error)" }}
          >
            Only {saree.stock} Left
          </span>
        )}
      </Link>
      <Link href={`/product/${saree.id}`}>
        <p className="text-sm font-medium leading-snug mb-1">{saree.name}</p>
      </Link>
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-base font-semibold">₹{saree.price.toLocaleString("en-IN")}</p>
        <AddToCartButton saree={saree} />
      </div>
    </div>
  );
}
