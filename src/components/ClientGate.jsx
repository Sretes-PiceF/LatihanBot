"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";

export default function ClientGate({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === "/";
  const isAuthPage = pathname === "/signin" || pathname === "/signup";

  const checkLogin = () => {
    setIsLoggedIn(!!localStorage.getItem("session_user"));
  };

  useEffect(() => {
    // cek saat pertama mount & saat route berubah
    checkLogin();

    // dengarkan perubahan localStorage (tab lain / trigger manual)
    const onStorageChange = () => checkLogin();
    window.addEventListener("storage", onStorageChange);

    return () => {
      window.removeEventListener("storage", onStorageChange);
    };
  }, [pathname]);

  /**
   * ❌ Tanpa sidebar
   */
  if (!isLoggedIn || isHomePage || isAuthPage) {
    return (
      <div>
        {!isAuthPage && <Navbar />}

        <main className="flex-1 w-full max-w-full overflow-hidden">
          {children}
        </main>
      </div>
    );
  }

  /**
   * ✅ Login & halaman protected
   */
  return (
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
        </header>

        <main className="flex-1 w-full max-w-full overflow-hidden">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
