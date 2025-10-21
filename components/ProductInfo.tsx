"use client";

import { PackageIcon, DollarSignIcon, TruckIcon, CalendarIcon } from "lucide-react";

interface ProductInfoProps {
  productName: string;
  orderId: string;
  price: number;
  fuelType: string;
  createdAt: string;
  estimatedDelivery: string;
  initiatedBy: string;
  status: "In Transit" | "Delivered" | "Pending";
}

export default function ProductInfo({
  productName,
  orderId,
  price,
  fuelType,
  createdAt,
  estimatedDelivery,
  initiatedBy,
  status,
}: ProductInfoProps) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 border border-gray-200 dark:border-gray-700 transition hover:shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <PackageIcon className="w-6 h-6 text-indigo-500" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {productName}
          </h2>
        </div>
        <span
          className={`text-sm font-medium px-3 py-1 rounded-full ${
            status === "Delivered"
              ? "bg-green-100 text-green-700"
              : status === "In Transit"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Order Details */}
      <div className="space-y-3 text-gray-700 dark:text-gray-300">
        <p>
          <strong>Order ID:</strong> {orderId}
        </p>
        <p className="flex items-center gap-2">
          <DollarSignIcon className="w-4 h-4 text-green-500" />
          <span>
            <strong>Total Price:</strong> ${price.toFixed(2)}
          </span>
        </p>
        <p>
          <strong>Fuel Type:</strong> {fuelType}
        </p>
        <p>
          <strong>Initiated By:</strong> {initiatedBy}
        </p>

        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-blue-500" />
          <p>
            <strong>Created:</strong> {createdAt}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <TruckIcon className="w-4 h-4 text-orange-500" />
          <p>
            <strong>Estimated Delivery:</strong> {estimatedDelivery}
          </p>
        </div>
      </div>
    </div>
  );
}
