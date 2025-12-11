"use client";

import { useEffect, useState } from "react";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("session_user");
    }
    return null;
  });

  // Sambil nunggu pengecekan, jangan render apa-apa dulu agar tidak flicker
  if (isLoggedIn === null) return null;

  // Kalau session tidak ada → HANYA Navbar
  if (!isLoggedIn) {
    return (
      <html>
        <body>
          <div>
            <Navbar />
            <main className="flex-1 w-full max-w-full overflow-hidden">
              {children}
            </main>
          </div>
        </body>
      </html>
    );
  }

  // Kalau ada session → layout penuh
  return (
    <html>
      <body>
        <SidebarProvider>
          <AppSidebar />

          <SidebarInset className="flex flex-col min-h-screen bg-[#F8F9FC] transition-all duration-300 ease-in-out">
            <header className="flex h-15 shrink-0 items-center justify-between gap-2 border-b px-4 top-0 z-10 bg-white">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1 text-gray-500 hover:text-[#F04E30]" />
                <Separator
                  orientation="vertical"
                  className="mr-2 h-4 bg-gray-300"
                />
              </div>

              {/* <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Cari..."
                className="w-full h-9 pl-9 pr-4 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:bg-white focus:border-[#F04E30] focus:ring-1 focus:ring-[#F04E30] outline-none transition-all"
              />
              <svg
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div> */}

              {/* <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition text-gray-600">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V4a2 2 0 10-4 0v1.341C8.67 6.165 8 7.388 8 9v5.159c0 .538-.214 1.055-.595 1.436L6 17h9z"
                />
              </svg>
              <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-600 ring-2 ring-white" />
            </button>
          </div> */}
            </header>

            <main className="flex-1 w-full max-w-full overflow-hidden">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  );
}
