"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Calendar, Filter, ChevronRight } from "lucide-react";

// Shadcn UI
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";
import { slugify } from "@/utils/slugify";

export default function MyApplicationsPage() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [userId, setUserId] = useState(null); // State untuk menyimpan userId

  const { t, locale } = useLang();
  const router = useRouter();

  // --- TAB CONFIGURATION ---
  const tabs = [
    { id: "all", label: "Semua" },
    { id: "pending", label: "Pengajuan" },
    { id: "in_review", label: "Direview" },
    { id: "in_progress", label: "Seleksi" },
    { id: "active", label: "Aktif" },
    { id: "rejected", label: "Ditolak" },
    { id: "completed", label: "Selesai" },
  ];

  // 1. Ambil User ID dari LocalStorage saat komponen pertama kali dimuat
  useEffect(() => {
    const sessionUser = localStorage.getItem("session_user");
    if (sessionUser) {
      try {
        const userData = JSON.parse(sessionUser);
        setUserId(userData.id); // Asumsikan di localStorage bentuknya { id: 1, name: "..." }
      } catch (err) {
        console.error("Error parsing session_user:", err);
      }
    } else {
      // Jika tidak ada user di session, arahkan ke login atau biarkan loading false
      setLoading(false);
    }
  }, []);

  // --- FETCH DATA ---
  const fetchMyRoles = async (currentUserId) => {
    if (!currentUserId) return;

    setLoading(true);
    try {
      // Tambahkan query userId ke dalam URL API roles
      const [roleRes, orgRes, internRes] = await Promise.all([
        fetch(`/${locale}/api/roles?userId=${currentUserId}&role=member`),
        fetch(`/${locale}/api/organization`),
        fetch(`/${locale}/api/interships`), // typo fix: interships -> internships
      ]);

      const rolesData = await roleRes.json();
      const orgsData = await orgRes.json();
      const internsData = await internRes.json();

      // Gabungkan data (hanya memproses data yang dikembalikan filter API)
      const processedData = rolesData.map((roleItem) => {
        const organization = orgsData.find(
          (o) => o.id === roleItem.organizationId,
        );
        const internship = internsData.find(
          (i) => i.id === roleItem.internship_id,
        );

        return {
          ...roleItem,
          title: internship?.title || t("my-submission.untitledposition"),
          work_location: internship?.work_location || "Remote",
          company_name: organization?.name || t("my-submission.unknowncompany"),
          company_logo: organization?.logo || "",
          display_date: roleItem.active_at || roleItem.joined_at,
        };
      });

      setRoles(processedData);
    } catch (err) {
      console.error("Error loading roles:", err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Trigger fetch data hanya ketika userId sudah tersedia
  useEffect(() => {
    if (userId) {
      fetchMyRoles(userId);
    }
  }, [userId]);

  // --- FILTER LOGIC ---
  const filteredRoles = useMemo(() => {
    return roles.filter((item) => {
      const itemStatus = item.status?.toLowerCase() || "";
      const matchesTab =
        activeTab === "all" || itemStatus === activeTab.toLowerCase();

      const nameMatch = (item.company_name || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const titleMatch = (item.title || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesTab && (nameMatch || titleMatch);
    });
  }, [roles, activeTab, searchQuery]);

  // --- NAVIGATION HANDLER ---
  const handleCardClick = (item) => {
    const slug = slugify(item.title || "internship");
    router.push(`/internships/${slug}-${item.internship_id}`);
  };

  const getStatusBadge = (status) => {
    const baseStyle =
      "font-bold border-none uppercase tracking-wider px-3 py-1 text-[10px]";
    const s = status?.toLowerCase();

    switch (s) {
      case "completed":
        return {
          style: cn(
            baseStyle,
            "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-400",
          ),
          label: "Selesai",
        };
      case "active":
        return {
          style: cn(
            baseStyle,
            "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
          ),
          label: "Aktif",
        };
      case "rejected":
        return {
          style: cn(
            baseStyle,
            "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400",
          ),
          label: t("my-submission.rejected"),
        };
      case "in_progress":
        return {
          style: cn(
            baseStyle,
            "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
          ),
          label: t("my-submission.inprocess"),
        };
      case "in_review":
        return {
          style: cn(
            baseStyle,
            "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
          ),
          label: t("my-submission.inreview"),
        };
      default:
        return {
          // Style default "MENUNGGU" seperti di gambar (abu-abu kebiruan)
          style: cn(
            baseStyle,
            "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
          ),
          label: t("my-submission.pending"),
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-slate-950 pb-20 transition-colors">
      {/* Header Section sama seperti sebelumnya */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 md:px-8 pt-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {t("my-submission.mysubmissions")}
              </h1>
              <p className="text-sm text-slate-500 mt-1 font-medium">
                Daftar peran dan progres magang Anda.
              </p>
            </div>
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#F04E30]" />
              <Input
                type="text"
                placeholder={t("my-submission.searchPlaceholder")}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-8 overflow-x-auto scrollbar-hide border-b border-slate-100 dark:border-slate-800">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "pb-4 text-sm font-semibold transition-all whitespace-nowrap relative outline-none",
                  activeTab === tab.id ? "text-[#F04E30]" : "text-slate-500",
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F04E30] rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-8">
        {loading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((i) => (
              <Card
                key={i}
                className="h-32 bg-white animate-pulse border-slate-200 shadow-none"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {!userId ? (
              <Card className="py-24 text-center border-dashed border-slate-200 shadow-none">
                <h3 className="text-slate-900 font-bold text-lg">
                  Silahkan login terlebih dahulu
                </h3>
              </Card>
            ) : filteredRoles.length > 0 ? (
              filteredRoles.map((item) => {
                const statusData = getStatusBadge(item.status);
                return (
                  <Card
                    key={item.id}
                    onClick={() => handleCardClick(item)}
                    className="group relative bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-md transition-all cursor-pointer p-0"
                  >
                    <div className="flex w-full">
                      <div className="w-1.5 shrink-0 bg-gradient-to-b from-[#F04E30] to-[#F9A01B]" />
                      <div className="flex flex-1 items-start gap-5 p-5">
                        {/* Logo & Info Layout tetap sama */}
                        <div className="h-14 w-14 shrink-0 rounded-xl border border-slate-100 dark:border-slate-800 bg-white p-1 flex items-center justify-center overflow-hidden">
                          <Avatar className="h-full w-full rounded-lg">
                            <AvatarImage
                              src={item.company_logo}
                              alt={item.company_name}
                              className="object-contain"
                            />
                            <AvatarFallback className="bg-orange-50 text-orange-600 font-bold">
                              {item.company_name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#F04E30] truncate pr-4">
                              {item.title}
                            </h3>
                            <div className="hidden sm:block">
                              <Badge
                                variant="secondary"
                                className={statusData.style}
                              >
                                {statusData.label}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-[#F04E30] font-semibold text-sm mt-0.5">
                            {item.company_name}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 text-slate-500 text-sm font-medium">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              {item.work_location}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-slate-400" />
                              {item.display_date
                                ? new Date(
                                    item.display_date,
                                  ).toLocaleDateString("id-ID", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })
                                : "-"}
                            </div>
                          </div>
                        </div>
                        <div className="self-center pl-2 hidden sm:block">
                          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#F04E30]" />
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })
            ) : (
              <Card className="py-24 text-center border-dashed border-slate-200 shadow-none">
                <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-slate-900 font-bold text-lg">
                  Tidak ada data ditemukan
                </h3>
                <p className="text-slate-500 text-sm">
                  Coba ganti filter atau kata kunci pencarian Anda.
                </p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
