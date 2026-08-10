import { Playfair_Display, Inter } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import StoreNavbar from "@/components/store/StoreNavbar";
import StoreFooter from "@/components/store/StoreFooter";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-store-sans",
  weight: ["400", "500", "600", "700"],
});

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${playfair.variable} ${inter.variable} font-store-sans min-h-screen flex flex-col`}
      style={{ backgroundColor: "var(--store-surface)", color: "var(--store-on-surface)" }}
    >
      <CartProvider>
        <StoreNavbar />
        <main className="flex-1">{children}</main>
        <StoreFooter />
      </CartProvider>
    </div>
  );
}
