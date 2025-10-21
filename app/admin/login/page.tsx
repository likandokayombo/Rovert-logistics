"use client";

import { useEffect } from "react";
import { useUser, SignIn, useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  // If signed in and admin → go to dashboard
  useEffect(() => {
    if (isSignedIn && user?.publicMetadata?.role === "admin") {
      router.push("/admin");
    } else if (isSignedIn && user?.publicMetadata?.role !== "admin") {
      router.push("/dashboard"); // Redirect normal users away
    }
  }, [isSignedIn, user, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">
          Admin Login
        </h1>
        <SignIn
          path="/admin/login"
          routing="path"
          appearance={{
            elements: {
              formButtonPrimary:
                "bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded",
            },
          }}
        />
      </div>
    </div>
  );
}
