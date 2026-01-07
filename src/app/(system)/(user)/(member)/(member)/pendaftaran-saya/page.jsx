"use client";

import React, { useState } from "react";
import {
  Search,
  MapPin,
  Calendar,
  ChevronRight,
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// --- DUMMY DATA ---
const MY_APPLICATIONS = [
  {
    id: 1,
    company_name: "Tokopedia",
    internship_title: "UI/UX Designer Intern",
    location: "Jakarta (Hybrid)",
    status: "pending",
    applied_at: "2023-10-28",
    resume_url: "https://linkedin.com/in/fadhil-profile",
    cover_letter:
      "Saya sangat antusias mendaftar posisi ini karena saya memiliki pengalaman menggunakan Figma dan riset pengguna yang mendalam...",
    logo_initial: "T",
    color: "from-[#F04E30] to-[#F9A01B]",
  },
  {
    id: 2,
    company_name: "Gojek",
    internship_title: "Backend Engineer Intern",
    location: "Jakarta (On-site)",
    status: "interview",
    applied_at: "2023-10-25",
    resume_url: "https://github.com/fadhil-dev",
    cover_letter:
      "Saya menguasai Golang dan PostgreSQL. Portofolio terlampir di CV.",
    logo_initial: "G",
    color: "from-[#F04E30] to-[#F9A01B]",
  },
  {
    id: 3,
    company_name: "Traveloka",
    internship_title: "Data Analyst Intern",
    location: "Remote",
    status: "rejected",
    applied_at: "2023-10-15",
    resume_url: "https://drive.google.com/resume-fadhil",
    cover_letter:
      "Saya memiliki sertifikat Google Data Analytics dan bisa menggunakan Python.",
    logo_initial: "T",
    color: "from-[#F04E30] to-[#F9A01B]",
  },
];

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState(MY_APPLICATIONS);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedApp, setSelectedApp] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({
    cover_letter: "",
    resume_url: "",
  });

  const filteredApps = applications.filter((app) => {
    const matchesTab = activeTab === "all" || app.status === activeTab;
    const matchesSearch =
      app.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.internship_title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted":
        return {
          style:
            "bg-green-50 text-green-700 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30",
          icon: <CheckCircle2 className="w-3 h-3" />,
          label: "Diterima",
        };
      case "rejected":
        return {
          style:
            "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
          icon: <XCircle className="w-3 h-3" />,
          label: "Ditolak",
        };
      case "interview":
        return {
          style:
            "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30",
          icon: <Briefcase className="w-3 h-3" />,
          label: "Interview",
        };
      default:
        return {
          style:
            "bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-900/30",
          icon: <Clock className="w-3 h-3" />,
          label: "Review",
        };
    }
  };

  const handleViewDetail = (app) => {
    setSelectedApp(app);
    setIsEditMode(false);
    setEditFormData({
      cover_letter: app.cover_letter,
      resume_url: app.resume_url,
    });
  };

  const handleSaveChanges = () => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === selectedApp.id ? { ...app, ...editFormData } : app
      )
    );
    setSelectedApp((prev) => ({ ...prev, ...editFormData }));
    setIsEditMode(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] dark:bg-[#09090B] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8 p-4 md:p-8">
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-6 gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
              Pengajuan Saya
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pantau progres dan status pengajuan magang yang telah Anda
              kirimkan.
            </p>
          </div>

          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#F04E30] transition-colors" />
            <input
              type="text"
              placeholder="Cari perusahaan atau posisi..."
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] outline-none transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* --- FILTER TABS --- */}
        <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-hide">
          {["all", "pending", "interview", "rejected"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all
                ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#F04E30] to-[#F9A01B] text-white shadow-md shadow-orange-500/10"
                    : "bg-white dark:bg-slate-900 text-slate-500 border border-slate-100 dark:border-slate-800 hover:border-orange-200 dark:hover:border-orange-900"
                }
              `}
            >
              {tab === "all" ? "Semua Pengajuan" : getStatusBadge(tab).label}
            </button>
          ))}
        </div>

        {/* --- APPLICATION GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => {
              const statusData = getStatusBadge(app.status);
              return (
                <div
                  key={app.id}
                  onClick={() => handleViewDetail(app)}
                  className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 hover:border-[#F9A01B] dark:hover:border-[#F9A01B] transition-all cursor-pointer shadow-sm flex flex-col h-full"
                >
                  <div className="flex justify-between items-start mb-6">
                    {/* <Avatar className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold text-lg">
                      <AvatarFallback>{app.logo_initial}</AvatarFallback>
                    </Avatar> */}
                    <Badge
                      variant="outline"
                      className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase border flex items-center gap-1.5 ${statusData.style}`}
                    >
                      {statusData.icon}
                      {statusData.label}
                    </Badge>
                  </div>

                  <div className="flex-1 space-y-2">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#F04E30] transition-colors line-clamp-1">
                      {app.internship_title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <Building2 className="w-4 h-4" />
                      {app.company_name}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {app.location}
                      </span>
                    </div>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5" /> {app.applied_at}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-20 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
              <Filter className="w-10 h-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-slate-900 dark:text-white font-semibold">
                Tidak Ada Pengajuan
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Coba ubah filter atau kata kunci pencarian Anda.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* --- DETAIL MODAL --- */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0B0F1A] rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                Detail Pengajuan
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedApp(null)}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-8 space-y-8">
              <div className="flex gap-5 items-center">
                <Avatar className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#F04E30] to-[#F9A01B] text-white font-bold text-2xl shadow-lg">
                  <AvatarFallback>{selectedApp.logo_initial}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-bold dark:text-white">
                    {selectedApp.internship_title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium">
                    {selectedApp.company_name}
                  </p>
                  <div className="mt-2">
                    <Badge
                      variant="outline"
                      className={`px-2 py-0.5 rounded-lg text-[10px] uppercase font-bold ${
                        getStatusBadge(selectedApp.status).style
                      }`}
                    >
                      {getStatusBadge(selectedApp.status).label}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-[#F9A01B]" /> Link Resume
                    / Portfolio
                  </label>
                  {isEditMode ? (
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-orange-500/20"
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
                      className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm hover:text-[#F04E30] transition-colors group"
                    >
                      <span className="font-medium truncate mr-4">
                        {selectedApp.resume_url}
                      </span>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#F04E30]" />
                    </a>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#F9A01B]" /> Cover Letter
                  </label>
                  {isEditMode ? (
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                      value={editFormData.cover_letter}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          cover_letter: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {selectedApp.cover_letter}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-slate-500 hover:text-red-600 font-bold"
              >
                <Trash2 className="w-4 h-4 mr-2" /> Tarik Pengajuan
              </Button>

              <div className="flex gap-3">
                {selectedApp.status === "pending" &&
                  (isEditMode ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsEditMode(false)}
                        className="text-xs font-bold"
                      >
                        Batal
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSaveChanges}
                        className="bg-gradient-to-r from-[#F04E30] to-[#F9A01B] text-white text-xs font-bold rounded-xl border-none"
                      >
                        Simpan
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => setIsEditMode(true)}
                      variant="outline"
                      className="border-orange-200 text-[#F04E30] text-xs font-bold rounded-xl"
                    >
                      <Edit3 className="w-4 h-4 mr-2" /> Edit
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
