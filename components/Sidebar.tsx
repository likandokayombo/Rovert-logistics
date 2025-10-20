"use client";

import { HomeIcon, TruckIcon, BoxIcon } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const menuItems = [
    { label: "Dashboard", href: "/dashboard", icon: <HomeIcon className="w-5 h-5" /> },
    { label: "Orders", href: "/dashboard/orders", icon: <TruckIcon className="w-5 h-5" /> },
    { label: "Inventory", href: "/dashboard/inventory", icon: <BoxIcon className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4">
      <h1 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Rovert Logistics</h1>
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {item.icon} <span className="text-gray-900 dark:text-white">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
