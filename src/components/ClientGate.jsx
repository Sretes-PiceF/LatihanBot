"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Search,
  Bell,
  MessageSquare,
  LogOut,
  User as UserIcon,
  Settings,
  Sun,
  Moon,
  Building,
  LayoutDashboard,
} from "lucide-react";

import { AppSidebar } from "@/components/app-sidebar";
import { auth } from "@/lib/auth";

export default function ClientGate({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // STATE WORKSPACE
  const [isOrgMode, setIsOrgMode] = useState(false);
  const [activeOrg, setActiveOrg] = useState(null);

  const pathname = usePathname();
  const router = useRouter();

  const isHomePage = pathname === "/";
  const isAuthPage = pathname === "/signin" || pathname === "/signup";

  const checkLogin = () => {
    const userData = auth.getUser();
    setIsLoggedIn(!!userData);
    setUser(userData);
  };

  const handleLogout = () => {
    auth.logout();
    router.push("/signin");
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const handleManageOrg = () => {
    const orgs = user?.organizations || [];
    if (orgs.length > 0) {
      // Jika user punya org, otomatis pilih yang pertama dan masuk mode org
      setActiveOrg(orgs[0]);
      setIsOrgMode(true);
      router.push("/org/dashboard");
    } else {
      // Jika tidak punya org, arahkan ke halaman pendaftaran org
      router.push("/pendaftaran-organisasi");
    }
  };

  useEffect(() => {
    checkLogin();
  }, [pathname]);

  if (!isLoggedIn || isHomePage || isAuthPage) {
    return (
      <div className="flex min-h-screen flex-col">
        {!isAuthPage && <Navbar />}
        <main className="flex-1">{children}</main>
        {!isAuthPage && <Footer />}
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar
        isOrgMode={isOrgMode}
        setIsOrgMode={setIsOrgMode}
        activeOrg={activeOrg}
        setActiveOrg={setActiveOrg}
      />

      <SidebarInset className="flex flex-col min-h-screen bg-[#F8F9FC] dark:bg-gray-900">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-white dark:bg-gray-950 px-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <div className="relative hidden md:flex">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder={
                  isOrgMode ? "Cari sesuatu di organisasi..." : "Cari menu..."
                }
                className="pl-9 w-64"
              />
            </div>
            {/* {isOrgMode && (
               <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold hidden sm:block">
                  Admin: {activeOrg?.name}
               </div>
            )} */}
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {isDarkMode ? <Moon /> : <Sun />}
            </Button>
            <Button variant="ghost" size="icon">
              <MessageSquare />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell />
            </Button>
            <Separator orientation="vertical" className="h-6" />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-orange-500 text-white font-bold">
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="font-bold">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => {
                      setIsOrgMode(false);
                      router.push("/profil");
                    }}
                  >
                    <UserIcon className="mr-2 h-4 w-4" />
                    Profil Saya
                  </DropdownMenuItem>

                  {/* KLIK KELOLA ORGANISASI */}
                  <DropdownMenuItem
                    onClick={handleManageOrg}
                    className="text-orange-600 font-semibold focus:text-orange-600 focus:bg-orange-50"
                  >
                    <Building className="mr-2 h-4 w-4" />
                    Kelola Organisasi
                  </DropdownMenuItem>

                  {isOrgMode && (
                    <DropdownMenuItem onClick={() => setIsOrgMode(false)}>
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Balik ke Personal
                    </DropdownMenuItem>
                  )}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1">{children}</main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
