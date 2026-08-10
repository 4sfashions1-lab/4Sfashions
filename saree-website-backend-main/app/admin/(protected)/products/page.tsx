import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import DeleteProductButton from "@/components/DeleteProductButton";

export const revalidate = 0;

export default async function AdminProductsPage() {
  let sarees: Awaited<ReturnType<typeof prisma.saree.findMany>> = [];

  try {
    sarees = await prisma.saree.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your saree catalogue.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          + Add New Saree
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider border-b border-gray-200">
            <tr>
              <th className="py-3 px-6">Image</th>
              <th className="py-3 px-6">Name</th>
              <th className="py-3 px-6">Category</th>
              <th className="py-3 px-6">Price</th>
              <th className="py-3 px-6 text-center">Stock</th>
              <th className="py-3 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sarees.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-gray-400">
                  No sarees yet.{" "}
                  <Link href="/admin/products/new" className="text-blue-600 hover:underline">
                    Add your first one
                  </Link>
                  .
                </td>
              </tr>
            ) : (
              sarees.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-6">
                    <div className="h-12 w-12 rounded-md overflow-hidden bg-gray-100 relative">
                      {s.imageUrl ? (
                        <Image src={s.imageUrl} alt={s.name} fill className="object-cover" sizes="48px" />
                      ) : null}
                    </div>
                  </td>
                  <td className="py-3 px-6 font-medium text-gray-900">{s.name}</td>
                  <td className="py-3 px-6 text-gray-500">{s.category}</td>
                  <td className="py-3 px-6 font-semibold text-gray-900">
                    ₹{s.price.toLocaleString("en-IN")}
                  </td>
                  <td className="py-3 px-6 text-center">
                    {s.stock <= 0 ? (
                      <span className="text-xs text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                        Out of stock
                      </span>
                    ) : s.stock <= 5 ? (
                      <span className="text-xs text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                        {s.stock} left
                      </span>
                    ) : (
                      <span className="text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        {s.stock} in stock
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-6 text-right">
                    <div className="flex justify-end gap-3">
                      <Link
                        href={`/admin/products/${s.id}/edit`}
                        className="text-blue-600 hover:underline text-xs font-medium"
                      >
                        Edit
                      </Link>
                      <DeleteProductButton id={s.id} name={s.name} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
