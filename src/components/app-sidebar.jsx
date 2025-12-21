"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/auth";

import {
  LayoutDashboard,
  Search,
  FileText,
  User,
  MessageSquare,
  Settings,
  LogOut,
  BookOpen,
  ClipboardList,
  Calendar,
  ChevronRight,
  Briefcase,
  Users,
  Building2,
  GraduationCap,
  BarChart3,
  ShieldCheck,
  CreditCard,
  LifeBuoy,
  ChevronsUpDown,
  BadgeCheck,
  Clock, // Icon Absensi
  PenTool, // Icon Logbook
  BookMarked, // Icon Materi
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";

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
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ==========================================
// 1. DEFINISI MENU
// ==========================================

const COMMON_MENU = [
  { items: [{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard }] },
];

const ROLE_BASED_MENUS = {
  member: {
    groupLabel: "Pencari Magang",
    items: [
      { title: "Cari Lowongan", url: "/lowongan", icon: Search },
      { title: "Lamaran Saya", url: "/pendaftaran-saya", icon: FileText },
    ],
  },
  industri: {
    groupLabel: "Perusahaan",
    items: [
      {
        title: "Pasang Lowongan",
        url: "/dashboard/company/jobs/new",
        icon: Briefcase,
      },
      { title: "Kandidat", url: "/dashboard/company/candidates", icon: Users },
    ],
  },
  // ... role lain (pendidikan, admin, dll) biarkan sama ...
};

const PERSONAL_MENU = [
  {
    groupLabel: "Akun",
    items: [
      { title: "Pesan", url: "/pesan", icon: MessageSquare },
      { title: "Pengaturan", url: "/profil", icon: Settings },
    ],
  },
];

// --- MENU BARU: WORKSPACE MAGANG (Pengganti Learning Center) ---
const INTERNSHIP_WORKSPACE_MENU = {
  title: "Aktivitas Magang",
  icon: Briefcase, // Icon tas kerja
  items: [
    {
      title: "Dashboard Magang",
      url: "/aktivitas/dashboard",
      icon: LayoutDashboard,
    },
    { title: "Logbook Harian", url: "/aktivitas/logbook", icon: PenTool },
    { title: "Absensi Kehadiran", url: "/aktivitas/assessment", icon: Clock },
    { title: "Tugas & Materi", url: "/aktivitas/assessment", icon: BookMarked },
    {
      title: "Laporan Akhir",
      url: "/dashboard/activity/report",
      icon: FileText,
    },
  ],
};

export function AppSidebar({ ...props }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);

  // ==========================================
  // 2. KONFIGURASI SIMULASI
  // ==========================================

  // Ubah ke FALSE jika ingin melihat tampilan saat BELUM diterima magang
  // Ubah ke TRUE untuk melihat tampilan SUDAH diterima magang
  const SIMULASI_SUDAH_MAGANG = true;

  React.useEffect(() => {
    setIsMounted(true);
    const storedUser = auth.getUser();
    setUser(storedUser);
  }, []);

  const userRoles = React.useMemo(() => {
    if (!user || !Array.isArray(user.roles)) return [];
    return user.roles;
  }, [user]);

  const isMember = React.useMemo(
    () => userRoles.includes("member"),
    [userRoles]
  );

  // Gabungkan logika simulasi di sini
  const showInternshipMenu = isMember && SIMULASI_SUDAH_MAGANG;

  const generatedMenus = React.useMemo(() => {
    let finalMenus = [...COMMON_MENU];

    // Jika sudah magang, kita bisa HAPUS menu "Cari Lowongan" agar lebih fokus (Opsional)
    // Tapi di sini kita biarkan saja menumpuk agar Anda bisa lihat perbedaannya
    userRoles.forEach((role) => {
      if (ROLE_BASED_MENUS[role]) {
        finalMenus.push({
          groupLabel: ROLE_BASED_MENUS[role].groupLabel,
          items: ROLE_BASED_MENUS[role].items,
        });
      }
    });
    return [...finalMenus, ...PERSONAL_MENU];
  }, [userRoles]);

  const handleLogout = (e) => {
    e?.preventDefault();
    auth.logout();
    router.push("/");
  };

  const menuButtonClass = `
    font-medium transition-all duration-200 rounded-xl
    text-gray-600 hover:bg-orange-50 hover:text-[#F04E30]
    data-[active=true]:bg-gradient-to-r data-[active=true]:from-[#F04E30] data-[active=true]:to-[#F9A01B] 
    data-[active=true]:text-white data-[active=true]:shadow-md data-[active=true]:shadow-orange-500/25
    h-11 w-full justify-start px-3
    group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:mx-auto
  `;

  if (!isMounted) return null;
  if (!user)
    return <Sidebar collapsible="icon" {...props} className="bg-white" />;

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="bg-white dark:bg-gray-950 dark:border-gray-800"
    >
      {/* HEADER */}
      <SidebarHeader className="h-16 flex justify-center items-center bg-white dark:bg-gray-950 dark:border-gray-800">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="hover:bg-transparent active:bg-transparent"
            >
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/images/maganghub.png"
                  alt="Logo"
                  width={30}
                  height={30}
                  className="cursor-pointer"
                />
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 font-extrabold">
                  MagangHub
                </h4>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent className="bg-white dark:bg-gray-950 dark:border-gray-800">
        <ScrollArea className="h-full">
          {/* 1. MENU UMUM (Dashboard, Cari Lowongan, dll) */}
          {generatedMenus
            .filter((g) => g.items && g.items.length > 0)
            .map((group, index) => (
              <SidebarGroup
                key={`${group.groupLabel}-${index}`}
                className={group.groupLabel ? "py-2" : "py-0"}
              >
                {group.groupLabel && (
                  <SidebarGroupLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1 group-data-[collapsible=icon]:hidden">
                    {group.groupLabel}
                  </SidebarGroupLabel>
                )}
                <SidebarMenu className="gap-1.5 group-data-[collapsible=icon]:gap-2">
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.title}
                        isActive={pathname === item.url}
                        className={menuButtonClass}
                      >
                        <Link
                          href={item.url}
                          className="flex items-center gap-3"
                        >
                          <item.icon
                            className={`size-5 shrink-0 ${
                              pathname === item.url
                                ? "text-white"
                                : "text-gray-400 group-hover:text-[#F04E30]"
                            }`}
                          />
                          <span className="group-data-[collapsible=icon]:hidden flex-1 truncate font-medium">
                            {item.title}
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            ))}

          {/* 2. MENU KHUSUS MAGANG (Hanya muncul jika Simulasi TRUE) */}
          {showInternshipMenu && (
            <SidebarGroup className="py-2">
              <SidebarGroupLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1 group-data-[collapsible=icon]:hidden">
                Workspace Magang
              </SidebarGroupLabel>
              <SidebarMenu>
                {/* Collapsible Menu untuk Aktivitas */}
                <Collapsible
                  asChild
                  defaultOpen={true}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        tooltip={INTERNSHIP_WORKSPACE_MENU.title}
                        className={`${menuButtonClass} text-[#F04E30] bg-orange-50 hover:bg-orange-100`}
                      >
                        <INTERNSHIP_WORKSPACE_MENU.icon className="size-5 shrink-0" />
                        <span className="group-data-[collapsible=icon]:hidden truncate">
                          {INTERNSHIP_WORKSPACE_MENU.title}
                        </span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub className="border-l-orange-200 ml-5 group-data-[collapsible=icon]:hidden">
                        {INTERNSHIP_WORKSPACE_MENU.items.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === subItem.url}
                              className="rounded-lg hover:text-[#F04E30] hover:bg-orange-50/50 data-[active=true]:text-[#F04E30] data-[active=true]:font-semibold data-[active=true]:bg-orange-50"
                            >
                              <Link href={subItem.url}>
                                <subItem.icon className="size-4 mr-2 opacity-70" />
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              </SidebarMenu>
            </SidebarGroup>
          )}
        </ScrollArea>
      </SidebarContent>

      {/* FOOTER (Akun) */}
      <SidebarFooter className="p-2 h-20 border-t dark:border-gray-800 bg-white dark:bg-gray-950">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-orange-50 data-[state=open]:text-orange-600 hover:bg-gray-50 dark:hover:bg-black transition-colors rounded-xl border border-transparent"
                >
                  <Avatar className="h-8 w-8 rounded-full border border-gray-200">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="rounded-lg bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-bold">{user.name}</span>
                    <span className="truncate text-xs text-gray-500">
                      {user.email}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-60 rounded-xl shadow-lg border-gray-100 p-2"
                side="right"
                align="end"
                sideOffset={10}
              >
                {/* Isi Dropdown User sama seperti sebelumnya */}
                <DropdownMenuLabel className="p-0 font-normal mb-2">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8 rounded-full">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="rounded-lg bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold">
                        U
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-bold text-gray-900">
                        {user.name}
                      </span>
                      <span className="truncate text-xs text-gray-500">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-100" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer rounded-lg"
                >
                  <LogOut className="mr-2 size-4" />
                  Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
