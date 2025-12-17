"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";

// UI Components
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Footer from "@/components/Footer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Icons
import {
  Search,
  Bell,
  MessageSquare,
  LogOut,
  User as UserIcon,
  Settings,
  Sun,
  Moon,
} from "lucide-react";

// Components & Libs
import { AppSidebar } from "@/components/app-sidebar";
import { auth } from "@/lib/auth";

export default function ClientGate({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false); // State simulasi tema
  const pathname = usePathname();
  const router = useRouter();

  const isHomePage = pathname === "/";
  const isAuthPage = pathname === "/signin" || pathname === "/signup";

  const checkLogin = () => {
    const session = localStorage.getItem("session_user");
    const hasSession = !!session;
    setIsLoggedIn(hasSession);

    if (hasSession) {
      const userData = auth.getUser() || JSON.parse(session);
      setUser(userData);
    }
  };

  const handleLogout = () => {
    auth.logout();
    router.push("/signin");
  };

  // Toggle Tema (Simulasi UI)
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // Di real app, gunakan useTheme() dari next-themes
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    checkLogin();
    const onStorageChange = () => checkLogin();
    window.addEventListener("storage", onStorageChange);
    return () => {
      window.removeEventListener("storage", onStorageChange);
    };
  }, [pathname]);

  if (!isLoggedIn || isHomePage || isAuthPage) {
    return (
      <div className="flex min-h-screen flex-col">
        {!isAuthPage && <Navbar />}
        <main className="flex-1 w-full max-w-full">{children}</main>
        {!isAuthPage && <Footer />}
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="flex flex-col min-h-screen bg-[#F8F9FC] dark:bg-gray-900 transition-all duration-300 ease-in-out">
        <header className="sticky top-0 z-100 flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-white dark:bg-gray-950 dark:border-gray-800 px-4">
          {/* KIRI: Sidebar Trigger & Search */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="-ml-1 text-gray-500 hover:text-[#F04E30]" />
              <Separator
                orientation="vertical"
                className="mr-2 h-4 bg-gray-300"
              />
            </div>

            <div className="relative hidden md:flex items-center">
              <Search className="absolute left-2.5 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Cari menu..."
                className="h-9 w-64 rounded-xl border-gray-200 bg-gray-50 pl-9 text-sm focus-visible:ring-1 focus-visible:ring-[#F04E30] dark:bg-gray-900 dark:border-gray-700"
              />
            </div>
          </div>

          {/* KANAN: Tema, Notif, Profil */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Toggle Tema */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="relative h-9 w-9 text-gray-500 hover:text-[#F04E30] hover:bg-orange-50"
            >
              {isDarkMode ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            {/* Pesan (Hidden di Mobile) */}
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-gray-500 hover:text-[#F04E30] hover:bg-orange-50 hidden sm:flex"
            >
              <MessageSquare className="h-5 w-5" />
            </Button>

            {/* Notifikasi */}
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-gray-500 hover:text-[#F04E30] hover:bg-orange-50"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white animate-pulse" />
            </Button>

            <Separator
              orientation="vertical"
              className="h-6 bg-gray-200 mx-1"
            />

            {/* Dropdown Profil */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 pl-1 cursor-pointer group select-none">
                  {/* <div className="hidden text-right md:block">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 leading-none group-hover:text-[#F04E30] transition-colors">
                      {user?.name || "Pengguna"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 capitalize">
                      {user?.roles?.[0] || "Member"}
                    </p>
                  </div> */}

                  <Avatar className="h-9 w-9 border border-gray-200 shadow-sm transition-all group-hover:ring-2 group-hover:ring-[#F04E30] group-hover:ring-offset-1">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold text-sm">
                      {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem className="cursor-pointer">
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profil Saya</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Akun & Pengaturan</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 w-full max-w-full overflow-hidden p-4 md:p-6 dark:bg-black dark:text-white">
          {children}
        </main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
