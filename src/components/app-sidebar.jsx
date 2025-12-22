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
  MessageSquare,
  Settings,
  LogOut,
  ChevronRight,
  Briefcase,
  Users,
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
      {
        title: "Resume",
        icon: Briefcase,
        // Sub-menu items
        items: [
          { title: "Portofolio", url: "/resume/portofolio", icon: LayoutDashboard },
          // { title: "CV", url: "/resume/cv", icon: PenTool }
        ],
      },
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

const INTERNSHIP_WORKSPACE_MENU = {
  title: "Aktivitas Magang",
  icon: Briefcase,
  items: [
    { title: "Dashboard Magang", url: "/aktivitas/dashboard", icon: LayoutDashboard },
    { title: "Jurnal Harian", url: "/aktivitas/logbook", icon: PenTool },
    { title: "Absensi Kehadiran", url: "/aktivitas/absensi", icon: Clock },
    { title: "Tugas", url: "/aktivitas/tugas", icon: BookMarked },
  ],
};

export function AppSidebar({ ...props }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);

  // SIMULASI MAGANG (True = Tampilkan menu aktivitas)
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

  // --- FUNGSI RENDER ITEM YANG DIPERBAIKI ---
  const renderMenuItem = (item) => {
    // Gunakan 'url' atau 'href' (fallback agar tidak error jika data tercampur)
    const itemLink = item.url || item.href;
    const isActive = pathname === itemLink;
    
    // 1. Jika item punya Sub-Menu (Nested) seperti Resume
    if (item.items && item.items.length > 0) {
      return (
        <Collapsible key={item.title} asChild className="group/collapsible">
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton tooltip={item.title} className={menuButtonClass}>
                {item.icon && <item.icon className="size-5 shrink-0 text-gray-400 group-hover:text-[#F04E30]" />}
                <span className="group-data-[collapsible=icon]:hidden flex-1 truncate font-medium">{item.title}</span>
                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub className="border-l-orange-200 ml-5 group-data-[collapsible=icon]:hidden">
                {item.items.map((subItem) => {
                  const subLink = subItem.url || subItem.href;
                  return (
                    <SidebarMenuSubItem key={subItem.title}>
                      {/* PENTING: asChild wajib ada agar Link menggantikan Button, mencegah refresh */}
                      <SidebarMenuSubButton 
                        asChild 
                        isActive={pathname === subLink} 
                        className="rounded-lg hover:text-[#F04E30] hover:bg-orange-50/50 data-[active=true]:text-[#F04E30] data-[active=true]:font-semibold data-[active=true]:bg-orange-50 cursor-pointer"
                      >
                        <Link href={subLink || "#"}>
                          <span>{subItem.title}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  );
                })}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      );
    }

    // 2. Jika item menu Single Link
    return (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild tooltip={item.title} isActive={isActive} className={menuButtonClass}>
          <Link href={itemLink || "#"} className="flex items-center gap-3">
            {item.icon && <item.icon className={`size-5 shrink-0 ${isActive ? "text-white" : "text-gray-400 group-hover:text-[#F04E30]"}`} />}
            <span className="group-data-[collapsible=icon]:hidden flex-1 truncate font-medium">{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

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
  {group.items.map((item) => {
    const link = item.url || item.href;
    const isActive = pathname === link;

    // =========================
    // 1. MENU DENGAN SUBMENU
    // =========================
    if (item.items && item.items.length > 0) {
      return (
        <Collapsible key={item.title} asChild className="group/collapsible">
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton
                tooltip={item.title}
                className={menuButtonClass}
              >
                {item.icon && (
                  <item.icon className="size-5 shrink-0 text-gray-400 group-hover:text-[#F04E30]" />
                )}
                <span className="group-data-[collapsible=icon]:hidden flex-1 truncate font-medium">
                  {item.title}
                </span>
                <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            </CollapsibleTrigger>

            <CollapsibleContent>
              <SidebarMenuSub className="ml-5 border-l border-orange-200 group-data-[collapsible=icon]:hidden">
                {item.items.map((sub) => (
                  <SidebarMenuSubItem key={sub.title}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === sub.url}
                      className="rounded-lg hover:bg-orange-50 hover:text-[#F04E30]"
                    >
                      <Link href={sub.url}>
                        <span>{sub.title}</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      );
    }
    

    // =========================
    // 2. MENU LINK BIASA
    // =========================
    if (link) {
      return (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            asChild
            tooltip={item.title}
            isActive={isActive}
            className={menuButtonClass}
          >
            <Link href={link} className="flex items-center gap-3">
              {item.icon && (
                <item.icon
                  className={`size-5 shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 group-hover:text-[#F04E30]"
                  }`}
                />
              )}
              <span className="group-data-[collapsible=icon]:hidden flex-1 truncate font-medium">
                {item.title}
              </span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    }

    return null;
  })}
</SidebarMenu>

              </SidebarGroup>
            ))}

          {/* MENU WORKSPACE MAGANG */}
          {showInternshipMenu && (
            <SidebarGroup className="py-2 mt-2">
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
