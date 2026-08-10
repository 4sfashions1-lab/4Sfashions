"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Customers", href: "/admin/customers" },
  { label: "Inventory", href: "/admin/inventory" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 text-sm text-gray-800 font-sans">
      <aside className="flex w-56 flex-shrink-0 flex-col bg-[#14181f] text-gray-300">
        <div className="flex items-center gap-2 px-5 py-5">
          <span className="text-base font-semibold tracking-wide text-white">4S Fashion Admin</span>
        </div>

        <nav className="mt-2 flex flex-1 flex-col gap-0.5 px-2">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-md px-3 py-2 text-[13px] transition-colors ${
                  active
                    ? "bg-white/10 text-white font-medium"
                    : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 text-[13px] text-gray-500 border-t border-white/5 space-y-0.5">
          <Link href="/" className="block rounded-md px-3 py-2 hover:bg-white/5 hover:text-gray-200">
            ← View Storefront
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left block rounded-md px-3 py-2 hover:bg-white/5 hover:text-gray-200"
          >
            Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
