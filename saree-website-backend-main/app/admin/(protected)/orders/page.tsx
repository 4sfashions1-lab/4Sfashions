import { prisma } from "@/lib/prisma"; // Adjust path as needed

export default async function OrdersPage() {

  // Fetch orders from the database
  const orders = await prisma.order.findMany({
    include: {
      saree: true, // This brings in the Saree details for each order
    },
    orderBy: {
      orderDate: 'desc', // Newest orders first
    },
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Order Management Dashboard</h1>
      
      {/* KPI Cards Placeholder */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-gray-100 rounded">Total Orders: {orders.length}</div>
        {/* Add more cards here */}
      </div>

      {/* Order Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">Order ID</th>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Saree</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="border p-2">{order.id}</td>
              <td className="border p-2">{order.customerName}</td>
              <td className="border p-2">{order.saree.name}</td>
              <td className="border p-2">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}