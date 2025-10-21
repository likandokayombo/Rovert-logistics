// "use client";

// interface Order {
//   id: string;
//   customer: string;
//   status: string;
//   date: string;
// }

// const orders: Order[] = [
//   { id: "ORD-001", customer: "Lucy Kayombo", status: "Pending", date: "2025-10-18" },
//   { id: "ORD-002", customer: "Babra", status: "Shipped", date: "2025-10-17" },
//   { id: "ORD-003", customer: "Likando Kayombo", status: "Delivered", date: "2025-10-16" },
// ];

// export default function OrderTable() {
//   return (
//     <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow overflow-x-auto">
//       <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recent Orders</h2>
//       <table className="min-w-full text-left">
//         <thead>
//           <tr className="border-b border-gray-200 dark:border-gray-700">
//             <th className="px-3 py-2">Order ID</th>
//             <th className="px-3 py-2">Customer</th>
//             <th className="px-3 py-2">Status</th>
//             <th className="px-3 py-2">Date</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.map((order) => (
//             <tr key={order.id} className="border-b border-gray-100 dark:border-gray-700">
//               <td className="px-3 py-2 text-gray-800 dark:text-gray-200">{order.id}</td>
//               <td className="px-3 py-2 text-gray-800 dark:text-gray-200">{order.customer}</td>
//               <td className={`px-3 py-2 font-semibold ${
//                 order.status === "Pending" ? "text-yellow-500" :
//                 order.status === "Shipped" ? "text-blue-500" :
//                 "text-green-500"
//               }`}>{order.status}</td>
//               <td className="px-3 py-2 text-gray-600 dark:text-gray-400">{order.date}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }








'use client';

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
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recent Orders</h2>
      <table className="min-w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="px-3 py-2 text-sm sm:text-base">Order ID</th>
            <th className="px-3 py-2 text-sm sm:text-base">Customer</th>
            <th className="px-3 py-2 text-sm sm:text-base">Status</th>
            <th className="px-3 py-2 text-sm sm:text-base">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <td className="px-3 py-2 text-gray-800 dark:text-gray-200 text-sm sm:text-base">{order.id}</td>
              <td className="px-3 py-2 text-gray-800 dark:text-gray-200 text-sm sm:text-base">{order.customer}</td>
              <td className={`px-3 py-2 font-semibold text-sm sm:text-base ${
                order.status === "Pending" ? "text-yellow-500" :
                order.status === "Shipped" ? "text-blue-500" :
                "text-green-500"
              }`}>{order.status}</td>
              <td className="px-3 py-2 text-gray-600 dark:text-gray-400 text-sm sm:text-base">{order.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
