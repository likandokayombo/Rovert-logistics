'use client';

import { SignIn } from "@clerk/nextjs";

export default function AdminSignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="p-6 rounded-lg shadow-lg bg-white dark:bg-gray-800 w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white text-center">
          Admin Sign In
        </h1>
        <SignIn
          path="/admin/sign-in"           // Admin sign-in page URL
          routing="path"
          afterSignInUrl="/admin"        // Redirect to admin dashboard after login
          signUpUrl="/admin/sign-up"     // Optional: separate admin sign-up page
          appearance={{
            elements: {
              formButtonPrimary: "bg-orange-500 hover:bg-orange-600 text-white",
            },
          }}
        />
      </div>
    </div>
  );
}
