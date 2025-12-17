"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image"; // Menggunakan next/image untuk optimasi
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

// --- KONFIGURASI MENU ---

const COMMON_MENU = [
  { items: [{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard }] },
];

const ROLE_BASED_MENUS = {
  member: {
    groupLabel: "Pencari Magang",
    items: [
      { title: "Lowongan", url: "/lowongan", icon: Search },
      { title: "Tempat Magang", url: "/tempat-magang", icon: Briefcase },
      { title: "Pendaftaran Saya", url: "/pendaftaran-saya", icon: FileText },
    ],
  },
  industri: {
    groupLabel: "Perusahaan / Industri",
    items: [
      { title: "Pasang Lowongan", url: "/dashboard/company/jobs/new", icon: Briefcase },
      { title: "Kandidat Pendaftar", url: "/dashboard/company/candidates", icon: Users },
      { title: "Profil Perusahaan", url: "/dashboard/company/profile", icon: Building2 },
    ],
  },
  pendidikan: {
    groupLabel: "Institusi Pendidikan",
    items: [
      { title: "Data Mahasiswa", url: "/dashboard/edu/students", icon: GraduationCap },
      { title: "MoU & Kerjasama", url: "/dashboard/edu/partnerships", icon: FileText },
      { title: "Laporan Magang", url: "/dashboard/edu/reports", icon: BarChart3 },
    ],
  },
  admin: {
    groupLabel: "Administrator",
    items: [
      { title: "Manajemen User", url: "/dashboard/admin/users", icon: ShieldCheck },
      { title: "Verifikasi Akun", url: "/dashboard/admin/verification", icon: User },
      { title: "Log Sistem", url: "/dashboard/admin/logs", icon: FileText },
    ],
  },
  billing: {
    groupLabel: "Keuangan & Billing",
    items: [
      { title: "Invoice & Tagihan", url: "/dashboard/billing/invoices", icon: CreditCard },
      { title: "Langganan", url: "/dashboard/billing/plans", icon: FileText },
      { title: "Riwayat Transaksi", url: "/dashboard/billing/history", icon: BarChart3 },
    ],
  },
  support: {
    groupLabel: "Support Center",
    items: [
      { title: "Tiket Bantuan", url: "/dashboard/support/tickets", icon: LifeBuoy },
      { title: "Kelola FAQ", url: "/dashboard/support/faq", icon: MessageSquare },
    ],
  },
};

const PERSONAL_MENU = [
  {
    groupLabel: "Akun Saya",
    items: [
      { title: "Pesan", url: "/pesan", icon: MessageSquare, badge: true },
      { title: "Pengaturan", url: "/profil", icon: Settings },
    ],
  },
];

const DEV_MENU = {
  title: "Learning Center",
  icon: BookOpen,
  items: [
    { title: "Materi Belajar", url: "/dashboard/learning/materials", icon: BookOpen },
    { title: "Assessment", url: "/dashboard/assessment", icon: ClipboardList },
    { title: "Event & Webinar", url: "/dashboard/events", icon: Calendar },
  ],
};

export function AppSidebar({ ...props }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    const storedUser = auth.getUser();
    setUser(storedUser);
  }, []);

  const userRoles = React.useMemo(() => {
    if (!user || !Array.isArray(user.roles)) return [];
    return user.roles;
  }, [user]);

  const isMember = React.useMemo(() => userRoles.includes("member"), [userRoles]);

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

  if (!isMounted) return null;
  if (!user) return <Sidebar collapsible="icon" {...props} className="bg-white" />;

  return (
    <Sidebar collapsible="icon" {...props} className="bg-white dark:bg-gray-950 dark:border-gray-800">
      
      {/* HEADER SIDEBAR */}
      <SidebarHeader className="h-16 flex justify-center items-center bg-white dark:bg-gray-950 dark:border-gray-800">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="hover:bg-transparent active:bg-transparent">
              {/* Logo Icon (Collapsed) */}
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

      {/* SIDEBAR CONTENT */}
      <SidebarContent className="bg-white dark:bg-gray-950 dark:border-gray-800">
        <ScrollArea className="h-full">
          {generatedMenus.filter((g) => g.items && g.items.length > 0).map((group, index) => (
            <SidebarGroup key={`${group.groupLabel}-${index}`} className={group.groupLabel ? "py-2" : "py-0"}>
              {group.groupLabel && (
                <SidebarGroupLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1 group-data-[collapsible=icon]:hidden">
                  {group.groupLabel}
                </SidebarGroupLabel>
              )}
              <SidebarMenu className="gap-1.5 group-data-[collapsible=icon]:gap-2">
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild tooltip={item.title} isActive={pathname === item.url} className={menuButtonClass}>
                      <Link href={item.url} className="flex items-center gap-3">
                        <item.icon className={`size-5 shrink-0 ${pathname === item.url ? "text-white" : "text-gray-400 group-hover:text-[#F04E30]"}`} />
                        <span className="group-data-[collapsible=icon]:hidden flex-1 truncate font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}

          {isMember && (
            <SidebarGroup className="py-2">
              <SidebarGroupLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1 group-data-[collapsible=icon]:hidden">Pengembangan</SidebarGroupLabel>
              <SidebarMenu>
                <Collapsible asChild defaultOpen={false} className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip={DEV_MENU.title} className={`${menuButtonClass} data-[state=open]:text-[#F04E30] data-[state=open]:bg-orange-50`}>
                        <DEV_MENU.icon className="size-5 shrink-0" />
                        <span className="group-data-[collapsible=icon]:hidden truncate">{DEV_MENU.title}</span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub className="border-l-orange-200 ml-5 group-data-[collapsible=icon]:hidden">
                        {DEV_MENU.items.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild isActive={pathname === subItem.url} className="rounded-lg hover:text-[#F04E30] hover:bg-orange-50/50 data-[active=true]:text-[#F04E30] data-[active=true]:font-semibold data-[active=true]:bg-orange-50">
                              <Link href={subItem.url}><span>{subItem.title}</span></Link>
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

      {/* FOOTER (PROFIL & DROPDOWN) */}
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
                    <span className="truncate text-xs text-gray-500">{user.email}</span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-60 rounded-xl shadow-lg border-gray-100 p-2"
                side="right" // Dropdown muncul di sebelah kanan sidebar
                align="end"
                sideOffset={10}
              >
                <DropdownMenuLabel className="p-0 font-normal mb-2">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8 rounded-full">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="rounded-lg bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold">
                         {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-bold text-gray-900">{user.name}</span>
                      <span className="truncate text-xs text-gray-500">{user.email}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                
                <DropdownMenuSeparator className="bg-gray-100" />
                
                <DropdownMenuGroup>
                  <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-orange-50 focus:text-orange-600">
                    <BadgeCheck className="mr-2 size-4" />
                    Status Akun
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-orange-50 focus:text-orange-600">
                    <CreditCard className="mr-2 size-4" />
                    Langganan
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-orange-50 focus:text-orange-600">
                    <Settings className="mr-2 size-4" />
                    Pengaturan
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                
                <DropdownMenuSeparator className="bg-gray-100" />
                
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer rounded-lg">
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