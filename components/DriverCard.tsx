"use client";

import Image from "next/image";

interface DriverCardProps {
  name: string;
  truckNumber: string;
  avatarUrl: string;
}

export default function DriverCard({ name, truckNumber, avatarUrl }: DriverCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-5 flex items-center gap-4">
      <Image
        src={avatarUrl}
        alt={`${name} Avatar`}
        width={64}
        height={64}
        className="rounded-full object-cover"
      />
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{name}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Truck #{truckNumber}</p>
      </div>
    </div>
  );
}
