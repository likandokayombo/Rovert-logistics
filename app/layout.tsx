import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import Navbar from "@/components/Navbar";

// Load IBM Plex Mono fonts
const IBMPlexMonoBold = localFont({
  src: "./fonts/IBMPlexMono-Bold.ttf",
  variable: "--font-imb-bold",
  display: "swap",
});
const IBMPlexMonoMedium = localFont({
  src: "./fonts/IBMPlexMono-Medium.ttf",
  variable: "--font-imb-medium",
  display: "swap",
});
const IBMPlexMonoRegular = localFont({
  src: "./fonts/IBMPlexMono-Regular.ttf",
  variable: "--font-imb-regular",
  display: "swap",
});

// Combine all font variables
const combinedFonts = `${IBMPlexMonoBold.variable} ${IBMPlexMonoMedium.variable} ${IBMPlexMonoRegular.variable}`;

export const metadata: Metadata = {
  title: "Rovert Logistics",
  description: "Logistics dashboard",
  icons: {
    icon: "/rovert.jpg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={combinedFonts}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
