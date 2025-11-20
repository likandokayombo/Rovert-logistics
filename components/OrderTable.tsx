
"use client";

interface Order {
  id: string;
  customer: string;
  status: string;
  date: string;
}

const orders: Order[] = [
  { id: "ORD-001", customer: "Lucy Kayombo", status: "Pending", date: "2025-10-18" },
  { id: "ORD-002", customer: "Babra", status: "Shipped", date: "2025-10-17" },
  { id: "ORD-003", customer: "Likando Kayombo", status: "Delivered", date: "2025-10-16" },
];

export default function OrderTable() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow max-w-full overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Recent Orders
      </h2>

      <table className="w-full table-auto text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="px-2 py-2 text-xs sm:text-sm whitespace-nowrap">Order ID</th>
            <th className="px-2 py-2 text-xs sm:text-sm whitespace-nowrap">Customer</th>
            <th className="px-2 py-2 text-xs sm:text-sm whitespace-nowrap">Status</th>
            <th className="px-2 py-2 text-xs sm:text-sm whitespace-nowrap">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <td className="px-2 py-2 text-gray-800 dark:text-gray-200 text-xs sm:text-sm whitespace-nowrap">
                {order.id}
              </td>
              <td className="px-2 py-2 text-gray-800 dark:text-gray-200 text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none">
                {order.customer}
              </td>
              <td
                className={`px-2 py-2 font-semibold text-xs sm:text-sm whitespace-nowrap ${
                  order.status === "Pending"
                    ? "text-yellow-500"
                    : order.status === "Shipped"
                    ? "text-blue-500"
                    : "text-green-500"
                }`}
              >
                {order.status}
              </td>
              <td className="px-2 py-2 text-gray-600 dark:text-gray-400 text-xs sm:text-sm whitespace-nowrap">
                {order.date}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
