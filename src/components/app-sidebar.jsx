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
  Briefcase,
  Users,
  Building2,
  Check,
  Plus,
  ClipboardList,
  Building,
  User as UserIcon,
  ShieldCheck,
  CreditCard,
  UserCog,
  Globe,
  ShieldAlert,
  Database,
  History,
  UserCheck,
  HeartHandshake,
  ReceiptText,
  Wallet,
  BarChart3,
  HelpCircle,
  HardDrive,
  ChevronsUpDown,
  Bell,
  Shield,
  Target,
  BookOpen,
  Layers,
  GraduationCap,
  School,
  FileSignature,
  ClipboardCheck,
  Presentation,
  InboxIcon,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

// ==========================================
// 1. MENU GLOBAL (ADMIN PLATFORM)
// ==========================================
const GLOBAL_MENU = {
  admin: [
    {
      groupLabel: "Platform Management",
      items: [
        { title: "Statistik Global", url: "/admin/dashboard", icon: Globe },
        { title: "Daftar Pengguna", url: "/admin/users", icon: Users },
        {
          title: "Verifikasi Institusi",
          url: "/admin/verify",
          icon: UserCheck,
        },
      ],
    },
    {
      groupLabel: "System",
      items: [
        { title: "Database", url: "/admin/db", icon: Database },
        { title: "Security", url: "/admin/security", icon: Shield },
      ],
    },
  ],
  support: [
    {
      groupLabel: "Support",
      items: [
        { title: "Tiket Aktif", url: "/support/tickets", icon: HeartHandshake },
        { title: "Knowledge Base", url: "/support/kb", icon: BookOpen },
      ],
    },
  ],
  billing: [
    {
      groupLabel: "Revenue",
      items: [
        { title: "Transaksi", url: "/billing/transactions", icon: ReceiptText },
        { title: "Analitik", url: "/billing/analytics", icon: BarChart3 },
      ],
    },
  ],
};

// ==========================================
// 2. MENU ORGANISASI (DINAMIS BY TYPE & ROLE)
// ==========================================
const ORG_MENUS = {
  // --- TYPE: INDUSTRY (Perusahaan) ---
  industry: {
    owner: [
      {
        groupLabel: "Industri",
        items: [
          { title: "Dashboard", url: "/industri/dashboard", icon: LayoutDashboard },
          { title: "Lowongan", url: "/industri/lowongan", icon: Briefcase },
          { title: "Seleksi Kandidat", url: "/industri/pelamar", icon: UserCheck },
        ],
      },
      {
        groupLabel: "Manajemen",
        items: [
          { title: "Kelola Tim", url: "/org/team", icon: ShieldCheck },
          { title: "Billing", url: "/org/billing", icon: CreditCard },
        ],
      },
      {
        groupLabel: "Aktivitas",
        items: [
          { title: "Pesan", url: "/pesan", icon: MessageSquare },
          { title: "Kotak Masuk", url: "/kotak-masuk", icon: InboxIcon },
        ],
      },
    ],
    manager: [
      {
        groupLabel: "Operational",
        items: [
          { title: "Dashboard", url: "/org/dashboard", icon: LayoutDashboard },
          { title: "Project Board", url: "/org/projects", icon: Target },
          { title: "Persetujuan", url: "/org/approvals", icon: Check },
        ],
      },
    ],
    staff: [
      {
        groupLabel: "Staff Area",
        items: [
          { title: "Data Magang", url: "/org/interns", icon: Users },
          { title: "Review Logbook", url: "/org/reviews", icon: ClipboardList },
        ],
      },
    ],
    member: [
      // Anak Magang
      {
        groupLabel: "Intern Workspace",
        items: [
          {
            title: "My Dashboard",
            url: "/org/dashboard",
            icon: LayoutDashboard,
          },
          { title: "Logbook Harian", url: "/org/logbook", icon: FileSignature },
          { title: "Tugas Saya", url: "/org/tasks", icon: ClipboardCheck },
        ],
      },
    ],
  },

  // --- TYPE: EDUCATION (Sekolah/Kampus) ---
  education: {
    owner: [
      {
        groupLabel: "Instansi Pendidikan",
        items: [
          { title: "Dashboard", url: "/org/dashboard", icon: School },
          { title: "Data Pelajar", url: "/org/students", icon: Users },
          { title: "Mitra Industri", url: "/org/partners", icon: Building2 },
        ],
      },
    ],
    manager: [
      // Kaprodi / Koordinator
      {
        groupLabel: "Academic",
        items: [
          { title: "Plotting Dosen", url: "/org/mentors", icon: UserCog },
          { title: "Monitoring", url: "/org/monitoring", icon: Target },
        ],
      },
    ],
    staff: [
      {
        groupLabel: "Admin",
        items: [
          { title: "Surat Pengantar", url: "/org/letters", icon: FileText },
          { title: "Validasi Nilai", url: "/org/grades", icon: BarChart3 },
        ],
      },
    ],
    member: [
      // Mahasiswa
      {
        groupLabel: "Student Area",
        items: [
          { title: "Status Magang", url: "/org/status", icon: GraduationCap },
          { title: "Bimbingan", url: "/org/mentoring", icon: Presentation },
          { title: "Upload Laporan", url: "/org/reports", icon: HardDrive },
        ],
      },
    ],
  },

  // --- TYPE: OTHERS (NGO / Government / Umum) ---
  other: {
    owner: [
      {
        groupLabel: "Organization",
        items: [
          { title: "Dashboard", url: "/industri/dashboard", icon: LayoutDashboard },
          { title: "Program", url: "/industri/programs", icon: Layers },
          { title: "Anggota", url: "/industri/members", icon: Users },
        ],
      },
    ],
    member: [
      {
        groupLabel: "Workspace",
        items: [
          { title: "Tugas", url: "/org/tasks", icon: Check },
          { title: "Diskusi", url: "/org/chat", icon: MessageSquare },
        ],
      },
    ],
  },
};

// ==========================================
// 3. MENU PERSONAL (MEMBER BIASA)
// ==========================================
const PERSONAL_MENU = [
  {
    groupLabel: "Eksplorasi",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { title: "Lowongan", url: "/lowongan", icon: Search },
      { title: "Tempat Magang", url: "/tempat-magang", icon: Building2 },
      {
        title: "Instansi Pendidikan",
        url: "/instansi-pendidikan",
        icon: School,
      },
      { title: "Anggota", url: "/anggota", icon: Users },
      { title: "Blog", url: "/blog", icon: BookOpen },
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
      { title: "Pengaturan Akun", url: "/profil/pengaturan", icon: Settings },
    ],
  },
];

export function AppSidebar({
  isOrgMode,
  setIsOrgMode,
  activeOrg,
  setActiveOrg,
  ...props
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);
  const [viewMode, setViewMode] = React.useState("personal");

  React.useEffect(() => {
    setIsMounted(true);
    const userData = auth.getUser();
    setUser(userData);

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

  // LOGIK PENENTUAN MENU BERDASARKAN TYPE & ROLE
  const currentMenus = React.useMemo(() => {
    // 1. Mode Global
    if (viewMode === "global") {
      return GLOBAL_MENU[user?.role] || GLOBAL_MENU.support;
    }

    // 2. Mode Organisasi
    if (viewMode === "org" && activeOrg) {
      const type = activeOrg.type?.toLowerCase() || "other";
      const role = activeOrg.role?.toLowerCase() || "member";

      // Ambil menu dari map ORG_MENUS
      const typedMenus = ORG_MENUS[type] || ORG_MENUS.other;
      const roleMenus = typedMenus[role] || typedMenus.member || [];

      // Gabungkan dengan menu setting standar organisasi
      return [
        ...roleMenus,
        {
          groupLabel: "Pengaturan",
          items: [
            { title: "Profil Institusi", url: "/org/settings", icon: Building },
            { title: "Pusat Bantuan", url: "/org/help", icon: HelpCircle },
          ],
        },
      ];
    }

    // 3. Mode Personal
    return PERSONAL_MENU;
  }, [viewMode, user, activeOrg]);

  const handleSwitchMode = (mode, orgData = null) => {
    setViewMode(mode);
    localStorage.setItem("maganghub_view_mode", mode);

    if (mode === "org" && orgData) {
      setIsOrgMode(true);
      setActiveOrg(orgData);
      localStorage.setItem("maganghub_active_org", JSON.stringify(orgData));
      router.push("/industri/dashboard");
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
    data-[active=true]:text-white data-[active=true]:shadow-md data-[active=true]:shadow-orange-500/25 h-9 px-3
  `;

  if (!isMounted || !user)
    return (
      <Sidebar
        collapsible="icon"
        {...props}
        className="bg-white dark:bg-black"
      />
    );

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="bg-white dark:bg-black border-r dark:border-neutral-800"
    >
      <SidebarHeader className="h-16 border-b dark:border-neutral-800 bg-white dark:bg-black">
        <SidebarMenu>
          <SidebarMenuItem>
            <Popover>
              <PopoverTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="group rounded-xl hover:bg-orange-50 dark:hover:bg-neutral-900 transition-all border dark:border-neutral-800"
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="text-orange-600 dark:text-orange-400 shrink-0">
                      {viewMode === "global" ? (
                        <ShieldAlert size={20} />
                      ) : viewMode === "org" ? (
                        <Building2 size={20} />
                      ) : (
                        <Image
                          src="/images/maganghublogo.png"
                          width={40}
                          height={40}
                          alt="Logo"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left group-data-[collapsible=icon]:hidden">
                      <p className="truncate font-semibold text-sm text-gray-900 dark:text-white">
                        {viewMode === "global"
                          ? "Platform Control"
                          : viewMode === "org"
                          ? activeOrg?.name
                          : user?.name || "User"}
                      </p>
                      <p className="truncate text-[10px] text-gray-400 dark:text-gray-500 tracking-widest">
                        {viewMode === "global"
                          ? user?.role
                          : viewMode === "org"
                          ? `${activeOrg?.type} • ${activeOrg?.role}`
                          : user?.email || "Personal Member"}
                      </p>
                    </div>
                    <ChevronsUpDown className="size-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                  </div>
                </SidebarMenuButton>
              </PopoverTrigger>
              <PopoverContent
                side="right"
                align="start"
                className="w-80 p-4 ml-2 rounded-2xl border bg-white shadow-xl dark:bg-neutral-950 dark:border-neutral-800"
              >
                <div className="space-y-2">
                  <h3 className="px-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                    MEMBER
                  </h3>

                  {/* Switch to Global */}
                  {["admin", "support", "billing"].includes(user?.role) && (
                    <button
                      onClick={() => handleSwitchMode("global")}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 transition ${
                        viewMode === "global"
                          ? "bg-orange-50 dark:bg-orange-950/30"
                          : "hover:bg-gray-50 dark:hover:bg-neutral-900"
                      }`}
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/40">
                        <Shield size={16} />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold">Global Panel</p>
                      </div>
                      {viewMode === "global" && (
                        <Check size={16} className="text-orange-500" />
                      )}
                    </button>
                  )}

                  {/* Switch to Personal */}
                  <button
                    onClick={() => handleSwitchMode("personal")}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 transition ${
                      viewMode === "personal"
                        ? "bg-orange-50 dark:bg-orange-950/30"
                        : "hover:bg-gray-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40">
                      <UserIcon size={16} />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="truncate text-sm font-medium">
                        {user.name}
                      </p>
                      {/* <p className="truncate text-[10px] text-gray-400">
                        {user.email || "Personal Member"}
                      </p> */}
                    </div>

                    {viewMode === "personal" && (
                      <Check size={16} className="text-orange-500" />
                    )}
                  </button>

                  <p className="mt-4 px-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                    ORGANISASI
                  </p>
                  <div className="max-h-48 space-y-1 overflow-y-auto pr-1">
                    {user?.organizations?.map((org) => (
                      <button
                        key={org.id}
                        onClick={() => handleSwitchMode("org", org)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 transition ${
                          viewMode === "org" && activeOrg?.id === org.id
                            ? "bg-orange-50 dark:bg-orange-950/30"
                            : "hover:bg-gray-50 dark:hover:bg-neutral-900"
                        }`}
                      >
                        <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gray-100 text-gray-500 dark:bg-neutral-800">
                          <Building size={16} />
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                          <p className="truncate text-sm font-medium">
                            {org.name}
                          </p>
                          <p className="truncate text-[10px] text-gray-400 uppercase">
                            {org.type} • {org.role}
                          </p>
                        </div>
                        {viewMode === "org" && activeOrg?.id === org.id && (
                          <Check size={16} className="text-orange-500" />
                        )}
                      </button>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    className="mt-3 w-full gap-2 rounded-xl border border-dashed text-xs text-gray-500 hover:bg-gray-50 dark:hover:bg-neutral-900"
                  >
                    <Plus size={14} /> Daftar Organisasi Baru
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
              <SidebarGroupLabel className="px-4 text-[10px] font-bold uppercase text-gray-400 dark:text-orange-400 group-data-[collapsible=icon]:hidden tracking-widest">
                {group.groupLabel}
              </SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      tooltip={item.title}
                      className={menuButtonClass}
                    >
                      <Link href={item.url}>
                        {item.icon && (
                          <item.icon className="size-5 shrink-0 dark:text-white" />
                        )}
                        <span className="group-data-[collapsible=icon]:hidden dark:text-white">
                          {item.title}
                        </span>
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
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 dark:bg-neutral-800 shrink-0">
            <Image
              src="/images/maganghublogo.png"
              width={20}
              height={20}
              alt="MagangHub"
            />
          </div>
          <div className="flex-1 overflow-hidden group-data-[collapsible=icon]:hidden">
            <p className="truncate font-bold text-sm bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              MagangHub
            </p>
            <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-gray-400">
              Platform Magang
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
