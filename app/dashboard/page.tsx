// import Sidebar from "@/components/Sidebar";
// import Navbar from "@/components/Navbar";
// import OrderTable from "@/components/OrderTable";
// import OrdersLineChart from "@/components/Charts/OrdersLineChart";
// import OrdersBarChart from "@/components/Charts/OrdersBarChart";
// import OrderTracking from "@/components/OrderTracking";

// export default function Dashboard() {
//   return (
//     <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6">
//         {/* Navbar */}
//         <Navbar />

//         {/* Dashboard Header */}
//         <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
//           Logistic Orders Dashboard
//         </h1>

//         {/* Charts Section */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//           <OrdersLineChart />
//           <OrdersBarChart />
//         </div>

//         {/* Orders Table */}
//         <OrderTable />

//         {/* Order Tracking Section */}
//         <h2 className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white">
//           Track Orders
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <OrderTracking orderId="ORD-001" />
//           <OrderTracking orderId="ORD-002" />
//           <OrderTracking orderId="ORD-003" />
//         </div>
//       </div>
//     </div>
//   );
// }



import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import OrderTable from "@/components/OrderTable";
import OrdersLineChart from "@/components/Charts/OrdersLineChart";
import OrdersBarChart from "@/components/Charts/OrdersBarChart";
import OrderTracking from "@/components/OrderTracking";

export default async function Dashboard() {
  // ✅ Await auth() because it's async in Next.js 15+
  const { userId } = await auth();

  // ✅ Redirect if not signed in
  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">
        <Navbar />

        <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Logistic Orders Dashboard
        </h1>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <OrdersLineChart />
          <OrdersBarChart />
        </div>

        {/* Orders Table */}
        <OrderTable />

        {/* Order Tracking Section */}
        <h2 className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white">
          Track Orders
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OrderTracking orderId="ORD-001" />
          <OrderTracking orderId="ORD-002" />
          <OrderTracking orderId="ORD-003" />
        </div>
      </div>
    </div>
  );
}
