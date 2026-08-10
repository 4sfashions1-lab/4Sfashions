import { prisma } from "@/lib/prisma";

export const revalidate = 0;

export default async function InventoryPage() {
  let sarees: Array<{
    id: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    color: string | null;
    category: string | null;
  }> = [];

  try {
    const data = await prisma.saree.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        color: true,
        category: true,
      },
      orderBy: {
        stock: "asc",
      },
    });

    sarees = data;
  } catch (error) {
    console.error("Failed to fetch inventory:", error);
  }

  return (
    <div className="p-8 max-w-7xl mx-auto text-black">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Inventory Management
          </h1>

          <p className="text-sm text-gray-400 mt-1">
            Real-time stock tracking and saree availability.
          </p>
        </div>

        <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 text-sm text-gray-300">
          Total Saree Styles:{" "}
          <span className="font-semibold text-rose-400">
            {sarees.length}
          </span>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wider border-b border-gray-700">
            <tr>
              <th className="py-3 px-6">Saree Name</th>
              <th className="py-3 px-6">Category</th>
              <th className="py-3 px-6">Price (INR)</th>
              <th className="py-3 px-6 text-center">Stock Level</th>
              <th className="py-3 px-6 text-right">Availability</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-800">
            {sarees.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-8 text-center text-gray-500"
                >
                  No sarees found in database. Add items from the Products tab.
                </td>
              </tr>
            ) : (
              sarees.map((item: (typeof sarees)[number]) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-800/50 transition-colors"
                >
                  <td className="py-4 px-6 font-medium text-gray-200">
                    {item.name}
                  </td>

                  <td className="py-4 px-6 text-gray-400">
                    {item.category || "General"}
                  </td>

                  <td className="py-4 px-6 font-semibold text-rose-400">
                    ₹{item.price}
                  </td>

                  <td className="py-4 px-6 text-center font-semibold">
                    {item.stock} pcs
                  </td>

                  <td className="py-4 px-6 text-right">
                    {item.stock <= 0 ? (
                      <span className="text-xs text-red-400 bg-red-950/60 px-2.5 py-1 rounded-full border border-red-800">
                        Out of Stock
                      </span>
                    ) : item.stock <= 5 ? (
                      <span className="text-xs text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-800">
                        Low Stock
                      </span>
                    ) : (
                      <span className="text-xs text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800">
                        In Stock
                      </span>
                    )}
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
