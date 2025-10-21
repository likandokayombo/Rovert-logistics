// "use client";

// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// const data = [
//   { date: "2025-10-14", orders: 12 },
//   { date: "2025-10-15", orders: 18 },
//   { date: "2025-10-16", orders: 10 },
//   { date: "2025-10-17", orders: 22 },
//   { date: "2025-10-18", orders: 15 },
// ];

// export default function OrdersLineChart() {
//   return (
//     <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
//       <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Orders Over Time</h2>
//       <ResponsiveContainer width="100%" height={250}>
//         <LineChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="date" stroke="#9ca3af" />
//           <YAxis stroke="#9ca3af" />
//           <Tooltip />
//           <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }












'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "2025-10-14", orders: 12 },
  { date: "2025-10-15", orders: 18 },
  { date: "2025-10-16", orders: 10 },
  { date: "2025-10-17", orders: 22 },
  { date: "2025-10-18", orders: 15 },
];

export default function OrdersLineChart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow w-full">
      <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
        Orders Over Time
      </h2>
      <div className="w-full h-64 md:h-80 lg:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="#3b82f6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
