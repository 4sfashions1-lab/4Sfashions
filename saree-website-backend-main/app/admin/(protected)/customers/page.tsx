import { prisma } from "@/lib/prisma";

export const revalidate = 0;

export default async function CustomersPage() {
  let ordersList: Array<{
    id: string;
    totalPrice: number | null;
    status: string | null;
  }> = [];

  try {
    const orders = await prisma.order.findMany({
      select: {
        id: true,
        totalPrice: true,
        status: true,
      },
    });
    ordersList = orders;
  } catch (error) {
    console.error("Failed to fetch customer orders:", error);
  }

  return (
    <div className="p-8 max-w-7xl mx-auto text-black">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Directory</h1>
          <p className="text-sm text-gray-400 mt-1">
            View completed orders and customer activity.
          </p>
        </div>
        <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 text-sm text-gray-300">
          Total Orders Placed: <span className="font-semibold text-rose-400">{ordersList.length}</span>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wider border-b border-gray-700">
            <tr>
              <th className="py-3 px-6">Order ID</th>
              <th className="py-3 px-6">Amount</th>
              <th className="py-3 px-6 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {ordersList.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-8 text-center text-gray-500">
                  No order records found yet.
                </td>
              </tr>
            ) : (
              ordersList.map((order) => (
                <tr key={order.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="py-4 px-6 font-mono text-xs text-gray-300">{order.id}</td>
                  <td className="py-4 px-6 font-semibold text-rose-400">
                    ₹{order.totalPrice ?? 0}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="text-xs text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800">
                      {order.status || "Completed"}
                    </span>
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