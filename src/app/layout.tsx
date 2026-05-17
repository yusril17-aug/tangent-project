import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tangent — 3D Asset Marketplace",
  description:
    "Discover, trade, and collect premium 3D assets. Industrial-grade marketplace for digital creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full w-full flex flex-col items-center tracking-tight">
        {/* Global Navbar — always visible */}
        <div className="w-full max-w-[1440px] px-6">
          <Navbar />
        </div>
        {children}
        <div className="grainy-texture" aria-hidden="true" />
      </body>
    </html>
  );
}
