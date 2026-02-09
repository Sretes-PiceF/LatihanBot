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
  Users,
  School,
  Building2,
} from "lucide-react";

import { AppSidebar } from "@/components/app-sidebar";
import { auth } from "@/lib/auth";
import { useLang } from "@/components/LanguageProvider";
import LanguageSelector from "@/components/LanguageSelector";

export default function ClientGate({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null); // Data session dari localStorage
  const [profileData, setProfileData] = useState(null); // Data lengkap dari API
  const [isDarkMode, setIsDarkMode] = useState(false);

  // STATE WORKSPACE
  const [isOrgMode, setIsOrgMode] = useState(false);
  const [activeOrg, setActiveOrg] = useState(null);

  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useLang();

  // --- PERBAIKAN DETEKSI PATHNAME DENGAN LOCALE ---
  const isHomePage =
    pathname === "/" || pathname === `/${locale}` || pathname === `/${locale}/`;

  const authPaths = [
    "/signin",
    "/signup",
    "/verification",
    "/tambah-organisasi",
    "/forgot-password",
  ];

  const PAGE_RULES = {
    admin: {
      requireLogin: true,
      requireRole: ["developer"],
    },
    dashboard: {
      requireLogin: true,
    },
    org: {
      requireLogin: true,
      requireOrg: true,
      orgStatus: ["industry", "school"],
    },
  };

  // Letakkan di luar komponen atau di dalam komponen sebelum fungsi isPageAllowed
  const MODE_RESTRICTIONS = {
    personal: {
      // Daftar path yang HANYA boleh diakses saat mode Personal
      exclusive: ["pengajuan-saya", "lowongan-tersimpan", "pemberitahuan"],
      // Daftar path yang DILARANG saat mode Personal
      forbidden: ["org", "organizations", "dashboard-industri"],
    },
    org: {
      // Daftar path yang HANYA boleh diakses saat mode Org
      exclusive: ["org", "organizations", "manajemen-anggota"],
      // Daftar path yang DILARANG saat mode Org
      forbidden: ["pengajuan-saya", "lowongan-tersimpan"],
    },
  };

  const isPageAllowed = (pathname, locale) => {
  const segments = pathname
    .replace(`/${locale}`, "")
    .split("/")
    .filter(Boolean);
  const firstSegment = segments[0];

  // 1. Ambil Mode dari LocalStorage
  const currentViewMode = localStorage.getItem("maganghub_view_mode") || "personal";

  // 2. Cek Aturan Berdasarkan Mode
  if (currentViewMode === "personal") {
    if (MODE_RESTRICTIONS.personal.forbidden.includes(firstSegment)) {
      return false;
    }
  } else if (currentViewMode === "org") {
    if (MODE_RESTRICTIONS.org.forbidden.includes(firstSegment)) {
      return false;
    }
  }

  // --- Logika yang sudah ada sebelumnya ---
  if (!PAGE_RULES[firstSegment]) return true;

  const rule = PAGE_RULES[firstSegment];
  const sessionUserRaw = localStorage.getItem("session_user");
  const orgRaw = localStorage.getItem("maganghub_active_org");

  if (rule.requireLogin && !sessionUserRaw) return false;

  const user = sessionUserRaw ? JSON.parse(sessionUserRaw) : null;
  const org = orgRaw ? JSON.parse(orgRaw) : null;

  if (rule.requireRole) {
    const userRoles = user?.role || [];
    const hasRole = rule.requireRole.some((r) => userRoles.includes(r));
    if (!hasRole) return false;
  }

  if (rule.requireOrg) {
    if (!org) return false;
    if (rule.orgStatus && !rule.orgStatus.includes(org.status)) return false;
  }

  return true;
};

  const isAuthPage = authPaths.some(
    (path) => pathname === path || pathname === `/${locale}${path}`,
  );
  // ------------------------------------------------

  // 1. Cek Login (LocalStorage)
  const checkLogin = () => {
    const userData = auth.getUser();
    setIsLoggedIn(!!userData);
    setUser(userData);
  };

  // 2. Fetch Data Lengkap (API)
  const fetchUserProfile = async (userId) => {
    try {
      const res = await fetch(`/${locale}/api/users/${userId}`);
      const result = await res.json();
      if (result.status === "success") {
        setProfileData(result.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data profil dari API:", error);
    }
  };

  const handleLogout = () => {
    auth.logout();
    setProfileData(null);
    router.push(`/${locale}/signin`);
  };

  // --- PERBAIKAN TOGGLE TEMA DENGAN LOCAL STORAGE ---
  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Inisialisasi Tema saat pertama kali load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);
  // ------------------------------------------------

  const handleManageOrg = () => {
    const orgs = user?.organizations || [];
    if (orgs.length > 0) {
      setActiveOrg(orgs[0]);
      setIsOrgMode(true);
      router.push(`/${locale}/org/dashboard`);
    } else {
      router.push(`/${locale}/pendaftaran-organisasi`);
    }
  };

  useEffect(() => {
    checkLogin();

    if (!isPageAllowed(pathname, locale)) {
      router.replace(`/${locale}/404-not-found`);
    }
  }, [pathname, locale]);

  // Trigger fetch API ketika user ID ditemukan dari localStorage
  useEffect(() => {
    if (user?.id) {
      fetchUserProfile(user.id);
    }
  }, [user?.id]);

  if (!isLoggedIn || isHomePage || isAuthPage) {
    return (
      <div className="flex min-h-screen flex-col">
        {!isAuthPage && <Navbar />}
        <main className="flex-1">{children}</main>
        {!isAuthPage && <Footer />}
      </div>
    );
  }

  // Gunakan profileData jika ada, jika tidak gunakan data session user
  const displayUser = profileData || user;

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
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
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
                <Avatar className="cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all overflow-hidden">
                  <AvatarImage
                    src={displayUser?.avatar}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-orange-500 text-white font-bold">
                    {displayUser?.name?.charAt(0)?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="font-bold">{displayUser?.name}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => {
                      setIsOrgMode(false);
                      router.push(`/${locale}/profil`);
                    }}
                  >
                    <UserIcon className="mr-2 h-4 w-4" />
                    Profil Saya
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={handleManageOrg}
                    className="focus:bg-orange-50"
                  >
                    <Users className="mr-2 h-4 w-4" />
                    Kelola Member
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleManageOrg}
                    className="focus:bg-orange-50"
                  >
                    <Building2 className="mr-2 h-4 w-4" />
                    Kelola Industri
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleManageOrg}
                    className="focus:bg-orange-50"
                  >
                    <School className="mr-2 h-4 w-4" />
                    Kelola Instansi Pendidikan
                  </DropdownMenuItem>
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
