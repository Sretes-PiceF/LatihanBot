"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  MapPin,
  Calendar,
  Link as LinkIcon,
  Clock,
  CheckCircle2,
  XCircle,
  Trash2,
  Edit3,
  X,
  Briefcase,
  Building2,
  Filter,
  FileText,
  ExternalLink,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";

const slugify = (text) => {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
};

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({
    cover_letter: "",
    resume_url: "",
  });
  const { t, locale } = useLang();

  // --- TAB CONFIGURATION ---
  const tabs = [
    { id: "all", label: "Semua" },
    { id: "pending", label: "Pending" },
    { id: "in_review", label: "In Review" },
    { id: "in_progress", label: "In Proses" },
    { id: "accepted", label: "Accepted" },
    { id: "rejected", label: "Rejected" },
  ];

  // --- FETCH DATA FROM MULTIPLE APIS ---
  const fetchMyApplications = async () => {
    setLoading(true);
    try {
      // Mengambil data lamaran dan organisasi secara paralel
      const [appResponse, orgResponse] = await Promise.all([
        fetch(`/${locale}/api/applications`),
        fetch(`/${locale}/api/organization`),
      ]);

      const apps = await appResponse.json();
      const orgs = await orgResponse.json();

      // Menggabungkan data (Join logic)
      const processedData = apps.map((app) => {
        // Cari organisasi yang sesuai dengan organization_id di data lamaran
        const organization = orgs.find(
          (o) => o.id === app.organization_id || o.id === app.company_id,
        );

        return {
          ...app,
          // Ambil nama dan logo dari API organization jika tersedia
          company_name:
            organization?.name ||
            app.company_name ||
            t("my-submission.unknowncompany"),
          company_logo: organization?.logo || app.company_logo || "",
          slug: slugify(app.title || t("my-submission.untitled")),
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

  // --- UPDATE (SAVE) HANDLER ---
  const handleSaveEdit = async () => {
    try {
      const res = await fetch(`/${locale}/api/applications/${selectedApp.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFormData),
      });

      if (res.ok) {
        setApplications((apps) =>
          apps.map((a) =>
            a.id === selectedApp.id ? { ...a, ...editFormData } : a,
          ),
        );
        setSelectedApp({ ...selectedApp, ...editFormData });
        setIsEditMode(false);
      }
    } catch (err) {
      console.error(t("my-submission.failedsaving"), err);
    }
  };

  // --- DELETE (CANCEL) HANDLER ---
  const handleDeleteApplication = async (id) => {
    if (!confirm(t("my-submission.deleteconfirm"))) return;

    try {
      const res = await fetch(`/${locale}/api/applications/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setApplications((apps) => apps.filter((a) => a.id !== id));
        setSelectedApp(null);
      }
    } catch (err) {
      console.error(t("my-submission.deleteapp"), err);
    }
  };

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

  // --- STATUS BADGE LOGIC ---
  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted":
        return {
          style:
            "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400",
          label: t("my-submission.accepted"),
          icon: <CheckCircle2 className="w-3.5 h-3.5" />,
        };
      case "rejected":
        return {
          style:
            "bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20 dark:text-rose-400",
          label: t("my-submission.rejected"),
          icon: <XCircle className="w-3.5 h-3.5" />,
        };
      case "in_progress":
        return {
          style:
            "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400",
          label: t("my-submission.inprocess"),
          icon: <Briefcase className="w-3.5 h-3.5" />,
        };
      case "in_review":
        return {
          style:
            "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400",
          label: t("my-submission.inreview"),
          icon: <Eye className="w-3.5 h-3.5" />,
        };
      default:
        return {
          style:
            "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400",
          label: t("my-submission.pending"),
          icon: <Clock className="w-3.5 h-3.5" />,
        };
    }
  };

  const handleViewDetail = (app) => {
    setSelectedApp(app);
    setIsEditMode(false);
    setEditFormData({
      cover_letter: app.cover_letter || "",
      resume_url: app.resume_url || "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-slate-950 pb-20 transition-colors">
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
              <input
                type="text"
                placeholder={t("my-submission.searchPlaceholder")}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] outline-none transition-all"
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
                  "pb-4 text-sm font-semibold transition-all whitespace-nowrap relative",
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

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-8">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-32 bg-white animate-pulse rounded-xl border border-slate-200 dark:border-slate-800"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredApps.length > 0 ? (
              filteredApps.map((app) => {
                const statusData = getStatusBadge(app.status);
                return (
                  <div
                    key={app.id}
                    onClick={() => handleViewDetail(app)}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-md transition-all cursor-pointer group flex gap-5 items-start relative overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#F04E30] to-[#F9A01B]" />
                    <div className="h-14 w-14 shrink-0 rounded-lg border border-slate-100 dark:border-slate-800 flex items-center justify-center bg-white overflow-hidden shadow-sm p-1">
                      <Avatar className="h-full w-full rounded-md">
                        <AvatarImage
                          src={app.company_logo}
                          alt={app.company_name}
                          className="object-contain"
                        />
                        <AvatarFallback className="bg-orange-50 text-orange-600 font-bold">
                          {(app.company_name || "C").charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#F04E30] transition-colors truncate">
                          {app.title || t("my-submission.untitledposition")}
                        </h3>
                        <Badge
                          variant="outline"
                          className={cn(
                            "font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider",
                            statusData.style,
                          )}
                        >
                          {statusData.label}
                        </Badge>
                      </div>
                      <p className="text-sm font-semibold text-[#F04E30] mb-3">
                        {app.company_name}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="w-3.5 h-3.5" />
                          {app.work_location || t("my-submission.location")}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Calendar className="w-3.5 h-3.5" />
                          {app.applied_at
                            ? new Date(app.applied_at).toLocaleDateString(
                                "id-ID",
                                { day: "numeric", month: "short" },
                              )
                            : "-"}
                        </div>
                      </div>
                    </div>
                    <div className="self-center">
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#F04E30] transition-colors" />
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-24 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-slate-900 dark:text-white font-bold text-lg">
                  {t("my-submission.nosubmission")}
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                  {t("my-submission.nostatus")}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
            <div className="sticky top-0 bg-white dark:bg-slate-900 px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {t("my-submission.detailsubmission")}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedApp(null)}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center border-b border-slate-100 dark:border-slate-800 pb-8 mb-8">
                <div className="h-20 w-20 rounded-xl border border-slate-100 dark:border-slate-800 bg-white p-2 shadow-sm flex items-center justify-center overflow-hidden">
                  <img
                    src={selectedApp.company_logo}
                    alt={selectedApp.company_name}
                    className="max-h-full max-w-full object-contain"
                    onError={(e) =>
                      (e.currentTarget.src = `https://ui-avatars.com/api/?name=${selectedApp.company_name}&background=F04E30&color=fff`)
                    }
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                    {selectedApp.title || t("my-submission.untitledposition")}
                  </h2>
                  <p className="text-lg font-semibold text-[#F04E30]">
                    {selectedApp.company_name}
                  </p>
                  <div className="flex gap-3 pt-2">
                    <Badge
                      className={cn(
                        "border-none px-3 py-1 font-bold",
                        getStatusBadge(selectedApp.status).style,
                      )}
                    >
                      {getStatusBadge(selectedApp.status).label}
                    </Badge>
                    <span className="text-sm text-slate-400 flex items-center gap-1 font-medium">
                      <MapPin className="w-4 h-4" />{" "}
                      {selectedApp.work_location || t("my-submission.location")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-8">
                <section>
                  <label className="text-sm font-bold text-slate-900 dark:text-slate-200 mb-3 block flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-[#F04E30]" />{" "}
                    {t("my-submission.cvlink")}
                  </label>
                  {isEditMode ? (
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#F04E30]/20 outline-none"
                      value={editFormData.resume_url}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          resume_url: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <a
                      href={selectedApp.resume_url}
                      target="_blank"
                      className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl group hover:border-[#F04E30] transition-all"
                    >
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate mr-4">
                        {selectedApp.resume_url || t("my-submission.nolink")}
                      </span>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#F04E30]" />
                    </a>
                  )}
                </section>
                <section>
                  <label className="text-sm font-bold text-slate-900 dark:text-slate-200 mb-3 block flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#F04E30]" />{" "}
                    {t("my-submission.messagerecruiter")}
                  </label>
                  {isEditMode ? (
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#F04E30]/20 outline-none resize-none"
                      value={editFormData.cover_letter}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          cover_letter: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <div className="p-5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                      {selectedApp.cover_letter || t("my-submission.nomessage")}
                    </div>
                  )}
                </section>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white dark:bg-slate-900 px-8 py-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => handleDeleteApplication(selectedApp.id)}
                className="text-sm text-red-500 hover:text-red-600 hover:bg-red-50 font-bold"
              >
                <Trash2 className="w-4 h-4 mr-2" />{" "}
                {t("my-submission.cancelsubmission")}
              </Button>
              <div className="flex gap-3 w-full sm:w-auto">
                {selectedApp.status === "pending" &&
                  (isEditMode ? (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => setIsEditMode(false)}
                        className="flex-1 sm:flex-none"
                      >
                        {t("my-submission.cancel")}
                      </Button>
                      <Button
                        onClick={handleSaveEdit}
                        className="bg-gradient-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 text-white flex-1 sm:flex-none px-8 font-bold border-none"
                      >
                        {t("my-submission.savechanges")}
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => setIsEditMode(true)}
                      variant="outline"
                      className="border-[#F04E30] text-[#F04E30] hover:bg-orange-50 flex-1 sm:flex-none px-8 font-bold"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />{" "}
                      {t("my-submission.editsubmission")}
                    </Button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
