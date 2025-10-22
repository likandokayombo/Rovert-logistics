







"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import OrderTable from "@/components/OrderTable";
import OrdersLineChart from "@/components/Charts/OrdersLineChart";
import OrdersBarChart from "@/components/Charts/OrdersBarChart";
import OrderTracking from "@/components/OrderTracking";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 overflow-x-hidden relative">
{/* Hamburger button - mobile only */}
<button
  onClick={() => setSidebarOpen(!sidebarOpen)}
  className="absolute top-4 right-4 z-50 p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 md:hidden"
>
  {sidebarOpen ? (
    <X className="w-6 h-6 text-gray-800 dark:text-white" />
  ) : (
    <Menu className="w-6 h-6 text-gray-800 dark:text-white" />
  )}
</button>

      {/* Sidebar for desktop */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Animated Sidebar for mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 shadow-lg md:hidden"
          >
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 p-6 md:pl-0">
        <Navbar />

        <div className="flex items-center gap-4 mb-6 mt-10 md:mt-0">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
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
  <OrderTracking user="Lucy" />
  <OrderTracking user="Likando" />
  {/* Add more users as needed */}
</div>

      </div>
    </div>
  );
}
















