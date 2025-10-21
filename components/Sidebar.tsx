






// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import {
//   HomeIcon,
//   TruckIcon,
//   BoxIcon,
//   SettingsIcon,
//   CreditCardIcon,
//   MessageCircleIcon,
// } from "lucide-react";

// export default function Sidebar() {
//   const menuItems = [
//     {
//       label: "Dashboard",
//       href: "/dashboard",
//       icon: <HomeIcon className="w-5 h-5" />,
//     },
//     {
//       label: "Orders",
//       href: "/dashboard/orders",
//       icon: <TruckIcon className="w-5 h-5" />,
//     },
//     {
//       label: "Updates",
//       href: "/dashboard/updates",
//       icon: <BoxIcon className="w-5 h-5" />,
//     },
//     {
//       label: "Payment History",
//       href: "/dashboard/payments",
//       icon: <CreditCardIcon className="w-5 h-5" />,
//     },
//     {
//       label: "Settings",
//       href: "/dashboard/settings",
//       icon: <SettingsIcon className="w-5 h-5" />,
//     },
//     {
//       label: "Customer Support",
//       href: "/dashboard/support",
//       icon: <MessageCircleIcon className="w-5 h-5" />,
//     },
//   ];

//   return (
//     <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4">
//       {/* Brand Logo + Title */}
//       <div className="flex items-center gap-3 mb-6">
//         <Image
//           src="/rovert.jpg" // 🔹 place logo file inside public/rovert.jpg
//           alt="Rovert Logo"
//           width={36}
//           height={36}
//           className="rounded-md"
//         />
//         <h1 className="text-xl font-bold text-gray-900 dark:text-white">
//           Rovert Logistics
//         </h1>
//       </div>

//       {/* Menu Links */}
//       <nav className="flex flex-col gap-1">
//         {menuItems.map((item) => (
//           <Link
//             key={item.label}
//             href={item.href}
//             className="flex items-center gap-3 px-3 py-2 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors"
//           >
//             {item.icon}
//             <span>{item.label}</span>
//           </Link>
//         ))}
//       </nav>
//     </aside>
//   );
// }











'use client';

import Image from "next/image";
import Link from "next/link";
import {
  HomeIcon,
  TruckIcon,
  BoxIcon,
  SettingsIcon,
  CreditCardIcon,
  MessageCircleIcon,
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    { label: "Dashboard", href: "/dashboard", icon: <HomeIcon className="w-5 h-5" /> },
    { label: "Orders", href: "/dashboard/orders", icon: <TruckIcon className="w-5 h-5" /> },
    { label: "Updates", href: "/dashboard/updates", icon: <BoxIcon className="w-5 h-5" /> },
    { label: "Payment History", href: "/dashboard/payments", icon: <CreditCardIcon className="w-5 h-5" /> },
    { label: "Settings", href: "/dashboard/settings", icon: <SettingsIcon className="w-5 h-5" /> },
    { label: "Customer Support", href: "/dashboard/support", icon: <MessageCircleIcon className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 md:w-64 sm:w-20 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4 flex flex-col">
      {/* Brand Logo + Title */}
      <div className="flex items-center gap-3 mb-6">
        <Image
          src="/rovert.jpg"
          alt="Rovert Logo"
          width={36}
          height={36}
          className="rounded-md"
        />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white truncate md:block hidden">
          Rovert Logistics
        </h1>
      </div>

      {/* Menu Links */}
      <nav className="flex flex-col gap-1 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors truncate"
          >
            {item.icon}
            <span className="truncate md:inline hidden">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
