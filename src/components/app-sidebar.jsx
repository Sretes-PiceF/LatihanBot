"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth"; // GANTI import currentUser dengan auth

import {
  LayoutDashboard,
  Search,
  FileText,
  User,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  // Icons Tambahan
  BookOpen,
  ClipboardList,
  Calendar,
  ChevronRight,
  // Icons per Role
  Building2,
  GraduationCap,
  ShieldCheck,
  Users,
  CreditCard,
  LifeBuoy,
  BarChart3,
  Briefcase,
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
  SidebarSeparator,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// --- KONFIGURASI MENU ---

const COMMON_MENU = [
  {
    items: [{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard }],
  },
];

const ROLE_BASED_MENUS = {
  member: {
    groupLabel: "Pencari Magang",
    items: [
      { title: "Lowongan", url: "/lowongan", icon: Search },
      { title: "Perusahaan", url: "/perusahaan", icon: Briefcase },
      {
        title: "Pendaftaran Saya",
        url: "/dashboard/applications",
        icon: FileText,
      },
    ],
  },
  industri: {
    groupLabel: "Perusahaan / Industri",
    items: [
      {
        title: "Pasang Lowongan",
        url: "/dashboard/company/jobs/new",
        icon: Briefcase,
      },
      {
        title: "Kandidat Pendaftar",
        url: "/dashboard/company/candidates",
        icon: Users,
      },
      {
        title: "Profil Perusahaan",
        url: "/dashboard/company/profile",
        icon: Building2,
      },
    ],
  },
  pendidikan: {
    groupLabel: "Institusi Pendidikan",
    items: [
      {
        title: "Data Mahasiswa",
        url: "/dashboard/edu/students",
        icon: GraduationCap,
      },
      {
        title: "MoU & Kerjasama",
        url: "/dashboard/edu/partnerships",
        icon: FileText,
      },
      {
        title: "Laporan Magang",
        url: "/dashboard/edu/reports",
        icon: BarChart3,
      },
    ],
  },
  admin: {
    groupLabel: "Administrator",
    items: [
      {
        title: "Manajemen User",
        url: "/dashboard/admin/users",
        icon: ShieldCheck,
      },
      {
        title: "Verifikasi Akun",
        url: "/dashboard/admin/verification",
        icon: User,
      },
      { title: "Log Sistem", url: "/dashboard/admin/logs", icon: FileText },
    ],
  },
  billing: {
    groupLabel: "Keuangan & Billing",
    items: [
      {
        title: "Invoice & Tagihan",
        url: "/dashboard/billing/invoices",
        icon: CreditCard,
      },
      { title: "Langganan", url: "/dashboard/billing/plans", icon: FileText },
      {
        title: "Riwayat Transaksi",
        url: "/dashboard/billing/history",
        icon: BarChart3,
      },
    ],
  },
  support: {
    groupLabel: "Support Center",
    items: [
      {
        title: "Tiket Bantuan",
        url: "/dashboard/support/tickets",
        icon: LifeBuoy,
      },
      {
        title: "Kelola FAQ",
        url: "/dashboard/support/faq",
        icon: MessageSquare,
      },
    ],
  },
};

const PERSONAL_MENU = [
  {
    groupLabel: "Akun Saya",
    items: [
      {
        title: "Pesan",
        url: "/dashboard/messages",
        icon: MessageSquare,
        badge: true,
      },
      { title: "Pengaturan", url: "/dashboard/settings", icon: Settings },
    ],
  },
];

// Menu Khusus Member (Learning Center)
const DEV_MENU = {
  title: "Learning Center",
  icon: BookOpen,
  items: [
    {
      title: "Materi Belajar",
      url: "/dashboard/learning/materials",
      icon: BookOpen,
    },
    { title: "Assessment", url: "/dashboard/assessment", icon: ClipboardList },
    { title: "Event & Webinar", url: "/dashboard/events", icon: Calendar },
  ],
};

export function AppSidebar({ ...props }) {
  const pathname = usePathname();
  const router = useRouter();

  // STATE untuk User
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);

  // 1. Ambil User dari LocalStorage saat component mount
  React.useEffect(() => {
    setIsMounted(true);
    const storedUser = auth.getUser();
    setUser(storedUser);
  }, []);

  // --- 1. LOGIKA EXTRAK ROLE (Diupdate menggunakan State) ---
  const userRoles = React.useMemo(() => {
    if (!user) return []; // Handle jika belum load

    if (user.role && Array.isArray(user.role)) {
      return user.role;
    }
    if (user.role && typeof user.role === "string") {
      return [user.role];
    }
    return [];
  }, [user]);

  // --- 2. CEK APAKAH USER PUNYA ROLE MEMBER ---
  const isMember = React.useMemo(() => {
    return userRoles.some(
      (role) => typeof role === "string" && role.toLowerCase() === "member"
    );
  }, [userRoles]);

  // --- 3. LOGIKA GENERATE MENU REGULER ---
  const generatedMenus = React.useMemo(() => {
    let finalMenus = [...COMMON_MENU];

    userRoles.forEach((roleStr) => {
      if (typeof roleStr === "string") {
        const key = roleStr.toLowerCase();
        if (ROLE_BASED_MENUS[key]) {
          finalMenus.push({
            groupLabel: ROLE_BASED_MENUS[key].groupLabel,
            items: ROLE_BASED_MENUS[key].items,
          });
        }
      }
    });

    finalMenus = [...finalMenus, ...PERSONAL_MENU];
    return finalMenus;
  }, [userRoles]);

  // Handle Logout
  const handleLogout = (e) => {
    e.preventDefault();
    auth.logout();
    router.push("/");
  };

  const menuButtonClass = `
    font-medium transition-all duration-200 rounded-xl
    text-gray-600 hover:bg-orange-50 hover:text-[#F04E30]
    data-[active=true]:bg-gradient-to-r data-[active=true]:from-[#F04E30] data-[active=true]:to-[#F9A01B] 
    data-[active=true]:text-white data-[active=true]:shadow-md data-[active=true]:shadow-orange-500/25
    h-11 w-full justify-start px-3
    group-data-[collapsible=icon]:!p-0
    group-data-[collapsible=icon]:justify-center 
    group-data-[collapsible=icon]:mx-auto
  `;

  // Cegah render sebelum client siap (Fix Hydration Error)
  if (!isMounted) return null;

  // Render dummy kosong atau skeleton jika user null (untuk menghindari crash)
  if (!user)
    return (
      <Sidebar
        collapsible="icon"
        {...props}
        className="border-r border-gray-100 bg-white"
      />
    );

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="border-r border-gray-100 bg-white overflow-hidden"
    >
      {/* HEADER */}
      <SidebarHeader className="pt-6 pb-2 px-3 group-data-[collapsible=icon]:px-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <div
              className={`
                flex items-center gap-3 px-2 py-2 rounded-xl border border-gray-100 bg-gray-50/50 
                transition-all duration-300
                group-data-[collapsible=icon]:justify-center 
                group-data-[collapsible=icon]:bg-transparent 
                group-data-[collapsible=icon]:border-transparent
                group-data-[collapsible=icon]:p-0
                group-data-[collapsible=icon]:h-5
            `}
            >
              <Avatar className="h-10 w-10 rounded-full border-2 border-white shadow-sm shrink-0 cursor-pointer">
                {/* Fallback image */}
                <AvatarImage
                  src={user.avatar || "/images/avatar-placeholder.png"}
                  alt={user.name}
                />
                <AvatarFallback className="rounded-lg bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold">
                  {user.name ? user.name.charAt(0) : "U"}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-bold text-gray-900">
                  {user.name}
                </span>
                <span className="truncate text-xs text-gray-500 capitalize">
                  {userRoles.join(" & ")}
                </span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarSeparator className="my-2 opacity-50 w-[90%] mx-auto" />

      {/* CONTENT */}
      <SidebarContent className="p-0 overflow-x-hidden">
        <ScrollArea className="h-full px-3 group-data-[collapsible=icon]:px-1">
          {/* MENU REGULER */}
          {generatedMenus
            .filter((group) => group.items && group.items.length > 0) // ⬅️ Filter dulu
            .map((group, index) => (
              <SidebarGroup
                key={`${group.groupLabel}-${index}`}
                className={group.groupLabel ? "py-2" : "py-0"} // ⬅️ Hilangkan padding jika tanpa label
              >
                {group.groupLabel && (
                  <SidebarGroupLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1 group-data-[collapsible=icon]:hidden">
                    {group.groupLabel}
                  </SidebarGroupLabel>
                )}

                <SidebarMenu className="gap-1.5 group-data-[collapsible=icon]:gap-2">
                  {group.items.map((item) => {
                    const isActive = pathname === item.url;
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          tooltip={item.title}
                          isActive={isActive}
                          className={menuButtonClass}
                        >
                          <Link
                            href={item.url}
                            className="flex items-center gap-3"
                          >
                            <item.icon
                              className={`size-5 shrink-0 transition-colors ${
                                isActive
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
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            ))}

          {/* MENU KHUSUS MEMBER (Learning Center) */}
          {isMember && (
            <SidebarGroup className="py-2 group-data-[collapsible=icon]:py-1">
              <SidebarGroupLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1 group-data-[collapsible=icon]:hidden">
                Pengembangan
              </SidebarGroupLabel>
              <SidebarMenu>
                <Collapsible
                  asChild
                  defaultOpen={false}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        tooltip={DEV_MENU.title}
                        className={`
                                ${menuButtonClass}
                                data-[state=open]:text-[#F04E30] data-[state=open]:bg-orange-50
                            `}
                      >
                        <DEV_MENU.icon className="size-5 shrink-0 transition-colors" />
                        <span className="group-data-[collapsible=icon]:hidden truncate">
                          {DEV_MENU.title}
                        </span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <SidebarMenuSub className="border-l-orange-200 ml-5 group-data-[collapsible=icon]:hidden">
                        {DEV_MENU.items.map((subItem) => {
                          const isSubActive = pathname === subItem.url;
                          return (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={isSubActive}
                                className={`
                                        rounded-lg hover:text-[#F04E30] hover:bg-orange-50/50 
                                        data-[active=true]:text-[#F04E30] data-[active=true]:font-semibold data-[active=true]:bg-orange-50
                                    `}
                              >
                                <Link href={subItem.url}>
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
              </SidebarMenu>
            </SidebarGroup>
          )}
        </ScrollArea>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter className="p-3 mt-auto group-data-[collapsible=icon]:p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout} // Tambahkan Handler Logout
              size="lg"
              className={`
                rounded-xl border border-red-100 bg-red-50/50 
                hover:bg-red-500 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 
                transition-all duration-300 group/logout cursor-pointer
                group-data-[collapsible=icon]:justify-center
                h-auto py-3 w-full
              `}
            >
              <div className="flex items-center gap-3 w-full">
                {" "}
                {/* Wrap in div to mimic Link behavior */}
                <div className="flex items-center justify-center size-8 shrink-0 rounded-lg bg-white text-red-500 shadow-sm group-hover/logout:bg-white/20 group-hover/logout:text-white transition-colors">
                  <LogOut className="size-4" />
                </div>
                <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                  <span className="truncate font-bold text-red-600 group-hover/logout:text-white transition-colors">
                    Logout
                  </span>
                </div>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
