"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/auth";
import { useLang } from "@/components/LanguageProvider";

// ... (Import icons tetap sama seperti kode Anda)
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
  X,
  BookMarked,
  Bookmark,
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
import { ROUTE } from "@/lib/i18n-routes";

// Helper untuk slug
const generateSlug = (text) => {
  if (!text) return "user";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Hapus karakter non-alphanumeric
    .replace(/[\s_-]+/g, "-") // Ganti spasi/underscore jadi hyphen
    .replace(/^-+|-+$/g, ""); // Hapus hyphen di awal/akhir
};

const sentenceCase = (text) => {
  if (!text) return "";
  return text.toLowerCase().replace(/^\w/, (char) => char.toUpperCase());
};

// Menu Global & Org tetap di luar karena statis/tergantung role saja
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

const ORG_MENUS = {
  industry: {
    owner: [
      {
        groupLabel: "Industri",
        items: [
          {
            title: "Dashboard",
            url: "/industri/dashboard",
            icon: LayoutDashboard,
          },
          { title: "Lowongan", url: "/industri/lowongan", icon: Briefcase },
          {
            title: "Seleksi Kandidat",
            url: "/industri/pelamar",
            icon: UserCheck,
          },
          { title: "Pesan", url: "/pesan", icon: MessageSquare },
          { title: "Surat", url: "/surat", icon: InboxIcon },
        ],
      },
      {
        groupLabel: "Manajemen",
        items: [
          {
            title: "Kelola Anggota",
            url: "/industri/anggota",
            icon: ShieldCheck,
          },
          { title: "Billing", url: "/org/billing", icon: CreditCard },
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
  other: {
    owner: [
      {
        groupLabel: "Organization",
        items: [
          {
            title: "Dashboard",
            url: "/industri/dashboard",
            icon: LayoutDashboard,
          },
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

export function AppSidebar({
  isOrgMode,
  setIsOrgMode,
  activeOrg,
  setActiveOrg,
  ...props
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useLang();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);
  const [viewMode, setViewMode] = React.useState("personal");
  const [avatarUrl, setAvatarUrl] = React.useState(null);
  const [userOrganizations, setUserOrganizations] = React.useState([]);

  const getInitial = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  React.useEffect(() => {
    setIsMounted(true);
    const fetchData = async () => {
      try {
        const session = localStorage.getItem("session_user");
        if (session) {
          const sessionUser = JSON.parse(session);
          const [userRes, orgRes] = await Promise.all([
            fetch(`/${locale}/api/users`),
            fetch(`/${locale}/api/organization`),
          ]);

          if (userRes.ok && orgRes.ok) {
            const usersJson = await userRes.json();
            const orgsJson = await orgRes.json();
            const usersArray = usersJson.data || usersJson;
            const allOrgsArray = orgsJson.data || orgsJson;

            const foundUser = usersArray.find((u) => u.id === sessionUser.id);

            if (foundUser) {
              setUser(foundUser);
              if (foundUser.avatar) setAvatarUrl(foundUser.avatar);

              const mergedOrgs = (foundUser.organizations || [])
                .map((rel) => {
                  const orgDetail = allOrgsArray.find(
                    (o) => o.id === rel.organizationId
                  );
                  return {
                    ...orgDetail,
                    role: rel.role,
                    type: orgDetail?.status,
                    organizationId: rel.organizationId,
                  };
                })
                .filter((org) => org.id);

              setUserOrganizations(mergedOrgs);

              const savedOrg = localStorage.getItem("maganghub_active_org");
              const savedMode = localStorage.getItem("maganghub_view_mode");

              if (savedOrg && savedMode === "org") {
                const parsedSaved = JSON.parse(savedOrg);
                const currentActive = mergedOrgs.find(
                  (o) =>
                    o.organizationId ===
                    (parsedSaved.organizationId || parsedSaved.id)
                );
                if (currentActive) setActiveOrg(currentActive);
              }
            }
          }
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchData();

    const savedMode = localStorage.getItem("maganghub_view_mode");
    if (savedMode) {
      setViewMode(savedMode);
      setIsOrgMode(savedMode === "org");
    }
  }, [setIsOrgMode, setActiveOrg]);

  // LOGIKA MENU DINAMIS
  const currentMenus = React.useMemo(() => {
    if (viewMode === "global") {
      return GLOBAL_MENU[user?.role] || GLOBAL_MENU.support || [];
    }

    if (viewMode === "org" && activeOrg) {
      const type = activeOrg.type?.toLowerCase() || "other";
      const role = activeOrg.role?.toLowerCase() || "owner";
      const typedMenus = ORG_MENUS[type] || ORG_MENUS.other;
      const roleMenus = typedMenus[role] || typedMenus.member || [];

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

    // DINAMIS: Generate URL Profil & CV berdasarkan data user
    const userSlug = generateSlug(user?.name);
    const userId = user?.id || "";
    const profileDynamicUrl = `/anggota/${userSlug}/${userId}`;

    return [
      {
        groupLabel: "Utama",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
        ],
      },
      {
        groupLabel: "Member",
        items: [
          { title: "Pengajuan Saya", url: "/pendaftaran-saya", icon: FileText },
          { title: "Pesan", url: "/pesan", icon: MessageSquare },
          { title: "Profil & CV", url: profileDynamicUrl, icon: UserCog },
          {
            title: "Pengaturan Akun",
            url: "/profil/pengaturan",
            icon: Settings,
          },
        ],
      },
      {
        groupLabel: "Eksplorasi",
        items: [
          { title: "Lowongan", url: "/lowongan", icon: Search },
          { title: "Tempat Magang", url: "/tempat-magang", icon: Building2 },
          {
            title: "Instansi Pendidikan",
            url: "/instansi-pendidikan",
            icon: School,
          },
          { title: "Anggota", url: "/anggota", icon: Users },
          { title: "Blog", url: "/blog", icon: BookOpen },
          { title: "Favorit", url: "/favorit", icon: Bookmark },
        ],
      },
    ];
  }, [viewMode, user, activeOrg]);

  const handleSwitchMode = (mode, orgData = null) => {
    setViewMode(mode);
    localStorage.setItem("maganghub_view_mode", mode);
    if (mode === "org" && orgData) {
      setIsOrgMode(true);
      setActiveOrg(orgData);
      localStorage.setItem("maganghub_active_org", JSON.stringify(orgData));
      router.push(
        orgData.type === "education"
          ? "/akademik/dashboard"
          : "/industri/dashboard"
      );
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

  const isMenuItemActive = (itemUrl) => {
    // Ambil URL profil pribadi Anda (sama dengan yang ada di menu Profil & CV)
    const personalProfileUrl = `/anggota/${generateSlug(user?.name)}/${
      user?.id
    }`;

    // 1. LOGIKA UNTUK MENU "ANGGOTA" (Eksplorasi)
    if (itemUrl === "/anggota") {
      // Menyala jika sedang di "/anggota" (daftar)
      // ATAU sedang buka detail anggota lain (starts with /anggota)
      // TAPI harus BUKAN profil pribadi (not starts with personalProfileUrl)
      return (
        pathname.startsWith("/anggota") &&
        !pathname.startsWith(personalProfileUrl)
      );
    }

    // 2. LOGIKA UNTUK MENU "PROFIL & CV" (Pribadi)
    if (itemUrl === personalProfileUrl) {
      // Menyala jika URL saat ini dimulai dengan URL profil pribadi Anda
      // (Akan tetap menyala saat buka detail pengalaman, pendidikan, dll)
      return pathname.startsWith(personalProfileUrl);
    }

    // 3. LOGIKA UNTUK DASHBOARD (Exact Match agar tidak bentrok)
    if (itemUrl.endsWith("/dashboard")) {
      return pathname === itemUrl;
    }

    // 4. MENU LAINNYA
    return pathname === itemUrl || pathname.startsWith(itemUrl + "/");
  };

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
                    <div className="shrink-0 overflow-hidden rounded-full">
                      {viewMode === "global" ? (
                        <div className="text-orange-600 dark:text-orange-400">
                          <ShieldAlert size={20} />
                        </div>
                      ) : viewMode === "org" && activeOrg?.logo ? (
                        <Image
                          src={activeOrg.logo}
                          width={40}
                          height={40}
                          alt="Logo"
                          className="aspect-square object-cover"
                        />
                      ) : viewMode === "org" ? (
                        <div className="text-orange-600 dark:text-orange-400">
                          <Building2 size={20} />
                        </div>
                      ) : avatarUrl ? (
                        <Image
                          src={avatarUrl}
                          width={40}
                          height={40}
                          alt="Profile"
                          className="aspect-square object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center bg-orange-100 text-orange-600 font-bold dark:bg-orange-900/30 dark:text-orange-400">
                          {getInitial(user?.name)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left group-data-[collapsible=icon]:hidden">
                      <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                        {viewMode === "global"
                          ? "Platform control"
                          : viewMode === "org"
                          ? activeOrg?.name
                          : user?.name}
                      </p>
                      <p className="truncate text-[11px] text-gray-400 dark:text-gray-500 tracking-wide">
                        {viewMode === "global"
                          ? sentenceCase(user?.role)
                          : viewMode === "org"
                          ? `${sentenceCase(activeOrg?.type)} - ${sentenceCase(
                              activeOrg?.role
                            )}`
                          : user?.username}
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
                  <button
                    onClick={() => handleSwitchMode("personal")}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 transition ${
                      viewMode === "personal"
                        ? "bg-orange-50 dark:bg-orange-950/30"
                        : "hover:bg-gray-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full overflow-hidden bg-blue-100 dark:bg-blue-900/40 border">
                      {avatarUrl ? (
                        <Image
                          src={avatarUrl}
                          width={32}
                          height={32}
                          alt="Avatar"
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                          {getInitial(user?.name)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                        {user.name}
                      </p>
                      <p className="truncate text-[11px] text-gray-400 dark:text-gray-500 tracking-wide">
                        {user?.username}
                      </p>
                    </div>
                    {viewMode === "personal" && (
                      <Check size={16} className="text-orange-500" />
                    )}
                  </button>

                  <p className="mt-4 px-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                    ORGANISASI
                  </p>
                  <div className="max-h-48 space-y-1 overflow-y-auto pr-1">
                    {userOrganizations.map((org) => (
                      <button
                        key={org.organizationId}
                        onClick={() => handleSwitchMode("org", org)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 transition ${
                          viewMode === "org" &&
                          activeOrg?.organizationId === org.organizationId
                            ? "bg-orange-50 dark:bg-orange-950/30"
                            : "hover:bg-gray-50 dark:hover:bg-neutral-900"
                        }`}
                      >
                        <div className="h-8 w-8 rounded-full overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-neutral-800 shrink-0 border dark:border-neutral-700">
                          {org.logo ? (
                            <Image
                              src={org.logo}
                              width={32}
                              height={32}
                              alt="Logo"
                              className="aspect-square object-cover"
                            />
                          ) : (
                            <Building size={16} className="text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                          <p className="truncate text-sm font-medium">
                            {org.name}
                          </p>
                          <p className="truncate text-[10px] text-gray-400">
                            {sentenceCase(org.type)} • {sentenceCase(org.role)}
                          </p>
                        </div>
                        {viewMode === "org" &&
                          activeOrg?.organizationId === org.organizationId && (
                            <Check size={16} className="text-orange-500" />
                          )}
                      </button>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      // Jika profil sudah terverifikasi, langsung ke pendaftaran organisasi;
                      // jika belum, tampilkan alert native
                      if (user?.isProfileVerified) {
                        router.push("/tambah-organisasi");
                      } else {
                        window.alert(
                          "Profil belum terverifikasi. Silakan lengkapi verifikasi (KTP / CV) di Pengaturan Profil sebelum menambahkan organisasi."
                        );
                      }
                    }}
                    className="mt-3 w-full gap-2 rounded-xl border border-dashed text-xs text-gray-500 hover:bg-gray-50 dark:hover:bg-neutral-900"
                  >
                    <Plus size={14} /> Tambah Organisasi
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="bg-white dark:bg-black">
        <ScrollArea>
          {currentMenus?.map((group, idx) => (
            <SidebarGroup
              key={`group-${idx}-${group.groupLabel}`}
              className="py-2"
            >
              <SidebarGroupLabel className="px-4 text-[10px] font-bold uppercase text-gray-400 dark:text-orange-400 group-data-[collapsible=icon]:hidden tracking-widest">
                {group.groupLabel}
              </SidebarGroupLabel>
              <SidebarMenu>
                {group.items?.map((item) => (
                  <SidebarMenuItem key={`menu-${item.title}-${item.url}`}>
                    <SidebarMenuButton
                      asChild
                      isActive={isMenuItemActive(item.url)}
                      tooltip={item.title}
                      className={menuButtonClass}
                    >
                      {(() => {
                        // 1. Hapus slash di awal (misal: "/anggota" -> "anggota")
                        const routeKey = item.url.startsWith("/")
                          ? item.url.slice(1)
                          : item.url;

                        // 2. Cek apakah key tersebut ada di file ROUTE
                        const translatedPath = ROUTE[routeKey]
                          ? ROUTE[routeKey][locale]
                          : routeKey; // Jika tidak ada, pakai path asli tanpa modifikasi

                        return (
                          <Link href={`/${locale}/${translatedPath}`}>
                            {item.icon && (
                              <item.icon className="size-5 shrink-0 dark:text-white" />
                            )}
                            <span className="group-data-[collapsible=icon]:hidden dark:text-white">
                              {item.title}
                            </span>
                          </Link>
                        );
                      })()}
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
