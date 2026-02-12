"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  Calendar,
  Briefcase,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Filter,
  ChevronRight,
} from "lucide-react";

// Menggunakan komponen Shadcn UI
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";
import { slugify } from "@/utils/slugify";
import { id } from "date-fns/locale";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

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

  // --- FETCH DATA ---
  const fetchMyApplications = async () => {
    setLoading(true);
    try {
      const [appResponse, orgResponse] = await Promise.all([
        fetch(`/${locale}/api/applications`),
        fetch(`/${locale}/api/organization`),
      ]);

      const apps = await appResponse.json();
      const orgs = await orgResponse.json();

      const processedData = apps.map((app) => {
        const organization = orgs.find(
          (o) => o.id === app.organization_id || o.id === app.company_id,
        );

        return {
          ...app,
          company_name:
            organization?.name ||
            app.company_name ||
            t("my-submission.unknowncompany"),
          company_logo: organization?.logo || app.company_logo || "",
        };
      });

      setApplications(processedData);
    } catch (err) {
      console.error("Error loading applications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyApplications();
  }, []);

  // --- FILTER LOGIC ---
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesTab = activeTab === "all" || app.status === activeTab;
      const nameMatch = (app.company_name || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const titleMatch = (app.title || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesTab && (nameMatch || titleMatch);
    });
  }, [applications, activeTab, searchQuery]);

  // --- NAVIGATION HANDLER ---
  const handleCardClick = (app) => {
    const slug = slugify(app.title || "job");
    const jobId = app.job_id || app.id;
    router.push(`/internships/${slug}/${jobId}`);
  };

  // --- STATUS BADGE CONFIG ---
  const getStatusBadge = (status) => {
    // Style disesuaikan agar mirip gambar (background light gray/blueish, text uppercase)
    const baseStyle =
      "font-bold border-none uppercase tracking-wider px-3 py-1 text-[10px]";

    switch (status) {
      case "active":
        return {
          style: cn(
            baseStyle,
            "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
          ),
          label: t("my-submission.accepted"),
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
      {/* Header Section */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 md:px-8 pt-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {t("my-submission.mysubmissions")}
              </h1>
              <p className="text-sm text-slate-500 mt-1 font-medium">
                {t("my-submission.titledesc")}.
              </p>
            </div>
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#F04E30]" />
              <Input
                type="text"
                placeholder={t("my-submission.searchPlaceholder")}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-[#F04E30]/20 focus-visible:ring-offset-0 focus-visible:border-[#F04E30]"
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
                  activeTab === tab.id
                    ? "text-[#F04E30]"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300",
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
                className="h-32 bg-white animate-pulse rounded-xl border-slate-200 dark:border-slate-800 shadow-none"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredApps.length > 0 ? (
              filteredApps.map((app) => {
                const statusData = getStatusBadge(app.status);
                return (
                  <Card
                    key={app.id}
                    onClick={() => handleCardClick(app)}
                    className="group relative bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-md transition-all cursor-pointer p-0"
                  >
                    <div className="flex w-full">
                      {/* 1. Left Gradient Strip */}
                      <div className="w-1.5 shrink-0 bg-gradient-to-b from-[#F04E30] to-[#F9A01B]" />

                      {/* 2. Main Content Wrapper */}
                      <div className="flex flex-1 items-start gap-5 p-5">
                        {/* Logo */}
                        <div className="h-14 w-14 shrink-0 rounded-xl border border-slate-100 dark:border-slate-800 bg-white p-1 shadow-sm flex items-center justify-center overflow-hidden">
                          <Avatar className="h-full w-full rounded-lg">
                            <AvatarImage
                              src={app.company_logo}
                              alt={app.company_name}
                              className="object-contain"
                            />
                            <AvatarFallback className="bg-orange-50 text-orange-600 font-bold rounded-lg">
                              {(app.company_name || "C").charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </div>

                        {/* Middle Info (Title, Company, Meta) */}
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          {/* Row 1: Title & Badge for Mobile, but per image badge is top right */}
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#F04E30] transition-colors truncate pr-4">
                              {app.title || t("my-submission.untitledposition")}
                            </h3>

                            {/* Status Badge (Desktop View Positioned here per flex layout) */}
                            <div className="hidden sm:block shrink-0">
                              <Badge
                                variant="secondary"
                                className={statusData.style}
                              >
                                {statusData.label}
                              </Badge>
                            </div>
                          </div>

                          {/* Row 2: Company Name */}
                          <p className="text-[#F04E30] font-semibold text-sm mt-0.5">
                            {app.company_name}
                          </p>

                          {/* Row 3: Meta Data */}
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3">
                            <div className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              {app.work_location || t("my-submission.location")}
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                              <Calendar className="w-4 h-4 text-slate-400" />
                              {app.applied_at
                                ? new Date(app.applied_at).toLocaleDateString(
                                    "id-ID",
                                    { day: "numeric", month: "short" },
                                  )
                                : "-"}
                            </div>
                          </div>

                          {/* Mobile Badge Only */}
                          <div className="mt-3 sm:hidden">
                            <Badge
                              variant="secondary"
                              className={statusData.style}
                            >
                              {statusData.label}
                            </Badge>
                          </div>
                        </div>

                        {/* Chevron Right (Centered Vertically) */}
                        <div className="self-center pl-2 hidden sm:block">
                          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#F04E30] transition-colors" />
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })
            ) : (
              <Card className="py-24 text-center bg-white dark:bg-slate-900 border-dashed border-slate-200 dark:border-slate-800 shadow-none">
                <div className="flex flex-col items-center">
                  <Filter className="w-12 h-12 text-slate-300 mb-4" />
                  <h3 className="text-slate-900 dark:text-white font-bold text-lg">
                    {t("my-submission.nosubmission")}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">
                    {t("my-submission.nostatus")}
                  </p>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
