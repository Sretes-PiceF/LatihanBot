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

  const getFilteredData = (tab) => {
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
        <div className="max-w-full mx-auto px-10 py-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <Bookmark className="text-orange-500 fill-orange-500 w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Favorit
            </h1>
          </div>
          <Tabs defaultValue="lowongan" className="w-full">
            <div className="flex justify-between items-center">
              <TabsList className="bg-slate-100 p-1 h-auto flex-wrap justify-start gap-1">
                {[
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

            {["lowongan", "tempat-magang", "pendidikan", "anggota", "blog"].map(
              (tabId) => (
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
                          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                          : "grid-cols-1"
                      )}
                    >
                      {getFilteredData(tabId).map((item) => (
                        <FavoriteCard
                          key={item.id}
                          type={tabId}
                          item={item.data}
                          viewMode={viewMode}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState label={tabId} />
                  )}
                </TabsContent>
              )
            )}
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function FavoriteCard({ type, item, viewMode }) {
  const { t } = useLang();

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
    return "/images/company.png";
  };

  if (!item) return null;

  // RENDER LOWONGAN
  if (type === "lowongan") {
    return (
      <Card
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
            "pl-6 md:pl-7 flex relative py-5 w-full",
            viewMode === "grid" ? "flex-col h-full" : "flex-row gap-6 md:gap-8"
          )}
        >
          <Link
            href={`/lowongan/${item.id}`}
            className="absolute inset-0 z-10"
          />

          {/* --- MODE LIST --- */}
          {viewMode === "list" ? (
            <div className="flex flex-col md:flex-row w-full items-start md:items-stretch gap-6">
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
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 border border-gray-200 text-[11px] font-semibold text-gray-500 cursor-help hover:bg-gray-100 hover:text-gray-700 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-700 dark:hover:text-gray-200">
                        <Users className="w-3 h-3" />
                        <span>
                          {item.total_applicants || 0} / {item.total_hired || 0}{" "}
                          / {item.quota || 0}
                        </span>
                      </div>

                      <div className="absolute left-full top-5 -translate-y-full ml-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in slide-in-from-bottom-1 zoom-in-95 duration-200">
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

                  {item.is_hiring && (
                    <div className="hidden sm:flex items-center w-15 gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                      <ClipboardList className="w-3 h-3" />
                      <span>{t("internships.card.active")}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end justify-between w-full md:w-auto shrink-0 relative z-30">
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
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-gray-400 font-medium dark:text-gray-500 whitespace-nowrap">
                    {getTimeAgo(item.posted_at)}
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
            /* --- MODE GRID --- */
            <div className="flex flex-col w-full">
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
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 border border-gray-200 text-[11px] font-semibold text-gray-500 cursor-help hover:bg-gray-100 hover:text-gray-700 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-700 dark:hover:text-gray-200">
                        <Users className="w-3 h-3" />
                        <span>
                          {item.total_applicants || 0} / {item.total_hired || 0}{" "}
                          / {item.quota || 0}
                        </span>
                      </div>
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
                        <div className="w-2.5 h-2.5 bg-white border-r border-b border-gray-200 transform rotate-45 absolute left-4 -bottom-1 dark:bg-slate-900 dark:border-slate-700"></div>
                      </div>
                    </div>
                  )}

                  {item.is_hiring && (
                    <div className="hidden sm:flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                      <ClipboardList className="w-3 h-3" />
                      <span>{t("internships.card.active")}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-gray-400 font-medium">
                    {getTimeAgo(item.posted_at)}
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
      <Card className="hover:shadow-md transition-all border-slate-200 flex items-center p-4 gap-4">
        <Avatar className="w-14 h-14 rounded-lg border">
          <AvatarImage src={item.logo} />
          <AvatarFallback className="rounded-lg">
            {item.name?.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-900 truncate">{item.name}</h3>
          <p className="text-xs text-blue-600 font-semibold">{item.type}</p>
        </div>
        <ChevronRight size={20} className="text-slate-300" />
      </Card>
    );
  }

  // RENDER ANGGOTA
  if (type === "anggota") {
    return (
      <Card className="hover:shadow-md transition-all border-slate-200 text-center overflow-hidden">
        <CardHeader className="pb-2 flex flex-col items-center">
          <Avatar className="w-20 h-20 border-4 border-white shadow-sm">
            <AvatarImage src={item.avatar} className="object-cover" />
            <AvatarFallback>{item.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-base mt-2">{item.name}</CardTitle>
          <p className="text-xs text-blue-600 font-bold">{item.role_display}</p>
        </CardHeader>
        <CardFooter className="p-0 border-t">
          <Button
            variant="ghost"
            className="w-full h-11 text-blue-600 text-xs font-bold hover:bg-blue-50 rounded-none"
          >
            Lihat Profil
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // RENDER BLOG
  if (type === "blog") {
    return (
      <Card className="hover:shadow-md transition-all border-slate-200 overflow-hidden group">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <CardContent className="p-4">
          <Badge className="mb-2 text-[10px]">{item.category}</Badge>
          <h3 className="font-bold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
        </CardContent>
      </Card>
    );
  }
  return null;
}

function EmptyState({ label }) {
  return (
    <Card className="border-2 border-dashed bg-transparent shadow-none">
      <CardContent className="flex flex-col items-center justify-center py-20">
        <Heart size={32} className="text-slate-300 mb-4" />
        <h3 className="text-lg font-semibold text-slate-900">
          Belum ada yang disimpan
        </h3>
        <p className="text-sm text-slate-500">
          Cari dan simpan {label} favoritmu sekarang.
        </p>
      </CardContent>
    </Card>
  );
}
