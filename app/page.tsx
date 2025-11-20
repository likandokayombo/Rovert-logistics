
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
      <main className="flex-1 p-4 sm:p-6 md:pl-0 max-w-full overflow-x-hidden">

        <div className="flex items-center gap-4 mb-6 mt-10 md:mt-0 justify-center md:justify-start">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        </div>

        {/* Charts */}
        <div className="flex flex-col md:flex-row md:gap-6 mb-6 w-full">
          <div className="w-full md:w-1/2">
            <ChartAreaInteractive />
             <ChartLineInteractive />
          </div>
          
          <div className="w-full md:w-1/2 mt-6 md:mt-0">
            {/* Optional second chart */}
            <ChartAreaInteractive />
          </div>
        </div>

        {/* Orders Table */}
        <div className="w-full max-w-[1000px] mx-auto">
          <OrderTable />
        </div>

      </main>
    </div>
  );
}
