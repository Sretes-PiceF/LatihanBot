"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";

// 👉 Import navbar publik
import Navbar from "@/components/Navbar";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(undefined); // undefined = loading state

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
      // Optional → redirect ke login
      // router.push("/login");
    }
  }, []);

  // Masih loading — hindari tampilan kedip
  if (user === undefined) return null;

  // ❌ Tidak ada user → tampilkan Navbar publik & konten biasa
  if (!user) {
    return (
      <>
        <Navbar /> {/* Navbar publik */}
        <main className="min-h-screen bg-white pt-5">{children}</main>
      </>
    );
  }

  // ✔ User ada → tampilkan dashboard lengkap
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="bg-[#F8F9FC] overflow-x-hidden">
        {/* NAVBAR DASHBOARD */}
        <header className="flex h-16 shrink-0 items-center gap-2 sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-gray-200 px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1 text-gray-500 hover:text-[#F04E30]" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <h1 className="text-sm font-bold text-gray-800">Dashboard</h1>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 md:p-8 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
