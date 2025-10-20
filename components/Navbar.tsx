"use client";

import { BellIcon, UserCircleIcon } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center mb-6">
      <div className="text-lg font-semibold text-gray-800 dark:text-white">Welcome, Likando</div>
      <div className="flex items-center gap-4">
        <BellIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        <UserCircleIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
      </div>
    </header>
  );
}
