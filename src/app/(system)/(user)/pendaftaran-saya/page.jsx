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
  FileText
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
    logo_initial: "T",
    color: "from-green-500 to-emerald-600"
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
    logo_initial: "G",
    color: "from-green-600 to-green-700"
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
    logo_initial: "T",
    color: "from-blue-400 to-blue-600"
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
    logo_initial: "S",
    color: "from-orange-500 to-red-500"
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
  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted": 
        return { 
          style: "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20", 
          icon: <CheckCircle2 className="w-3 h-3"/>, 
          label: "Diterima" 
        };
      case "rejected": 
        return { 
          style: "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20", 
          icon: <XCircle className="w-3 h-3"/>, 
          label: "Ditolak" 
        };
      case "interview": 
        return { 
          style: "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20", 
          icon: <Briefcase className="w-3 h-3"/>, 
          label: "Wawancara" 
        };
      default: 
        // Pending
        return { 
          style: "bg-orange-50 text-[#F04E30] border-orange-100 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20", 
          icon: <Clock className="w-3 h-3"/>, 
          label: "Menunggu" 
        };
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
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-100 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              Pendaftaran Saya
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Kelola dan pantau status lamaran magang Anda.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#F04E30] transition-colors" />
            <input 
              type="text" 
              placeholder="Cari posisi atau perusahaan..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* --- FILTER TABS --- */}
        <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
          <div className="flex gap-1.5 p-1 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm">
            {['all', 'pending', 'interview', 'accepted', 'rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  px-4 py-2 text-xs md:text-sm font-semibold rounded-lg whitespace-nowrap transition-all duration-300
                  ${activeTab === tab 
                    ? "bg-gradient-to-r from-[#F04E30] to-[#d64225] text-white shadow-md shadow-orange-500/20" 
                    : "text-gray-500 dark:text-gray-400 hover:text-[#F04E30] dark:hover:text-white hover:bg-orange-50 dark:hover:bg-gray-800"}
                `}
              >
                {tab === 'all' ? 'Semua Lamaran' : getStatusBadge(tab).label}
              </button>
            ))}
          </div>
        </div>

        {/* --- GRID CONTENT --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => {
              const statusData = getStatusBadge(app.status);
              return (
                <div 
                  key={app.id} 
                  onClick={() => handleViewDetail(app)}
                  className="group bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 hover:border-[#F04E30]/50 dark:hover:border-[#F04E30]/50 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 cursor-pointer relative flex flex-col h-full animate-in fade-in zoom-in-95"
                >
                  {/* Header Card */}
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.color || 'from-gray-100 to-gray-200'} border border-white/20 shadow-inner flex items-center justify-center text-white font-bold text-xl`}>
                      {app.logo_initial}
                    </div>
                    <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 shadow-sm ${statusData.style}`}>
                      {statusData.icon}
                      {statusData.label}
                    </div>
                  </div>

                  {/* Body Card */}
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 leading-tight group-hover:text-[#F04E30] transition-colors mb-1.5 line-clamp-1">
                      {app.internship_title}
                    </h3>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {app.company_name}
                    </div>
                  </div>

                  {/* Footer Card */}
                  <div className="mt-5 pt-4 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 font-medium">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3" /> {app.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" /> {new Date(app.applied_at).toLocaleDateString('id-ID', {day:'numeric', month:'short'})}
                      </span>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-1 rounded-md group-hover:bg-[#F04E30] group-hover:text-white transition-colors">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-20 text-center bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
              <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Filter className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-gray-900 dark:text-white font-bold text-lg">Tidak ada lamaran ditemukan</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Coba ubah filter atau kata kunci pencarian Anda.</p>
            </div>
          )}
        </div>

      </div>

      {/* --- DETAIL MODAL --- */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 dark:bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[90vh] overflow-hidden border border-gray-100 dark:border-gray-800 animate-in zoom-in-95 duration-300">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-50 dark:border-gray-800 bg-white dark:bg-gray-900 flex justify-between items-center sticky top-0 z-10">
              <div>
                <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Detail Lamaran</h2>
              </div>
              <button 
                onClick={() => setSelectedApp(null)} 
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              
              {/* Top Section */}
              <div className="flex gap-5 items-start mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedApp.color || 'from-gray-400 to-gray-500'} flex items-center justify-center text-white font-bold text-3xl shadow-lg shrink-0`}>
                  {selectedApp.logo_initial}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">{selectedApp.internship_title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">{selectedApp.company_name}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                     <span className={`text-[10px] font-bold px-2.5 py-1 rounded border ${getStatusBadge(selectedApp.status).style} flex items-center gap-1.5`}>
                        {getStatusBadge(selectedApp.status).icon}
                        {getStatusBadge(selectedApp.status).label}
                     </span>
                     <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded border border-gray-100 dark:border-gray-700">
                        <Clock className="w-3 h-3"/> {new Date(selectedApp.applied_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}
                     </span>
                  </div>
                </div>
              </div>

              {/* Editable Content */}
              <div className="space-y-6">
                
                {/* Resume Link */}
                <div className="group">
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-gray-200 mb-2">
                    <LinkIcon className="w-3.5 h-3.5 text-[#F04E30]" /> Link CV / Portfolio
                  </label>
                  {isEditMode ? (
                    <input 
                      type="text" 
                      className="w-full px-3 py-2.5 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] outline-none transition-all"
                      value={editFormData.resume_url}
                      onChange={(e) => setEditFormData({...editFormData, resume_url: e.target.value})}
                    />
                  ) : (
                    <a 
                      href={selectedApp.resume_url} 
                      target="_blank" 
                      className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 font-medium hover:text-[#F04E30] dark:hover:text-[#F04E30] bg-gray-50 dark:bg-gray-800/50 hover:bg-orange-50 dark:hover:bg-orange-900/10 p-3 rounded-xl border border-gray-100 dark:border-gray-800 transition-all group-hover:border-[#F04E30]/30"
                    >
                      <div className="p-1.5 bg-white dark:bg-gray-900 rounded-md shadow-sm">
                         <LinkIcon className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate flex-1">{selectedApp.resume_url}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </a>
                  )}
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-gray-200 mb-2">
                    <FileText className="w-3.5 h-3.5 text-[#F04E30]" /> Cover Letter
                  </label>
                  {isEditMode ? (
                    <textarea 
                      rows={5}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] outline-none transition-all resize-none leading-relaxed"
                      value={editFormData.cover_letter}
                      onChange={(e) => setEditFormData({...editFormData, cover_letter: e.target.value})}
                    />
                  ) : (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800 text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                      {selectedApp.cover_letter}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 border-t border-gray-50 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900 flex justify-between items-center z-10">
              <button 
                onClick={() => handleCancelApplication(selectedApp.id)}
                className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors px-2 py-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Tarik Lamaran</span>
              </button>

              {selectedApp.status === 'pending' ? (
                isEditMode ? (
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setIsEditMode(false)}
                      className="px-4 py-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors"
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
                    className="px-4 py-2 text-xs font-bold text-[#F04E30] dark:text-[#F04E30] border border-[#F04E30]/30 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg flex items-center gap-2 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Lamaran
                  </button>
                )
              ) : (
                <span className="text-xs font-medium text-gray-400 dark:text-gray-500 italic flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Lamaran sedang diproses
                </span>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}