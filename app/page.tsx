"use client";

import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import OrderTable from "@/components/OrderTable";
import OrdersLineChart from "@/components/Charts/OrdersLineChart";
import OrdersBarChart from "@/components/Charts/OrdersBarChart";
import OrderTracking from "@/components/OrderTracking";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Navbar */}
        <Navbar />

        {/* Hero / Dashboard header */}
        <div className="flex items-center gap-4 mb-6">
          <Image
            src="/logo.png"
            alt="Logo"
            width={50}
            height={50}
            className="rounded-full"
          />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Rovert Logistics Dashboard
          </h1>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <OrdersLineChart />
          <OrdersBarChart />
        </div>

        {/* Orders Table */}
        <OrderTable />

        {/* Order Tracking */}
        <h2 className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white">
          Track Orders
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OrderTracking orderId="ORD-001" />
          <OrderTracking orderId="ORD-002" />
        </div>
      </div>
    </div>
  );
}
