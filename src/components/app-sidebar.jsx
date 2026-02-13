"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";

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
  ShieldCheck,
  CreditCard,
  UserCog,
  Globe,
  ShieldAlert,
  Database,
  UserCheck,
  HeartHandshake,
  ReceiptText,
  BarChart3,
  HelpCircle,
  HardDrive,
  ChevronsUpDown,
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
  Bookmark,
  Book,
  FilePenLine,
  ClipboardCheckIcon,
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

const ROLE_PRIORITY = ["owner", "admin", "staff", "member"]; // Update: Menambahkan Admin

const TYPE_MAPPING = {
  pendidikan: "education",
  education: "education",
  industry: "industry",
  industri: "industry",
  other: "other",
};

// Helper untuk slug
const generateSlug = (text) => {
  if (!text) return "user";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const sentenceCase = (text) => {
  if (!text) return "";
  return text.toLowerCase().replace(/^\w/, (char) => char.toUpperCase());
};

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
        groupLabel: "Dashboard Industri",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
          { title: "Lowongan", url: "/jobs", icon: Briefcase },
          { title: "Seleksi Pelamar", url: "/pelamar", icon: UserCheck },
        ],
      },
      {
        groupLabel: "Manajemen Internal",
        items: [
          { title: "Kelola Member", url: "/all-members", icon: ShieldCheck },
          { title: "Group", url: "/groups", icon: Building2 },
          { title: "Project", url: "/tasks", icon: FilePenLine },
          { title: "LogBook", url: "/logbook", icon: FileText },
          { title: "Penilaian", url: "/evaluation", icon: ClipboardCheck },
          { title: "Billing & Invoices", url: "/billing", icon: CreditCard },
        ],
      },
    ],
    admin: [
      {
        groupLabel: "Operasional Industri",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
          { title: "Kelola Lowongan", url: "/jobs", icon: Briefcase },
          { title: "Seleksi Pelamar", url: "/pelamar", icon: UserCheck },
          { title: "Daftar Member", url: "/all-members", icon: Users },
          { title: "Project", url: "/tasks", icon: FilePenLine },
          { title: "LogBook", url: "/logbook", icon: FileText },
          { title: "Penilaian", url: "/evaluation", icon: ClipboardCheck },
        ],
      },
    ],
    staff: [
      {
        groupLabel: "Staff Area",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
          { title: "Lowongan Saya", url: "/jobs", icon: Briefcase },
          { title: "Review Pelamar", url: "/pelamar", icon: UserCheck },
          { title: "Project", url: "/tasks", icon: FilePenLine },
          { title: "LogBook", url: "/logbook", icon: FileText },
          { title: "Penilaian", url: "/evaluation", icon: ClipboardCheck },
        ],
      },
    ],
    // member: [
    //   {
    //     groupLabel: "Member Area",
    //     items: [
    //       { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    //       { title: "Groups", url: "/groups", icon: Building2 },
    //       { title: "Project", url: "/tasks", icon: FilePenLine },
    //       { title: "LogBook", url: "/logbook", icon: FileText },
    //     ],
    //   },
    // ],
  },
  education: {
    owner: [
      {
        groupLabel: "Dashboard Institusi",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: School },
          { title: "Program Magang", url: "/programs", icon: Layers },
          { title: "Data Mahasiswa", url: "/students", icon: GraduationCap },
        ],
      },
      {
        groupLabel: "Administrasi",
        items: [
          { title: "Members", url: "/all-members", icon: Users },
          { title: "Groups", url: "/groups", icon: Building2 },
          { title: "LogBook", url: "/logbook", icon: FileText },
          { title: "Penilaian", url: "/evaluation", icon: ClipboardCheck },
          { title: "Laporan Institusi", url: "/reports", icon: FileSignature },
        ],
      },
    ],
    admin: [
      {
        groupLabel: "Admin Akademik",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: School },
          { title: "Verifikasi Mahasiswa", url: "/students", icon: UserCheck },
          { title: "Members", url: "/all-members", icon: Users },
          { title: "Groups", url: "/groups", icon: Building2 },
          { title: "LogBook", url: "/logbook", icon: FileText },
          { title: "Penilaian", url: "/evaluation", icon: ClipboardCheck },
        ],
      },
    ],
    staff: [
      {
        groupLabel: "Pembimbing Area",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: School },
          {
            title: "Bimbingan Mahasiswa",
            url: "/students",
            icon: HeartHandshake,
          },
          { title: "LogBook", url: "/logbook", icon: FileText },
          { title: "Penilaian", url: "/evaluation", icon: ClipboardCheck },
          { title: "Monitoring Jurnal", url: "/journals", icon: BookOpen },
        ],
      },
    ],
    // member: [
    //   {
    //     groupLabel: "Area Mahasiswa",
    //     items: [
    //       { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    //       { title: "Status Magang", url: "/my-status", icon: ClipboardCheck },
    //       { title: "LogBook", url: "/logbook", icon: FileText },
    //       { title: "Members", url: "/all-members", icon: Users },
    //       { title: "Groups", url: "/groups", icon: Building2 },
    //     ],
    //   },
    // ],
  },
  other: {
    owner: [
      {
        groupLabel: "Organisasi",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
          { title: "Program", url: "/programs", icon: Layers },
        ],
      },
    ],
    admin: [
      {
        groupLabel: "Manajemen",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
          { title: "Kelola Member", url: "/all-members", icon: Users },
        ],
      },
    ],
    staff: [
      {
        groupLabel: "Kegiatan",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
        ],
      },
    ],
    member: [
      {
        groupLabel: "Umum",
        items: [
          { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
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
  const { t, locale } = useLang();
  const [user, setUser] = React.useState(null);
  const [isMounted, setIsMounted] = React.useState(false);
  const [viewMode, setViewMode] = React.useState("personal");
  const [avatarUrl, setAvatarUrl] = React.useState(null);
  const [userOrganizations, setUserOrganizations] = React.useState([]);

  const getInitial = (name) => (!name ? "U" : name.charAt(0).toUpperCase());

  React.useEffect(() => {
    setIsMounted(true);
    const fetchData = async () => {
      try {
        const session = localStorage.getItem("session_user");
        if (!session) return;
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

            const orgMap = new Map();
            (foundUser.organizations || []).forEach((rel) => {
              const orgDetail = allOrgsArray.find(
                (o) => o.id === rel.organizationId,
              );
              if (!orgDetail) return;

              const rawStatus = orgDetail.status || "other";
              const normalizedIncomingTypes = Array.isArray(rawStatus)
                ? rawStatus.map((s) => s.toLowerCase())
                : [rawStatus.toLowerCase()];

              if (!orgMap.has(rel.organizationId)) {
                orgMap.set(rel.organizationId, {
                  ...orgDetail,
                  organizationId: rel.organizationId,
                  types: normalizedIncomingTypes,
                  roles: [rel.role],
                });
              } else {
                const existing = orgMap.get(rel.organizationId);
                if (!existing.roles.includes(rel.role))
                  existing.roles.push(rel.role);
                normalizedIncomingTypes.forEach((t) => {
                  if (!existing.types.includes(t)) existing.types.push(t);
                });
              }
            });

            const mergedOrgs = Array.from(orgMap.values()).map((org) => {
              const primaryRole =
                ROLE_PRIORITY.find((r) => org.roles.includes(r)) ||
                org.roles[0];
              return { ...org, role: primaryRole };
            });

            setUserOrganizations(mergedOrgs);

            const savedOrg = localStorage.getItem("maganghub_active_org");
            const savedMode = localStorage.getItem("maganghub_view_mode");
            if (savedOrg && savedMode === "org") {
              const parsedSaved = JSON.parse(savedOrg);
              const currentActive = mergedOrgs.find(
                (o) =>
                  o.organizationId ===
                  (parsedSaved.organizationId || parsedSaved.id),
              );
              if (currentActive) setActiveOrg(currentActive);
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
  }, [setIsOrgMode, setActiveOrg, locale]);

  const currentMenus = React.useMemo(() => {
    // VARIABEL EKSPLORASI GLOBAL
    const explorationMenu = {
      groupLabel: t("sidebar.explorationslabel"),
      items: [
        { title: t("sidebar.jobs"), url: "/jobs", icon: Search },
        {
          title: t("sidebar.internshipplaces"),
          url: "/internship-places",
          icon: Building2,
        },
        {
          title: t("sidebar.institutions"),
          url: "/education-institutions",
          icon: School,
        },
        { title: t("sidebar.members"), url: "/members", icon: Users },
        { title: t("sidebar.blogs"), url: "/blogs", icon: BookOpen },
        { title: t("sidebar.favorites"), url: "/favorites", icon: Bookmark },
      ],
    };

    if (viewMode === "global") {
      const globalBase = GLOBAL_MENU[user?.role] || GLOBAL_MENU.support || [];
      return [...globalBase, explorationMenu];
    }

    if (viewMode === "org" && activeOrg) {
      const role = activeOrg.role?.toLowerCase() || "owner";
      const types = activeOrg.types || ["other"];

      const orgSlug = generateSlug(activeOrg.name);
      const orgId = activeOrg.organizationId;
      const orgPrefix = `/organizations/${orgSlug}/${orgId}`;

      let combinedGroups = [];

      types.forEach((type) => {
        const mappedTypeKey = TYPE_MAPPING[type] || "other";
        const typedMenus = ORG_MENUS[mappedTypeKey] || ORG_MENUS.other;
        const roleMenus =
          typedMenus[role] || typedMenus.member || typedMenus.owner || [];

        roleMenus.forEach((group) => {
          const itemsWithPrefix = group.items.map((item) => ({
            ...item,
            url: `${orgPrefix}${item.url}`,
          }));

          combinedGroups.push({
            ...group,
            items: itemsWithPrefix,
          });
        });
      });

      combinedGroups.push({
        groupLabel: "Komunikasi",
        items: [
          { title: "Pesan", url: `${orgPrefix}/pesan`, icon: MessageSquare },
          {
            title: "Kotak Masuk Surat",
            url: `${orgPrefix}/surat`,
            icon: InboxIcon,
          },
        ],
      });

      return [
        ...combinedGroups,
        explorationMenu, // Tambahkan eksplorasi di mode organisasi
        {
          groupLabel: "Pengaturan",
          items: [
            {
              title: "Profil Instansi",
              url: `${orgPrefix}/profiles`,
              icon: Building,
            },
            {
              title: "Pusat Bantuan",
              url: `${orgPrefix}/help`,
              icon: HelpCircle,
            },
          ],
        },
      ];
    }

    const userSlug = generateSlug(user?.name);
    const profileDynamicUrl = `/members/${userSlug}/${user?.id || ""}`;

    return [
      {
        groupLabel: t("sidebar.main"),
        items: [
          {
            title: t("sidebar.dashboard"),
            url: "/dashboard",
            icon: LayoutDashboard,
          },
        ],
      },
      {
        groupLabel: t("sidebar.memberslabel"),
        items: [
          {
            title: "Magang Saya",
            url: "/internships",
            icon: FileText,
          },
          {
            title: t("sidebar.message"),
            url: "/messages",
            icon: MessageSquare,
          },
          { title: t("sidebar.myblogs"), url: "/my-blogs", icon: Book },
          { title: "Proyek", url: "/project", icon: FilePenLine },
          { title: "LogBook", url: "/logbook", icon: FileText },
          {
            title: t("sidebar.profiles"),
            url: profileDynamicUrl,
            icon: UserCog,
          },
          {
            title: t("sidebar.settingaccount"),
            url: "/profiles/settings",
            icon: Settings,
          },
        ],
      },
      explorationMenu, // Tetap ada di mode personal
    ];
  }, [viewMode, user, activeOrg, t]);

  const handleSwitchMode = (mode, orgData = null) => {
    setViewMode(mode);
    localStorage.setItem("maganghub_view_mode", mode);

    if (mode === "org" && orgData) {
      setIsOrgMode(true);
      setActiveOrg(orgData);
      localStorage.setItem("maganghub_active_org", JSON.stringify(orgData));

      // Generate dynamic path: /organizations/[slug]/[id]
      const orgSlug = generateSlug(orgData.name);
      const orgId = orgData.organizationId;

      router.push(`/organizations/${orgSlug}/${orgId}/dashboard`);
    } else {
      // KETIKA PINDAH KE MODE PERSONAL ATAU GLOBAL
      setIsOrgMode(false);
      setActiveOrg(null); // Reset state active org menjadi null
      localStorage.removeItem("maganghub_active_org"); // HAPUS DARI LOCALSTORAGE

      router.push(
        mode === "global" ? `/${user?.role}/dashboard` : "/dashboard",
      );
    }
  };

  const isMenuItemActive = (itemUrl) => {
    const fullItemUrl = `/${locale}${itemUrl}`.replace(/\/+$/, "");
    const currentPath = pathname.replace(/\/+$/, "");

    const userSlug = generateSlug(user?.name);
    const personalProfileUrl = `/${locale}/members/${userSlug}/${user?.id}`;

    if (itemUrl.includes("/members") && !itemUrl.includes(user?.id)) {
      return (
        currentPath.startsWith(`/${locale}/members`) &&
        !currentPath.startsWith(personalProfileUrl)
      );
    }

    if (fullItemUrl === personalProfileUrl) {
      return currentPath.startsWith(personalProfileUrl);
    }

    if (itemUrl.endsWith("/dashboard")) {
      return currentPath === fullItemUrl;
    }

    return (
      currentPath === fullItemUrl || currentPath.startsWith(fullItemUrl + "/")
    );
  };

  const menuButtonClass = `font-medium transition-all duration-200 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-neutral-900 hover:text-[#F04E30] data-[active=true]:bg-gradient-to-r data-[active=true]:from-[#F04E30] data-[active=true]:to-[#F9A01B] data-[active=true]:text-white data-[active=true]:shadow-md data-[active=true]:shadow-orange-500/25 h-9 px-3`;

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
                      ) : viewMode === "org" ? (
                        // Bagian ini diubah untuk selalu menampilkan Image dengan fallback
                        <Image
                          src={
                            activeOrg?.logo ||
                            "/images/group-profiles/default.webp"
                          }
                          width={40}
                          height={40}
                          alt="Logo"
                          className="aspect-square object-cover"
                        />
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
                            ? `${activeOrg?.types
                                ?.map((t) => sentenceCase(t))
                                .join(", ")} - ${activeOrg?.roles
                                ?.map((r) => sentenceCase(r))
                                .join(", ")}`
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
                    {userOrganizations
                      .filter((org) => org.role !== "member")
                      .map((org) => (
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
                            {/* Bagian ini diubah: Hapus pengecekan ikon Building, langsung gunakan Image */}
                            <Image
                              src={
                                org.logo ||
                                "/images/group-profiles/default.webp"
                              }
                              width={32}
                              height={32}
                              alt="Logo"
                              className="aspect-square object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0 text-left">
                            <p className="truncate text-sm font-medium">
                              {org.name}
                            </p>
                            <p className="truncate text-[10px] text-gray-400">
                              {org.types.map((t) => sentenceCase(t)).join(", ")}{" "}
                              •{" "}
                              {org.roles.map((r) => sentenceCase(r)).join(", ")}
                            </p>
                          </div>
                          {viewMode === "org" &&
                            activeOrg?.organizationId ===
                              org.organizationId && (
                              <Check size={16} className="text-orange-500" />
                            )}
                        </button>
                      ))}
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      user?.isProfileVerified
                        ? router.push("/tambah-organisasi")
                        : window.alert(
                            "Verifikasi profil Anda terlebih dahulu.",
                          )
                    }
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
                      <Link href={`/${locale}${item.url}`} prefetch={false}>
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
              src="/images/maganghublogo.webp"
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
