// "use client";

// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// const data = [
//   { status: "Pending", orders: 8 },
//   { status: "Shipped", orders: 14 },
//   { status: "Delivered", orders: 20 },
//   { status: "Canceled", orders: 3 },
// ];

// export default function OrdersBarChart() {
//   return (
//     <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
//       <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Orders by Status</h2>
//       <ResponsiveContainer width="100%" height={250}>
//         <BarChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="status" stroke="#9ca3af" />
//           <YAxis stroke="#9ca3af" />
//           <Tooltip />
//           <Bar dataKey="orders" fill="#10b981" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }












'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { status: "Pending", orders: 8 },
  { status: "Shipped", orders: 14 },
  { status: "Delivered", orders: 20 },
  { status: "Canceled", orders: 3 },
];

export default function OrdersBarChart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow w-full">
      <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
        Orders by Status
      </h2>
      <div className="w-full h-64 md:h-80 lg:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Bar dataKey="orders" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
