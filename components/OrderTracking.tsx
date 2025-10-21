// "use client";

// import { CheckCircleIcon, TruckIcon, MapPinIcon } from "lucide-react";

// interface Order {
//   id: string;
//   status: "Pending" | "Shipped" | "In Transit" | "Delivered";
//   progress: number;
// }

// const orders: Order[] = [
//   { id: "ORD-001", status: "Pending", progress: 0 },
//   { id: "ORD-002", status: "Shipped", progress: 30 },
//   { id: "ORD-003", status: "In Transit", progress: 70 },
//   { id: "ORD-004", status: "Delivered", progress: 100 },
// ];

// interface Props {
//   orderId: string;
// }

// export default function OrderTracking({ orderId }: Props) {
//   const order = orders.find((o) => o.id === orderId);
//   if (!order) return <p>Order not found</p>;

//   const steps = [
//     { label: "Pending", icon: <CheckCircleIcon className="w-5 h-5" /> },
//     { label: "Shipped", icon: <TruckIcon className="w-5 h-5" /> },
//     { label: "In Transit", icon: <MapPinIcon className="w-5 h-5" /> },
//     { label: "Delivered", icon: <CheckCircleIcon className="w-5 h-5" /> },
//   ];

//   const currentStepIndex = steps.findIndex((step) => step.label === order.status);

//   return (
//     <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
//       <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
//         Tracking: {order.id}
//       </h2>

//       <div className="flex justify-between items-center w-full">
//         {steps.map((step, index) => (
//           <div key={step.label} className="flex flex-col items-center text-center">
//             <div
//               className={`p-2 rounded-full ${
//                 index <= currentStepIndex
//                   ? "bg-green-500 text-white"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-400"
//               }`}
//             >
//               {step.icon}
//             </div>
//             <span className="mt-2 text-sm text-gray-800 dark:text-gray-200">
//               {step.label}
//             </span>
//             {index < steps.length - 1 && (
//               <div
//                 className={`w-16 h-1 mt-2 ${
//                   index < currentStepIndex
//                     ? "bg-green-500"
//                     : "bg-gray-200 dark:bg-gray-700"
//                 }`}
//               />
//             )}
//           </div>
//         ))}
//       </div>

//       <div className="mt-4">
//         <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//           <div
//             className="bg-green-500 h-2 rounded-full"
//             style={{ width: `${order.progress}%` }}
//           ></div>
//         </div>
//         <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
//           {order.progress}% Complete
//         </p>
//       </div>
//     </div>
//   );
// }




'use client';

import { CheckCircleIcon, TruckIcon, MapPinIcon } from "lucide-react";

interface Order {
  id: string;
  status: "Pending" | "Shipped" | "In Transit" | "Delivered";
  progress: number;
}

const orders: Order[] = [
  { id: "ORD-001", status: "Pending", progress: 0 },
  { id: "ORD-002", status: "Shipped", progress: 30 },
  { id: "ORD-003", status: "In Transit", progress: 70 },
  { id: "ORD-004", status: "Delivered", progress: 100 },
];

interface Props {
  orderId: string;
}

export default function OrderTracking({ orderId }: Props) {
  const order = orders.find((o) => o.id === orderId);
  if (!order) return <p className="text-gray-800 dark:text-gray-200">Order not found</p>;

  const steps = [
    { label: "Pending", icon: <CheckCircleIcon className="w-5 h-5" /> },
    { label: "Shipped", icon: <TruckIcon className="w-5 h-5" /> },
    { label: "In Transit", icon: <MapPinIcon className="w-5 h-5" /> },
    { label: "Delivered", icon: <CheckCircleIcon className="w-5 h-5" /> },
  ];

  const currentStepIndex = steps.findIndex((step) => step.label === order.status);

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow w-full">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Tracking: {order.id}
      </h2>

      {/* Steps */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col items-center text-center md:flex-1">
            <div
              className={`p-2 rounded-full ${
                index <= currentStepIndex
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-400"
              }`}
            >
              {step.icon}
            </div>
            <span className="mt-2 text-sm text-gray-800 dark:text-gray-200">
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-full md:h-1 h-1 mt-2 md:mt-0 md:absolute md:top-3/4 md:left-full ${
                  index < currentStepIndex
                    ? "bg-green-500"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
                style={{ flex: 1 }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${order.progress}%` }}
          ></div>
        </div>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          {order.progress}% Complete
        </p>
      </div>
    </div>
  );
}
