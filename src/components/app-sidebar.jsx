"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/auth"; // Pastikan auth.getUser() mengembalikan object user yang benar

import {
  LayoutDashboard, Search, FileText, MessageSquare, Settings, ChevronRight,
  Briefcase, Users, Building2, Check, Plus, ClipboardList, Building,
  User as UserIcon, ArrowLeftRight, ShieldCheck, CreditCard, UserCog,
  Globe, ShieldAlert, Database, History, UserCheck, HeartHandshake, 
  ReceiptText, Wallet, BarChart3, HelpCircle, HardDrive, ChevronsUpDown,
  Bell, Shield, Target, BookOpen, Layers
} from "lucide-react";

import {
  Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

// ==========================================
// 1. MENU GLOBAL PANEL (LENGKAP)
// ==========================================
const GLOBAL_ADMIN_MENU = [
  {
    groupLabel: "Platform Management",
    items: [
      { title: "Statistik Global", url: "/admin/dashboard", icon: Globe },
      { title: "Daftar Pengguna", url: "/admin/users", icon: Users },
      { title: "Verifikasi Institusi", url: "/admin/verify", icon: UserCheck },
      { title: "Manajemen Konten", url: "/admin/content", icon: Layers },
    ],
  },
  {
    groupLabel: "System Admin",
    items: [
      { title: "Kesehatan Database", url: "/admin/db", icon: Database },
      { title: "Audit Log Sistem", url: "/admin/logs", icon: History },
      { title: "Keamanan & Akses", url: "/admin/security", icon: Shield },
      { title: "Pengaturan Platform", url: "/admin/settings", icon: Settings },
    ],
  },
];

const GLOBAL_SUPPORT_MENU = [
  {
    groupLabel: "Support Center",
    items: [
      { title: "Tiket Aktif", url: "/support/tickets", icon: HeartHandshake },
      { title: "Daftar User", url: "/support/users", icon: Users },
      { title: "Laporan Kendala", url: "/support/reports", icon: ShieldAlert },
    ],
  },
  {
    groupLabel: "Resources",
    items: [
      { title: "Knowledge Base", url: "/support/kb", icon: BookOpen },
      { title: "Pusat Bantuan", url: "/support/help", icon: HelpCircle },
    ],
  },
];

const GLOBAL_BILLING_MENU = [
  {
    groupLabel: "Revenue Control",
    items: [
      { title: "Ringkasan Finansial", url: "/billing/dashboard", icon: Wallet },
      { title: "Transaksi Masuk", url: "/billing/transactions", icon: ReceiptText },
      { title: "Langganan Aktif", url: "/billing/subscriptions", icon: CreditCard },
    ],
  },
  {
    groupLabel: "Reporting",
    items: [
      { title: "Laporan Pajak", url: "/billing/tax", icon: FileText },
      { title: "Analitik Revenue", url: "/billing/analytics", icon: BarChart3 },
    ],
  },
];

// ==========================================
// 2. MENU ORGANISASI (LENGKAP)
// ==========================================
const ORG_OWNER_MENU = [
  {
    groupLabel: "Recruitment",
    items: [
      { title: "Dashboard Admin", url: "/org/dashboard", icon: LayoutDashboard },
      { title: "Lowongan Kerja", url: "/org/jobs", icon: Briefcase },
      { title: "Seleksi Pelamar", url: "/org/applicants", icon: UserCheck },
    ],
  },
  {
    groupLabel: "Management",
    items: [
      { title: "Kelola Tim", url: "/org/team", icon: ShieldCheck },
      { title: "Manajemen Magang", url: "/org/interns", icon: Target },
      { title: "Metrik Performa", url: "/org/stats", icon: BarChart3 },
    ],
  },
  {
    groupLabel: "Settings",
    items: [
      { title: "Billing Institusi", url: "/org/billing", icon: CreditCard },
      { title: "Profil Institusi", url: "/org/settings", icon: Building },
    ],
  },
];

const ORG_MEMBER_MENU = [
  {
    groupLabel: "Staff Workspace",
    items: [
      { title: "Dashboard", url: "/org/dashboard", icon: LayoutDashboard },
      { title: "Review Pelamar", url: "/org/applicants", icon: Users },
      { title: "Monitoring Tugas", url: "/org/tasks", icon: ClipboardList },
    ],
  },
  {
    groupLabel: "Lainnya",
    items: [
      { title: "Profil Organisasi", url: "/org/profile", icon: Building },
      { title: "Bantuan", url: "/org/help", icon: HelpCircle },
    ],
  },
];

// ==========================================
// 3. MENU PERSONAL (LENGKAP)
// ==========================================
const PERSONAL_MENU = [
  {
    groupLabel: "Eksplorasi",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { title: "Cari Lowongan", url: "/lowongan", icon: Search },
      { title: "Tempat Magang", url: "/tempat-magang", icon: Building2 },
    ],
  },
  {
    groupLabel: "Aktivitas Saya",
    items: [
      { title: "Pengajuan Saya", url: "/pendaftaran-saya", icon: FileText },
      { title: "Pesan", url: "/pesan", icon: MessageSquare },
    ],
  },
  {
    groupLabel: "Akun",
    items: [
      { title: "Profil & CV", url: "/profil", icon: UserCog },
      { title: "Notifikasi", url: "/notifikasi", icon: Bell },
      { title: "Pengaturan Akun", url: "/settings", icon: Settings },
    ],
  },
];

export function AppSidebar({ isOrgMode, setIsOrgMode, activeOrg, setActiveOrg, ...props }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);
  const [viewMode, setViewMode] = React.useState("personal"); 

  // 1. LOAD PERSISTENCE (LOCAL STORAGE)
  React.useEffect(() => {
    setIsMounted(true);
    const userData = auth.getUser();
    setUser(userData);
    
    // Ambil data yang tersimpan agar saat refresh tidak berubah
    const savedMode = localStorage.getItem("maganghub_view_mode");
    const savedOrg = localStorage.getItem("maganghub_active_org");

    if (savedMode) {
      setViewMode(savedMode);
      setIsOrgMode(savedMode === "org");
    }
    if (savedOrg && savedMode === "org") {
      setActiveOrg(JSON.parse(savedOrg));
    }
  }, [setIsOrgMode, setActiveOrg]);

  const currentMenus = React.useMemo(() => {
    if (viewMode === "global") {
      if (user?.role === "admin") return GLOBAL_ADMIN_MENU;
      if (user?.role === "support") return GLOBAL_SUPPORT_MENU;
      if (user?.role === "billing") return GLOBAL_BILLING_MENU;
    }
    if (viewMode === "org") {
      return activeOrg?.role === "owner" ? ORG_OWNER_MENU : ORG_MEMBER_MENU;
    }
    return PERSONAL_MENU;
  }, [viewMode, user, activeOrg]);

  // 2. HANDLERS DENGAN SAVE KE LOCALSTORAGE
  const handleSwitchMode = (mode, orgData = null) => {
    setViewMode(mode);
    localStorage.setItem("maganghub_view_mode", mode);

    if (mode === "org" && orgData) {
      setIsOrgMode(true);
      setActiveOrg(orgData);
      localStorage.setItem("maganghub_active_org", JSON.stringify(orgData));
      router.push("/org/dashboard");
    } else if (mode === "global") {
      setIsOrgMode(false);
      router.push(`/${user?.role}/dashboard`);
    } else {
      setIsOrgMode(false);
      router.push("/dashboard");
    }
  };

  const menuButtonClass = `
    font-medium transition-all duration-200 rounded-xl text-gray-600 dark:text-gray-400 
    hover:bg-orange-50 dark:hover:bg-neutral-900 hover:text-[#F04E30]
    data-[active=true]:bg-gradient-to-r data-[active=true]:from-[#F04E30] data-[active=true]:to-[#F9A01B] 
    data-[active=true]:text-white data-[active=true]:shadow-md data-[active=true]:shadow-orange-500/25 h-11 px-3
  `;

  if (!isMounted || !user) return <Sidebar collapsible="icon" {...props} className="bg-white dark:bg-black" />;

  return (
    <Sidebar collapsible="icon" {...props} className="bg-white dark:bg-black border-r dark:border-neutral-800">
      <SidebarHeader className="h-16 border-b dark:border-neutral-800 bg-white dark:bg-black">
        <SidebarMenu>
          <SidebarMenuItem>
            {/* POPOVER UNTUK WORKSPACE SWITCHER (KECIL) */}
            <Popover>
              <PopoverTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="group rounded-xl hover:bg-orange-50 dark:hover:bg-neutral-900 transition-all border dark:border-neutral-800"
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                      {viewMode === "global" ? (
                        <ShieldAlert size={20} />
                      ) : viewMode === "org" ? (
                        <Building2 size={20} />
                      ) : (
                        <Image src="/images/maganghub.png" width={22} height={22} alt="Logo" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left group-data-[collapsible=icon]:hidden">
                      <p className="truncate font-semibold text-sm text-gray-900 dark:text-white">
                        {viewMode === "global" ? "Platform Control" : viewMode === "org" ? activeOrg?.name : "Luqman Hakim"}
                      </p>
                      <p className="truncate text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                        {viewMode === "global" ? user?.role : viewMode === "org" ? `${activeOrg?.role}` : "Member"}
                      </p>
                    </div>
                    <ChevronsUpDown className="size-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                  </div>
                </SidebarMenuButton>
              </PopoverTrigger>
              
              <PopoverContent className="w-80 p-4 rounded-3xl ml-2 shadow-2xl border-gray-100 dark:border-neutral-800 dark:bg-neutral-950" side="right" align="start">
                <div className="space-y-1">
                  <h3 className="text-xs font-bold px-2 mb-3 text-gray-400 uppercase tracking-widest">Workspace</h3>
                  
                  {/* GLOBAL PANEL */}
                  {["admin", "support", "billing"].includes(user?.role) && (
                    <button onClick={() => handleSwitchMode("global")} className={`w-full flex items-center gap-4 p-3 rounded-2xl border-2 transition-all ${viewMode === "global" ? "border-red-500 bg-red-50 dark:bg-red-950/20" : "border-gray-50 dark:border-neutral-900 dark:hover:bg-neutral-900"}`}>
                      <div className="h-8 w-8 flex items-center justify-center bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full">
                          <Shield size={16}/>
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-bold text-sm text-gray-900 dark:text-white leading-none">Global Panel</p>
                        <p className="text-[10px] text-gray-500 mt-1 uppercase">{user.role}</p>
                      </div>
                      {viewMode === "global" && <Check className="text-red-500" size={16} />}
                    </button>
                  )}

                  {/* PERSONAL */}
                  <button onClick={() => handleSwitchMode("personal")} className={`w-full flex items-center gap-4 p-3 rounded-2xl border-2 transition-all ${viewMode === "personal" ? "border-[#F04E30] bg-orange-50 dark:bg-orange-950/20" : "border-gray-50 dark:border-neutral-900 dark:hover:bg-neutral-900"}`}>
                    <div className="h-8 w-8 flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full"><UserIcon size={16}/></div>
                    <div className="flex-1 text-left">
                      <p className="font-bold text-sm text-gray-900 dark:text-white leading-none">Member</p>
                      {/* <p className="text-[10px] text-gray-500 mt-1 uppercase">Pencar</p> */}
                    </div>
                    {viewMode === "personal" && <Check className="text-[#F04E30]" size={16} />}
                  </button>

                  <div className="text-[10px] font-bold uppercase text-gray-400 mt-5 px-2 mb-2 tracking-widest">Institusi Kamu ({user?.organizations?.length || 0})</div>
                  
                  {/* LIST SEMUA ORGANISASI */}
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
  {user?.organizations?.map((org) => {
    const isActive = viewMode === "org" && activeOrg?.id === org.id

    return (
      <button
        key={org.id}
        onClick={() => handleSwitchMode("org", org)}
        className={`
          w-full flex items-center gap-3 p-3 rounded-xl border transition-all
          ${isActive
            ? "border-[#F04E30] bg-orange-50 dark:bg-orange-950/30"
            : "border-transparent hover:border-orange-100 dark:hover:border-neutral-800 hover:bg-orange-50/50 dark:hover:bg-neutral-900"}
        `}
      >
        {/* Icon */}
        <div
          className={`
            h-9 w-9 flex items-center justify-center rounded-lg shrink-0
            ${isActive
              ? "bg-orange-100 text-[#F04E30] dark:bg-orange-900/40"
              : "bg-gray-100 text-gray-500 dark:bg-neutral-800 dark:text-gray-400"}
          `}
        >
          <Building size={16} />
        </div>

        {/* Text */}
        <div className="flex-1 text-left min-w-0">
          <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
            {org.name}
          </p>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
              {org.role}
            </span>
            <span className="text-[10px] text-gray-300">•</span>
            <span className="text-[10px] text-gray-500 truncate">
              {org.type}
            </span>
          </div>
        </div>

        {/* Active Indicator */}
        {isActive && (
          <Check
            size={16} 
            className="text-[#F04E30] shrink-0"
          />
        )}
      </button>
    )
  })}
</div>


                  <Button variant="ghost" className="w-full mt-3 py-5 border-2 border-dashed border-gray-100 dark:border-neutral-800 rounded-2xl text-gray-500 text-xs gap-2 hover:bg-gray-50 dark:hover:bg-neutral-900">
                    <Plus size={14} /> Daftar Institusi Baru
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="bg-white dark:bg-black">
        <ScrollArea>
          {currentMenus.map((group, idx) => (
            <SidebarGroup key={idx} className="py-2">
              <SidebarGroupLabel className="px-4 text-[10px] font-bold uppercase text-gray-400 dark:text-neutral-600 group-data-[collapsible=icon]:hidden tracking-widest">
                {group.groupLabel}
              </SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title} className={menuButtonClass}>
                      <Link href={item.url}>
                        {item.icon && <item.icon className="size-5 shrink-0" />}
                        <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </ScrollArea>
      </SidebarContent>

    <SidebarFooter className="border-t dark:border-neutral-800 p-4 bg-white dark:bg-black">
  <div className="flex items-center gap-3">

    {/* Logo */}
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 dark:bg-neutral-800 shrink-0">
      <Image
        src="/images/maganghub.png"
        width={20}
        height={20}
        alt="MagangHub"
      />
    </div>

    {/* Text */}
    <div className="flex-1 overflow-hidden group-data-[collapsible=icon]:hidden">
      <p className="truncate font-bold text-sm bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
        MagangHub
      </p>
      <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-gray-400">
        Platform magang
      </p>
    </div>
  </div>
</SidebarFooter>

    </Sidebar>
  );
}