
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import OrderTable from "@/components/OrderTable";
import { ChartAreaInteractive } from "@/components/Charts/chart-area-interactive";
import { ChartLineInteractive } from "@/components/Charts/chart-line-interactive";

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
      <main className="flex-1 p-4 sm:p-6 max-w-full overflow-x-hidden">

        {/* Title */}
        <div className="flex items-center gap-4 mb-10 mt-12 justify-center md:justify-start">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        </div>

        {/* 📊 ONE Full-Width Chart on Desktop */}
        <div className="mb-12 w-full">
          <div className="block md:hidden"> {/* Mobile: stacked charts */}
            <ChartAreaInteractive />
            <div className="mt-6">
              <ChartLineInteractive />
            </div>
          </div>

          <div className="hidden md:block w-full"> {/* Desktop: single full chart */}
            <ChartAreaInteractive />
          </div>
           <div className="rounded-xl hidden md:block w-full mt-20"> {/* Desktop: single full chart */}
            <ChartLineInteractive />
          </div>
        </div>

        {/* Orders Table */}
        <div className="w-full max-w-[1000px] mx-auto mb-20">
          <OrderTable />
        </div>

      </main>
    </div>
  );
}
