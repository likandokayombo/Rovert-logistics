


"use client";

import { CheckCircleIcon, TruckIcon, MapPinIcon } from "lucide-react";

interface Order {
  id: string;
  user: string; // assign user to each order
  status: "Pending" | "Shipped" | "In Transit" | "Delivered";
  progress: number;
}

// Add user to each order
const orders: Order[] = [
  { id: "ORD-001", user: "Lucy", status: "Pending", progress: 0 },
  { id: "ORD-002", user: "Lucy", status: "Shipped", progress: 30 },
  { id: "ORD-003", user: "Likando", status: "In Transit", progress: 70 },
  { id: "ORD-004", user: "Lucy", status: "Delivered", progress: 100 },
];

interface Props {
  user: string; // pass the current user
}

export default function OrderTracking({ user }: Props) {
  // Filter orders for this user
  const userOrders = orders.filter((o) => o.user === user);

  if (userOrders.length === 0)
    return <p className="text-gray-800 dark:text-gray-200">No tracked orders for this user</p>;

  return (
    <div className="flex flex-col gap-4">
      {userOrders.map((order) => {
        const steps = [
          { label: "Pending", icon: <CheckCircleIcon className="w-5 h-5" /> },
          { label: "Shipped", icon: <TruckIcon className="w-5 h-5" /> },
          { label: "In Transit", icon: <MapPinIcon className="w-5 h-5" /> },
          { label: "Delivered", icon: <CheckCircleIcon className="w-5 h-5" /> },
        ];

        const currentStepIndex = steps.findIndex((step) => step.label === order.status);

        return (
          <div
            key={order.id}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow w-full overflow-hidden"
          >
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Tracking: {order.id}
            </h2>

            {/* Steps */}
            <div className="flex flex-col md:flex-row justify-between items-center w-full">
              {steps.map((step, index) => (
                <div
                  key={step.label}
                  className="flex flex-col items-center text-center md:flex-1 relative"
                >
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
                      className={`hidden md:block absolute top-1/2 left-full transform -translate-y-1/2 h-1 ${
                        index < currentStepIndex
                          ? "bg-green-500"
                          : "bg-gray-200 dark:bg-gray-700"
                      }`}
                      style={{ width: "100%" }}
                    ></div>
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
      })}
    </div>
  );
}
