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
  Filter
} from "lucide-react";

// --- DUMMY DATA ---
const MY_APPLICATIONS = [
  {
    id: 1,
    company_name: "Tokopedia",
    internship_title: "UI/UX Designer Intern",
    location: "Jakarta (Hybrid)",
    status: "pending",
    applied_at: "2023-10-28",
    resume_url: "https://linkedin.com/in/my-profile",
    cover_letter: "Saya sangat antusias melamar posisi ini karena saya memiliki pengalaman menggunakan Figma...",
    logo_initial: "T"
  },
  {
    id: 2,
    company_name: "Gojek",
    internship_title: "Backend Engineer Intern",
    location: "Jakarta (On-site)",
    status: "interview",
    applied_at: "2023-10-25",
    resume_url: "https://github.com/my-profile",
    cover_letter: "Saya menguasai Golang dan PostgreSQL. Portofolio terlampir di CV.",
    logo_initial: "G"
  },
  {
    id: 3,
    company_name: "Traveloka",
    internship_title: "Data Analyst Intern",
    location: "Remote",
    status: "rejected",
    applied_at: "2023-10-15",
    resume_url: "https://drive.google.com/resume",
    cover_letter: "Saya memiliki sertifikat Google Data Analytics dan bisa menggunakan Python.",
    logo_initial: "T"
  },
  {
    id: 4,
    company_name: "Shopee",
    internship_title: "Marketing Intern",
    location: "BSD City",
    status: "accepted",
    applied_at: "2023-10-10",
    resume_url: "https://portfolio.com",
    cover_letter: "Saya siap berkontribusi pada campaign 12.12 mendatang.",
    logo_initial: "S"
  }
];

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState(MY_APPLICATIONS);
  const [activeTab, setActiveTab] = useState("all"); 
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal State
  const [selectedApp, setSelectedApp] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({ cover_letter: "", resume_url: "" });

  // --- LOGIC ---
  const filteredApps = applications.filter((app) => {
    const matchesTab = activeTab === "all" || app.status === activeTab;
    const matchesSearch = 
      app.company_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      app.internship_title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // --- STYLES HELPER ---
  // Status tetap semantic (Hijau/Merah/Biru) agar user tidak bingung, tapi dengan style modern
  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted": 
        return { style: "bg-emerald-50 text-emerald-600 border-emerald-100", icon: <CheckCircle2 className="w-3 h-3"/>, label: "Diterima" };
      case "rejected": 
        return { style: "bg-red-50 text-red-600 border-red-100", icon: <XCircle className="w-3 h-3"/>, label: "Ditolak" };
      case "interview": 
        return { style: "bg-blue-50 text-blue-600 border-blue-100", icon: <Briefcase className="w-3 h-3"/>, label: "Wawancara" };
      default: 
        // Pending ikut tema Orange
        return { style: "bg-orange-50 text-[#F04E30] border-orange-100", icon: <Clock className="w-3 h-3"/>, label: "Menunggu" };
    }
  };

  // --- HANDLERS ---
  const handleViewDetail = (app) => {
    setSelectedApp(app);
    setIsEditMode(false); 
    setEditFormData({ cover_letter: app.cover_letter, resume_url: app.resume_url });
  };

  const handleCancelApplication = (id) => {
    if (confirm("Yakin ingin menarik lamaran ini?")) {
      setApplications(prev => prev.filter(app => app.id !== id));
      setSelectedApp(null);
    }
  };

  const handleSaveChanges = () => {
    setApplications(prev => prev.map(app => 
      app.id === selectedApp.id ? { ...app, ...editFormData } : app
    ));
    setSelectedApp(prev => ({ ...prev, ...editFormData })); 
    setIsEditMode(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-gray-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              Pendaftaran Saya
            </h1>
            <p className="text-gray-500 text-sm mt-1">Aktifitas pendaftaran magang anda</p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#F04E30] transition-colors" />
            <input 
              type="text" 
              placeholder="Cari posisi atau perusahaan..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* --- FILTER TABS (Modern Pills) --- */}
        <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
          <div className="flex gap-2 p-1 bg-white border border-gray-100 rounded-xl shadow-sm">
            {['all', 'pending', 'interview', 'accepted', 'rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap transition-all duration-300
                  ${activeTab === tab 
                    ? "bg-gradient-to-r from-[#F04E30] to-[#d64225] text-white shadow-md shadow-orange-500/30" 
                    : "text-gray-500 hover:text-[#F04E30] hover:bg-orange-50"}
                `}
              >
                {tab === 'all' ? 'Semua' : getStatusBadge(tab).label}
              </button>
            ))}
          </div>
        </div>

        {/* --- GRID CONTENT (Compact) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => {
              const statusData = getStatusBadge(app.status);
              return (
                <div 
                  key={app.id} 
                  onClick={() => handleViewDetail(app)}
                  className="group bg-white rounded-2xl border border-gray-100 p-5 hover:border-[#F04E30]/30 hover:shadow-[0_8px_30px_rgb(240,78,48,0.08)] transition-all cursor-pointer relative flex flex-col h-full"
                >
                  {/* Header Card */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center text-gray-700 font-bold text-xl group-hover:from-[#F04E30] group-hover:to-[#d64225] group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm">
                      {app.logo_initial}
                    </div>
                    <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1 ${statusData.style}`}>
                      {statusData.icon}
                      {statusData.label}
                    </div>
                  </div>

                  {/* Body Card */}
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-gray-900 leading-tight group-hover:text-[#F04E30] transition-colors mb-1">
                      {app.internship_title}
                    </h3>
                    <div className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {app.company_name}
                    </div>
                  </div>

                  {/* Footer Card */}
                  <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400 font-medium">
                    <div className="flex gap-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {app.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {new Date(app.applied_at).toLocaleDateString('id-ID', {day:'numeric', month:'short'})}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#F04E30] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Filter className="w-6 h-6 text-[#F04E30]/60" />
              </div>
              <h3 className="text-gray-900 font-bold">Tidak ada lamaran ditemukan</h3>
              <p className="text-gray-500 text-sm">Coba ubah filter atau kata kunci pencarian Anda.</p>
            </div>
          )}
        </div>

      </div>

      {/* --- COMPACT MODAL --- */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[90vh] overflow-hidden">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-50 bg-white flex justify-between items-center sticky top-0 z-10">
              <div>
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide">Detail Lamaran</h2>
              </div>
              <button 
                onClick={() => setSelectedApp(null)} 
                className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              
              {/* Top Section */}
              <div className="flex gap-4 items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F04E30] to-[#d64225] flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-orange-500/20 shrink-0">
                  {selectedApp.logo_initial}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug">{selectedApp.internship_title}</h3>
                  <p className="text-sm text-gray-500 font-medium">{selectedApp.company_name}</p>
                  <div className="flex items-center gap-2 mt-2">
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(selectedApp.status).style}`}>
                        {getStatusBadge(selectedApp.status).label}
                     </span>
                     <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3"/> {new Date(selectedApp.applied_at).toLocaleDateString()}
                     </span>
                  </div>
                </div>
              </div>

              {/* Editable Content */}
              <div className="space-y-4">
                {/* Resume Link */}
                <div className="group">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Link CV / Portfolio</label>
                  {isEditMode ? (
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] outline-none transition-all"
                      value={editFormData.resume_url}
                      onChange={(e) => setEditFormData({...editFormData, resume_url: e.target.value})}
                    />
                  ) : (
                    <a 
                      href={selectedApp.resume_url} 
                      target="_blank" 
                      className="flex items-center gap-2 text-sm text-[#F04E30] font-medium hover:underline bg-orange-50/50 p-2.5 rounded-lg border border-orange-100"
                    >
                      <LinkIcon className="w-3.5 h-3.5" />
                      <span className="truncate">{selectedApp.resume_url}</span>
                    </a>
                  )}
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Cover Letter</label>
                  {isEditMode ? (
                    <textarea 
                      rows={5}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] outline-none transition-all resize-none leading-relaxed"
                      value={editFormData.cover_letter}
                      onChange={(e) => setEditFormData({...editFormData, cover_letter: e.target.value})}
                    />
                  ) : (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                      {selectedApp.cover_letter}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 border-t border-gray-50 bg-white flex justify-between items-center z-10">
              <button 
                onClick={() => handleCancelApplication(selectedApp.id)}
                className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors px-2 py-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Batalkan</span>
              </button>

              {selectedApp.status === 'pending' ? (
                isEditMode ? (
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setIsEditMode(false)}
                      className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Batal
                    </button>
                    <button 
                      onClick={handleSaveChanges}
                      className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#F04E30] to-[#d64225] hover:shadow-lg hover:shadow-orange-500/30 rounded-lg transition-all transform active:scale-95"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsEditMode(true)}
                    className="px-4 py-2 text-xs font-bold text-[#F04E30] border border-[#F04E30]/30 hover:bg-orange-50 rounded-lg flex items-center gap-2 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Lamaran
                  </button>
                )
              ) : (
                <span className="text-xs text-gray-400 italic bg-gray-50 px-3 py-1.5 rounded-md">
                  Status {getStatusBadge(selectedApp.status).label} (Read-only)
                </span>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}