"use client";
import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Building2,
  GraduationCap,
  Users,
  FileText,
  Heart,
  MapPin,
  Clock,
  ChevronRight,
  Bookmark,
  ClipboardList,
  Target,
  UserCheck,
  CheckCircle2,
  Building,
  Laptop,
  LayoutGrid,
  List,
  BookOpen,
  School,
  Calendar,
  Layers, // Icon tambahan untuk tab Semua
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Ganti spasi dengan -
    .replace(/[^\w-]+/g, "") // Hapus karakter non-word
    .replace(/--+/g, "-") // Ganti multiple - dengan single -
    .replace(/^-+/, "") // Hapus - di awal
    .replace(/-+$/, ""); // Hapus - di akhir
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    // Ambil ID dari localStorage
    const sessionData = localStorage.getItem("session_user");
    if (sessionData) {
      try {
        const user = JSON.parse(sessionData);
        setUserId(user.id);
      } catch (e) {
        console.error(e);
      }
    } else {
      setLoading(false); // Berhenti loading jika tidak ada user
    }
  }, []);

  useEffect(() => {
    if (userId) fetchFavorites();
  }, [userId]);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/favorit?userId=${userId}`);
      if (!response.ok) throw new Error("Gagal mengambil data");

      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi pembantu untuk menentukan tipe kartu saat di tab "Semua"
  const getItemType = (f) => {
    if (!f.data) return null;
    const targetType = f.targetType?.toLowerCase();
    const status = f.data?.status?.toLowerCase();

    if (targetType === "internship") return "lowongan";
    if (targetType === "organization" && status === "industry")
      return "tempat-magang";
    if (targetType === "organization" && status === "pendidikan")
      return "pendidikan";
    if (targetType === "user") return "anggota";
    if (targetType === "blog") return "blog";
    return null;
  };

  const getFilteredData = (tab) => {
    if (tab === "semua") return favorites.filter((f) => f.data);

    return favorites.filter((f) => {
      if (!f.data) return false;
      const targetType = f.targetType?.toLowerCase();
      const status = f.data?.status?.toLowerCase();

      if (tab === "lowongan") return targetType === "internship";
      if (tab === "tempat-magang")
        return targetType === "organization" && status === "industry";
      if (tab === "pendidikan")
        return targetType === "organization" && status === "pendidikan";
      if (tab === "anggota") return targetType === "user";
      if (tab === "blog") return targetType === "blog";
      return false;
    });
  };

  if (!userId && !loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">
          Silakan login untuk melihat favorit.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="bg-white sticky top-0 z-10 shadow-sm min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <Bookmark className="text-orange-500 fill-orange-500 w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Favorit
            </h1>
          </div>
          <Tabs defaultValue="semua" className="w-full">
            <div className="flex justify-between items-center">
              <TabsList className="bg-slate-100 p-1 h-auto flex-wrap justify-start gap-1">
                {[
                  { id: "semua", label: "Semua", icon: Layers },
                  { id: "lowongan", label: "Lowongan", icon: Briefcase },
                  {
                    id: "tempat-magang",
                    label: "Tempat Magang",
                    icon: Building2,
                  },
                  {
                    id: "pendidikan",
                    label: "Pendidikan",
                    icon: GraduationCap,
                  },
                  { id: "anggota", label: "Anggota", icon: Users },
                  { id: "blog", label: "Blog", icon: FileText },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="px-4 py-2 flex items-center gap-2"
                  >
                    <tab.icon size={16} />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="flex items-center bg-gray-100 dark:bg-slate-900 p-1 rounded-lg w-fit">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "h-8 px-3 rounded-md transition-all",
                    viewMode === "grid"
                      ? "bg-white dark:bg-slate-800 shadow-sm text-orange-600"
                      : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                  )}
                >
                  <LayoutGrid className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "h-8 px-3 rounded-md transition-all",
                    viewMode === "list"
                      ? "bg-white dark:bg-slate-800 shadow-sm text-orange-600"
                      : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                  )}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {[
              "semua",
              "lowongan",
              "tempat-magang",
              "pendidikan",
              "anggota",
              "blog",
            ].map((tabId) => (
              <TabsContent key={tabId} value={tabId} className="mt-8">
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {[1, 2, 3].map((i) => (
                      <Skeleton
                        key={i}
                        className="h-[200px] w-full rounded-xl"
                      />
                    ))}
                  </div>
                ) : getFilteredData(tabId).length > 0 ? (
                  <div
                    className={cn(
                      "grid gap-6",
                      viewMode === "grid"
                        ? tabId === "blog"
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" // Tab blog atau semua pakai 3-4 kolom
                          : "grid-cols-1 md:grid-cols-2" // 2 Kolom untuk tab lain
                        : "grid-cols-1" // List mode tetap 1 kolom
                    )}
                  >
                    {getFilteredData(tabId).map((item) => (
                      <FavoriteCard
                        key={item.id}
                        type={tabId === "semua" ? getItemType(item) : tabId}
                        item={item.data}
                        viewMode={viewMode}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState label={tabId} />
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function FavoriteCard({ type, item, viewMode }) {
  const { t } = useLang();
  const { formatDate } = useDateFormatter();

  // Helper untuk navigasi aman
  const getDetailUrl = () => {
    const id = item.id;
    // Gunakan item.slug jika ada, jika tidak buat slug dari title/name
    const slug = item.slug || slugify(item.title || item.name || "detail");

    switch (type) {
      case "lowongan":
        return `/lowongan/${slug}/${id}`;
      case "tempat-magang":
      case "pendidikan":
        return `/tempat-magang/${slug}/${id}`;
      case "anggota":
        return `/anggota/${slug}/${id}`;
      case "blog":
        return `/blog/${slug}/${id}`;
      default:
        return "#";
    }
  };

  const getLocationTypeBadge = (type) => {
    switch (type) {
      case "Remote":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      case "Hybrid":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      default:
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    }
  };

  const getTimeAgo = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.ceil(Math.abs(now - date) / (1000 * 60 * 60));
    return diffHours < 24
      ? t("internships.card.time.hours_ago").replace("{count}", diffHours)
      : t("internships.card.time.days_ago").replace(
          "{count}",
          Math.ceil(diffHours / 24)
        );
  };

  const getLogoUrl = (item) => {
    if (item?.company_logo && item.company_logo.trim() !== "")
      return item.company_logo;
    if (item?.logo && item.logo.trim() !== "") return item.logo;
    return "/images/company.png";
  };

  if (!item) return null;

  // RENDER LOWONGAN
  if (type === "lowongan") {
    return (
      <Card
        key={item.id}
        className={cn(
          "group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50",
          viewMode === "grid"
            ? "h-full flex flex-col"
            : "flex flex-col md:flex-row md:items-center"
        )}
      >
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

        <CardContent
          className={cn(
            "pl-6 md:pl-7 flex relative w-full",
            viewMode === "grid" ? "flex-col h-full" : "flex-row gap-6 md:gap-8"
          )}
        >
          <Link
            href={getDetailUrl()}
            rel="noopener noreferrer"
            className="absolute inset-0 z-10"
          />

          {/* --- MODE LIST --- */}
          {viewMode === "list" ? (
            <div className="flex flex-col md:flex-row w-full items-start md:items-stretch gap-6">
              {/* 1. KIRI: LOGO + PERUSAHAAN + LOKASI */}
              <div className="flex flex-col items-center text-center w-full md:w-32 shrink-0 relative z-20 pointer-events-none">
                <div className="w-16 h-16 flex-shrink-0 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center dark:bg-slate-950 dark:border-slate-800 mb-3">
                  <img
                    src={getLogoUrl(item)}
                    alt="logo"
                    className="w-full h-full object-contain p-2 rounded-lg"
                  />
                </div>
                <div className="flex flex-col items-center w-full">
                  <div className="flex items-center gap-1 max-w-full">
                    <span className="text-[13px] font-bold text-gray-800 truncate dark:text-gray-200">
                      {item.company_name || "Perusahaan"}
                    </span>
                    {item.is_premium && (
                      <CheckCircle2 className="w-3 h-3 text-blue-500 shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1 dark:text-gray-400">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate max-w-[120px]">
                      {item.work_location}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. TENGAH: KATEGORI + NAMA LOWONGAN + TAGS/SKILLS */}
              <div className="flex-1 flex flex-col relative z-20">
                {item.category && (
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block dark:text-gray-500">
                    {item.category}
                  </span>
                )}
                <h2 className="text-[17px] md:text-lg font-bold text-gray-900 capitalize leading-tight mb-3 dark:text-gray-100">
                  {item.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {item.location_type && (
                    <span
                      className={cn(
                        "px-2 py-1 rounded-sm flex items-center gap-1 text-[10px] font-medium",
                        getLocationTypeBadge(item.location_type)
                      )}
                    >
                      {item.location_type === "Remote" ||
                      item.location_type === "Hybrid" ? (
                        <Laptop className="w-3 h-3" />
                      ) : (
                        <Building className="w-3 h-3" />
                      )}
                      {item.location_type}
                    </span>
                  )}
                  {item.skills_required?.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase text-[10px] font-bold border border-gray-200 dark:bg-slate-800 dark:text-gray-300 dark:border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {item.quota !== undefined && item.quota !== null && (
                    <div className="group/stats relative flex items-center">
                      {/* Tampilan Angka Sederhana */}
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 border border-gray-200 text-[11px] font-semibold text-gray-500 cursor-help hover:bg-gray-100 hover:text-gray-700 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-700 dark:hover:text-gray-200">
                        <Users className="w-3 h-3" />
                        <span>
                          {item.total_applicants || 0} / {item.total_hired || 0}{" "}
                          / {item.quota || 0}
                        </span>
                      </div>

                      {/* Badge Detail (Muncul di SAMPING KANAN saat Hover) */}
                      <div className="absolute left-full top-10 -translate-y-full ml-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in slide-in-from-bottom-1 zoom-in-95 duration-200">
                        <div className="bg-white border border-gray-200 rounded-lg shadow-xl p-3 text-xs space-y-2 dark:bg-slate-900 dark:border-slate-700">
                          <h4 className="font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 pb-1 dark:border-slate-800 mb-2">
                            {t("internships.card.stats.title")}
                          </h4>

                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                              <Users className="w-3 h-3 text-blue-500" />
                              {t("internships.card.stats.processing")}
                            </span>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {item.total_applicants}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                              <UserCheck className="w-3 h-3 text-green-500" />
                              {t("internships.card.stats.hired")}
                            </span>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {item.total_hired}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                              <Target className="w-3 h-3 text-orange-500" />
                              {t("internships.card.stats.quota")}
                            </span>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {item.quota}
                            </span>
                          </div>

                          {/* Progress */}
                          <div className="pt-1">
                            <div className="w-full bg-gray-100 rounded-full h-1.5 dark:bg-slate-800">
                              <div
                                className="bg-green-500 h-1.5 rounded-full"
                                style={{
                                  width: `${Math.min(
                                    ((item.total_hired || 0) /
                                      (item.quota || 1)) *
                                      100,
                                    100
                                  )}%`,
                                }}
                              />
                            </div>
                            <p className="text-[10px] text-right text-gray-400 mt-1">
                              {item.quota - item.total_hired > 0
                                ? t("internships.card.stats.remaining").replace(
                                    "{count}",
                                    item.quota - item.total_hired
                                  )
                                : t("internships.card.stats.full")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Akhir Fitur Statistik */}

                  {item.is_hiring && (
                    <div className="hidden sm:flex items-center w-15 gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                      <ClipboardList className="w-3 h-3" />
                      <span>{t("internships.card.active")}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. KANAN: GAJI (ATAS), KUOTA (TENGAH), JAM & BOOKMARK (BAWAH) */}
              <div className="flex flex-col items-end justify-between w-full md:w-auto shrink-0 relative z-30">
                {/* Pojok Kanan Atas: Gaji */}
                <div className="mb-2">
                  {item.stipend ? (
                    <span className="text-[14px] font-semibold text-[#0086b3] whitespace-nowrap bg-blue-50 px-3 py-1 rounded-md dark:bg-blue-900/30 dark:text-blue-300">
                      {item.stipend}
                    </span>
                  ) : (
                    <span className="text-[12px] font-medium text-gray-400 whitespace-nowrap dark:text-gray-500">
                      {t("internships.card.salary_hidden")}
                    </span>
                  )}
                </div>

                {/* Tengah Kanan: Kuota */}

                {/* Pojok Kanan Bawah: Jam & Bookmark */}
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-gray-400 font-medium dark:text-gray-500 whitespace-nowrap">
                    {getTimeAgo(item.itemed_at)}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-colors dark:text-gray-500 dark:hover:text-orange-400 dark:hover:bg-orange-900/20"
                  >
                    <Bookmark className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            /* --- MODE GRID (ORIGINAL LOGIC) --- */
            <div className="flex flex-col w-full py-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 relative z-20 pointer-events-none gap-1 sm:gap-0">
                <div className="pr-4">
                  {item.category && (
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block dark:text-gray-500">
                      {item.category}
                    </span>
                  )}
                  <h2 className="text-[16px] md:text-[17px] font-bold text-gray-900 capitalize leading-tight line-clamp-2 dark:text-gray-100">
                    {item.title}
                  </h2>
                </div>
                {item.stipend ? (
                  <span className="text-[13px] md:text-[14px] font-semibold text-[#0086b3] whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-md dark:bg-blue-900/30 dark:text-blue-300">
                    {item.stipend}
                  </span>
                ) : (
                  <span className="text-[12px] md:text-[13px] font-medium text-gray-400 whitespace-nowrap dark:text-gray-500">
                    {t("internships.card.salary_hidden")}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2 mb-4 relative z-20 pointer-events-none">
                <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                  {item.is_premium && (
                    <span className="bg-[#fff4e5] text-[#d97706] px-2 py-1 rounded-sm border border-[#fde68a] dark:bg-orange-900/30">
                      {t("internships.card.premium")}
                    </span>
                  )}
                  {item.location_type && (
                    <span
                      className={cn(
                        "px-2 py-1 rounded-sm flex items-center gap-1",
                        getLocationTypeBadge(item.location_type)
                      )}
                    >
                      {item.location_type === "Remote" ||
                      item.location_type === "Hybrid" ? (
                        <Laptop className="w-3 h-3" />
                      ) : (
                        <Building className="w-3 h-3" />
                      )}
                      {item.location_type}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                  {item.skills_required?.[0] && (
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase border border-gray-200 dark:bg-slate-800 dark:text-gray-300">
                      {item.skills_required[0]}
                    </span>
                  )}
                  {item.skills_required?.length > 1 && (
                    <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-sm border border-gray-200 dark:bg-slate-800 dark:text-gray-400">
                      +{item.skills_required.length - 1}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                <div className="w-10 h-10 flex-shrink-0 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center dark:bg-slate-950 dark:border-slate-800">
                  <img
                    src={getLogoUrl(item)}
                    alt="logo"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <div className="flex flex-col min-w-0 justify-center">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-gray-800 truncate dark:text-gray-200">
                      {item.company_name || "Perusahaan"}
                    </span>
                    {item.is_premium && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5 dark:text-gray-400">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.work_location}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 my-1 dark:border-slate-800"></div>

              <div className="flex justify-between items-center mt-3 relative z-30">
                <div className="flex items-center gap-2">
                  {item.quota !== undefined && item.quota !== null && (
                    <div className="group/stats relative flex items-center justify-center">
                      {/* Tampilan Angka Sederhana */}
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 border border-gray-200 text-[11px] font-semibold text-gray-500 cursor-help hover:bg-gray-100 hover:text-gray-700 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-700 dark:hover:text-gray-200">
                        <Users className="w-3 h-3" />
                        <span>
                          {item.total_applicants || 0} / {item.total_hired || 0}{" "}
                          / {item.quota || 0}
                        </span>
                      </div>

                      {/* Badge Detail (Muncul saat Hover) */}
                      <div className="absolute bottom-full left-0 mb-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in zoom-in-95 duration-200">
                        <div className="bg-white border border-gray-200 rounded-lg shadow-xl p-3 text-xs space-y-2 dark:bg-slate-900 dark:border-slate-700">
                          <h4 className="font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 pb-1 dark:border-slate-800 mb-2">
                            {t("internships.card.stats.title")}
                          </h4>

                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                              <Users className="w-3 h-3 text-blue-500" />{" "}
                              {t("internships.card.stats.processing")}
                            </span>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {item.total_applicants}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                              <UserCheck className="w-3 h-3 text-green-500" />{" "}
                              {t("internships.card.stats.hired")}
                            </span>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {item.total_hired}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                              <Target className="w-3 h-3 text-orange-500" />{" "}
                              {t("internships.card.stats.quota")}
                            </span>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {item.quota}
                            </span>
                          </div>

                          {/* Progress Bar Sederhana */}
                          <div className="pt-1">
                            <div className="w-full bg-gray-100 rounded-full h-1.5 dark:bg-slate-800">
                              <div
                                className="bg-green-500 h-1.5 rounded-full"
                                style={{
                                  width: `${Math.min(
                                    ((item.total_hired || 0) /
                                      (item.quota || 1)) *
                                      100,
                                    100
                                  )}%`,
                                }}
                              ></div>
                            </div>
                            <p className="text-[10px] text-right text-gray-400 mt-1">
                              {item.quota - item.total_hired > 0
                                ? t("internships.card.stats.remaining").replace(
                                    "{count}",
                                    item.quota - item.total_hired
                                  )
                                : t("internships.card.stats.full")}
                            </p>
                          </div>
                        </div>
                        {/* Segitiga Panah Tooltip */}
                        <div className="w-2.5 h-2.5 bg-white border-r border-b border-gray-200 transform rotate-45 absolute left-4 -bottom-1 dark:bg-slate-900 dark:border-slate-700"></div>
                      </div>
                    </div>
                  )}
                  {/* Akhir Fitur Statistik */}

                  {item.is_hiring && (
                    <div className="hidden sm:flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                      <ClipboardList className="w-3 h-3" />
                      <span>{t("internships.card.active")}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-gray-400 font-medium">
                    {getTimeAgo(item.itemed_at)}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-gray-400"
                  >
                    <Bookmark className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  // RENDER ORGANISASI
  if (type === "tempat-magang" || type === "pendidikan") {
    return (
      <Link key={item.id} href={getDetailUrl()} className="block h-full">
        <Card
          className={cn(
            "group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50 py-0",
            viewMode === "grid"
              ? "h-full flex flex-col"
              : "flex flex-col md:flex-row md:items-center"
          )}
        >
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

          <CardContent
            className={cn(
              "flex relative w-full",
              viewMode === "grid"
                ? "flex-col h-full py-5"
                : "flex-col md:flex-row md:items-center md:py-6 gap-4 md:gap-6"
            )}
          >
            {/* Logo Area */}
            <div
              className={cn(
                "flex shrink-0 relative z-20 pointer-events-none items-center",
                viewMode === "grid"
                  ? "items-start gap-4 mb-5"
                  : "gap-4 md:w-1/3"
              )}
            >
              <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 border border-gray-100 rounded-xl overflow-hidden bg-white p-0.5 flex items-center justify-center shadow-sm dark:bg-slate-950 dark:border-slate-800">
                <img
                  src={getLogoUrl(item)}
                  alt={item.name}
                  className="w-full h-full object-contain rounded-lg"
                  onError={(e) => {
                    e.target.src = "/images/company.png";
                    e.target.onerror = null;
                  }}
                />
              </div>

              <div className="flex flex-col min-w-0 justify-center">
                <div className="pr-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 dark:text-slate-500">
                    {item.type}
                  </span>
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors line-clamp-1 dark:text-white dark:group-hover:text-orange-400">
                    {item.name}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-600 mt-1 dark:text-gray-400">
                  <MapPin className="w-4 h-4 flex-shrink-0 text-orange-500 dark:text-orange-500" />
                  <span className="truncate max-w-[220px] leading-tight">
                    {item.addresses?.[0]?.detail || "Lokasi belum tersedia"}
                  </span>
                </div>
              </div>
            </div>

            {/* Info & Policy Area */}
            <div
              className={cn(
                "flex flex-wrap gap-2 relative z-20 pointer-events-none",
                viewMode === "grid" ? "mb-4" : "flex-1"
              )}
            >
              {item.internship_policies?.map((policy, idx) => (
                <span
                  key={idx}
                  className="text-[10px] px-2 py-0.5 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 rounded-sm border border-gray-200 dark:border-gray-700"
                >
                  {policy}
                </span>
              ))}
            </div>

            {/* Grid Mode Separator */}
            {viewMode === "grid" && (
              <div className="border-t border-gray-100 dark:border-slate-800"></div>
            )}

            {/* Stats Area */}
            <div
              className={cn(
                "flex justify-between items-center relative z-30",
                viewMode === "grid"
                  ? "mt-2"
                  : "md:w-auto md:border-l md:border-gray-100 md:pl-6 dark:md:border-slate-800"
              )}
            >
              <div
                className={cn(
                  "flex flex-wrap items-center gap-x-4 gap-y-1",
                  viewMode === "list"
                    ? "md:flex-col md:items-end md:gap-y-2"
                    : ""
                )}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-600 dark:text-gray-400">
                  <Briefcase className="w-4 h-4 text-orange-500" />
                  <span>{item.calculated_vacancies || 0} Lowongan</span>
                </div>

                {viewMode === "grid" && (
                  <span className="text-gray-300 hidden sm:inline dark:text-slate-700">
                    •
                  </span>
                )}

                <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 dark:text-gray-400">
                  <Users className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                  <span>{item.total_active_interns || 0} Aktif</span>
                </div>

                {viewMode === "grid" && (
                  <span className="text-gray-300 hidden sm:inline dark:text-slate-700">
                    •
                  </span>
                )}

                <div
                  className={cn(
                    "flex items-center gap-1.5 text-[11px] font-medium text-gray-500 dark:text-gray-400",
                    viewMode === "list" ? "hidden md:flex" : ""
                  )}
                >
                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-500" />
                  <span>{item.total_alumni || 0} Alumni</span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-orange-500 hover:bg-transparent p-0 dark:text-slate-500 dark:hover:text-orange-400 ml-4"
              >
                <Bookmark className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  // RENDER ANGGOTA
  if (type === "anggota") {
    return (
      <Card
        key={item.id}
        className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50"
      >
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

        <CardContent
          className={cn("pl-6 md:pl-7 flex flex-col h-full relative py-4")}
        >
          <Link href={getDetailUrl()} className="absolute inset-0 z-10" />

          {/* Header: Category & Status */}
          <div className="flex justify-between items-start mb-3 relative z-20 pointer-events-none">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              {item.category === "Siswa" ? (
                <School size={12} />
              ) : item.category === "Mahasiswa" ? (
                <GraduationCap size={12} />
              ) : (
                <Briefcase size={12} />
              )}
              {item.category}
            </span>
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100 dark:bg-orange-900/30 dark:border-orange-800 dark:text-orange-400">
              {item.status}
            </span>
          </div>

          {/* Info pembungkus utama */}
          <div
            className={cn(
              "flex relative z-20 pointer-events-none gap-4",
              viewMode === "list"
                ? "flex-col md:flex-row md:items-center"
                : "flex-col"
            )}
          >
            {/* Avatar & Identitas */}
            <div className="flex gap-4 flex-1 min-w-0">
              <div
                className={cn(
                  "flex-shrink-0",
                  viewMode === "list" ? "h-16 w-16" : "h-14 w-14"
                )}
              >
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-full w-full rounded-full object-cover border border-gray-100 dark:border-slate-800"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2
                  className={cn(
                    "font-bold text-gray-900 truncate group-hover:text-orange-600 transition-colors dark:text-gray-100 dark:hover:text-orange-400",
                    viewMode === "list" ? "text-lg" : "text-[17px]"
                  )}
                >
                  {item.name}
                </h2>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                  {item.role_display}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1 truncate">
                  <BookOpen size={12} className="text-orange-500" />{" "}
                  {item.institution} • {item.level}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div
              className={cn(
                "flex flex-wrap gap-2 relative z-20 pointer-events-none",
                viewMode === "list" ? "md:max-w-[40%] md:justify-end" : "mb-4"
              )}
            >
              {item.skills?.slice(0, 3).map((s, i) => (
                <span
                  key={i}
                  className="bg-gray-100 text-gray-600 px-2 py-1 rounded-sm text-[10px] font-medium border border-gray-200 dark:bg-slate-800 dark:text-gray-400 dark:border-slate-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 my-4 dark:border-slate-800"></div>

          {/* Footer */}
          <div className="flex justify-between items-center relative z-30">
            <div className="flex items-center gap-1 text-[11px] text-gray-400">
              <MapPin size={12} className="text-orange-500" />
              <span className="truncate max-w-[150px] md:max-w-none">
                {item.district}, {item.city}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-gray-400 flex items-center gap-1">
                <Clock size={12} /> {item.updatedAt}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-gray-400 hover:text-orange-500 hover:bg-orange-50 p-0 rounded-full dark:hover:bg-orange-900/20"
              >
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // RENDER BLOG
  if (type === "blog") {
    if (type === "semua") {
      return (
        <Card
          key={item.id}
          className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50"
        >
          {/* Garis Vertikal di Kiri */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

          <CardContent className="pl-6 md:pl-7 flex flex-col h-full relative py-4">
            <Link href={getDetailUrl()} className="absolute inset-0 z-10" />

            {/* Header: Category & Date Badge */}
            <div className="flex justify-between items-start mb-3 relative z-20 pointer-events-none">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                <FileText size={12} className="text-orange-500" />
                BLOG
              </span>
              <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100 dark:bg-orange-900/30 dark:border-orange-800 dark:text-orange-400">
                {item.category}
              </span>
            </div>

            {/* Info Utama (Selalu Row/List) */}
            <div className="flex flex-row items-center relative z-20 pointer-events-none gap-4">
              {/* Thumbnail Blog (Ukuran Tetap Versi List) */}
              <div className="h-16 w-16 md:h-20 md:w-20 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 dark:border-slate-800">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Judul & Detail Penulis */}
              <div className="flex-1 min-w-0">
                <h2 className="text-base md:text-lg font-bold text-gray-900 truncate group-hover:text-orange-600 transition-colors dark:text-gray-100 dark:hover:text-orange-400">
                  {item.title}
                </h2>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                  {item.subtitle || item.excerpt}
                </p>
                <div className="flex items-center gap-1 mt-1 truncate">
                  <UserCheck size={12} className="text-orange-500" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.author?.name}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 my-4 dark:border-slate-800"></div>

            {/* Footer: Date & Clock */}
            <div className="flex justify-between items-center relative z-30">
              <div className="flex items-center gap-1 text-[11px] text-gray-400">
                <Calendar size={12} className="text-orange-500" />
                <span className="truncate">{formatDate(item.date)}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> {item.reading_time || "5 min read"}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-gray-400 hover:text-orange-500 hover:bg-orange-50 p-0 rounded-full dark:hover:bg-orange-900/20"
                >
                  <Bookmark className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <Link href={getDetailUrl()} key={item.id} className="group block h-full">
        <Card
          className={cn(
            "flex h-full border-none bg-white dark:bg-gray-900 group-hover:shadow-xl transition-all duration-300 overflow-hidden shadow-sm pt-0 pb-0 gap-0 relative",
            viewMode === "grid" ? "flex-col" : "flex-col md:flex-row"
          )}
        >
          {/* Garis Oranye: Di atas kalau Grid, di kiri kalau List */}
          <div
            className={cn(
              "bg-gradient-to-r from-orange-600 to-amber-400 shrink-0",
              viewMode === "grid" ? "h-1.5 w-full" : "h-1.5 md:h-auto md:w-1.5"
            )}
          ></div>

          {/* Image Section */}
          <div
            className={cn(
              "relative overflow-hidden shrink-0",
              viewMode === "grid" ? "h-48 w-full" : "h-48 md:h-auto md:w-64"
            )}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <Badge className="absolute top-3 left-3 bg-white/90 dark:bg-black/60 text-gray-900 dark:text-white backdrop-blur border-none font-bold">
              {item.category}
            </Badge>
          </div>

          {/* Wrapper Konten agar List & Grid tetap rapi */}
          <div className="flex flex-col flex-grow">
            <CardHeader className="p-5 pb-2">
              <div className="flex items-center gap-4 text-[11px] text-gray-500 tracking-wider mb-2">
                <span className="flex items-center gap-1 font-semibold">
                  <Calendar className="w-3 h-3 text-orange-600" />
                  {formatDate(item.date)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight">
                {item.title}
              </h3>
            </CardHeader>

            <CardContent className="px-5 py-2 flex-grow">
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 leading-relaxed">
                {item.subtitle || item.excerpt}
              </p>
            </CardContent>

            <CardFooter className="p-5 pt-4 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 border border-gray-100 dark:border-gray-800">
                  <AvatarImage
                    src={item.author?.avatar}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-orange-100 text-orange-600 text-[10px] font-bold">
                    {item.author?.name?.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-900 dark:text-white line-clamp-1">
                    {item.author?.name}
                  </span>
                  <span className="text-[10px] text-gray-500 line-clamp-1">
                    {item.author?.role}
                  </span>
                </div>
              </div>
              <div className="p-2 rounded-full bg-gray-50 dark:bg-slate-800 text-gray-400 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-sm">
                <Bookmark className="w-4 h-4" />
              </div>
            </CardFooter>
          </div>
        </Card>
      </Link>
    );
  }
  return null;
}

function EmptyState({ label }) {
  const labelText = label === "semua" ? "apapun" : label;
  return (
    <Card className="border-2 border-dashed bg-transparent shadow-none">
      <CardContent className="flex flex-col items-center justify-center py-20">
        <Heart size={32} className="text-slate-300 mb-4" />
        <h3 className="text-lg font-semibold text-slate-900">
          Belum ada yang disimpan
        </h3>
        <p className="text-sm text-slate-500">
          Cari dan simpan {labelText} favoritmu sekarang.
        </p>
      </CardContent>
    </Card>
  );
}
