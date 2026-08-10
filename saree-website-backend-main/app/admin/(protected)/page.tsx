import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  let totalSarees = 0;
  let totalOrders = 0;
  let lowStockCount = 0;
  let revenue = 0;

  try {
    const [sareeCount, orderCount, lowStock, revenueAgg] = await Promise.all([
      prisma.saree.count(),
      prisma.order.count(),
      prisma.saree.count({ where: { stock: { lte: 5 } } }),
      prisma.order.aggregate({ _sum: { totalPrice: true } }),
    ]);
    totalSarees = sareeCount;
    totalOrders = orderCount;
    lowStockCount = lowStock;
    revenue = revenueAgg._sum.totalPrice ?? 0;
  } catch (error) {
    console.error("Failed to load admin dashboard stats:", error);
  }

  const cards = [
    { label: "Total Products", value: totalSarees, href: "/admin/products" },
    { label: "Total Orders", value: totalOrders, href: "/admin/orders" },
    { label: "Low / Out of Stock", value: lowStockCount, href: "/admin/inventory" },
    { label: "Total Revenue", value: `₹${revenue.toLocaleString("en-IN")}`, href: "/admin/orders" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your 4S Fashion store.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{c.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{c.value}</p>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/products/new"
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          + Add New Saree
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
        >
          View Orders
        </Link>
      </div>
    </div>
  );
}
