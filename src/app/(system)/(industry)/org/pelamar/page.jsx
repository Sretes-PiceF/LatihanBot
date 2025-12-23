"use client";

import React, { useState } from "react";
import { 
  Search, 
  Download, 
  Plus, 
  Briefcase, 
  Calendar, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  BadgeCheck,
  User
} from "lucide-react";

// --- MOCK DATA ---
const APPLICANTS = [
  {
    id: 1,
    name: "Andi Pratama",
    email: "andi.pratama@gmail.com",
    position: "Frontend Engineer Intern",
    dept: "Dept. Teknologi",
    date: "24 Okt 2023",
    status: "Wawancara",
    avatar: "https://i.pravatar.cc/150?u=andi",
    statusColor: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
  },
  {
    id: 2,
    name: "Sarah Wijaya",
    email: "sarah.w@outlook.com",
    position: "UI/UX Designer Intern",
    dept: "Dept. Produk",
    date: "23 Okt 2023",
    status: "Baru",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    statusColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.s@gmail.com",
    position: "Backend Engineer Intern",
    dept: "Dept. Teknologi",
    date: "22 Okt 2023",
    status: "Review CV",
    avatar: null,
    statusColor: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
  },
  {
    id: 4,
    name: "Jessica Tan",
    email: "jessica.tan@yahoo.com",
    position: "Digital Marketing Intern",
    dept: "Dept. Pemasaran",
    date: "20 Okt 2023",
    status: "Ditolak",
    avatar: "https://i.pravatar.cc/150?u=jessica",
    statusColor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
  },
  {
    id: 5,
    name: "Michael Wong",
    email: "michael.wong@dev.io",
    position: "Frontend Engineer Intern",
    dept: "Dept. Teknologi",
    date: "19 Okt 2023",
    status: "Wawancara",
    avatar: "https://i.pravatar.cc/150?u=michael",
    statusColor: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
  }
];

const STATUS_FILTERS = [
  { label: "Semua", count: 48, active: true, color: "bg-orange-500" },
  { label: "Baru", count: 12, active: false, color: "bg-amber-400" },
  { label: "Review CV", count: 8, active: false, color: "bg-orange-400" },
  { label: "Wawancara", count: 15, active: false, color: "bg-purple-500" },
  { label: "Ditolak", count: 13, active: false, color: "bg-red-500" },
];

export default function DaftarPelamar() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#0f172a] min-h-screen p-4 lg:p-8 font-['Inter',sans-serif]">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* --- PAGE HEADING --- */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
         <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
              Daftar Pelamar
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Kelola lamaran magang yang masuk
            </p>
          </div>
          <div className="flex gap-3">
            <button className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 text-sm font-semibold hover:border-orange-300 transition-all shadow-sm">
              <Download size={18} className="group-hover:text-orange-500 transition-colors" /> Export CSV
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-orange-200 dark:shadow-none scale-100 hover:scale-[1.02] active:scale-95">
              <Search size={20} strokeWidth={3} /> Cari Pelamar
            </button>
          </div>
        </div>

        {/* --- FILTER & SEARCH SECTION --- */}
        <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Search */}
            <div className="md:col-span-5">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Pencarian Nama</label>
              <div className="relative group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={18} />
                <input 
                  type="text"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all placeholder:text-slate-400"
                  placeholder="Cari kandidat terbaik..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            {/* Position */}
            <div className="md:col-span-4">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Filter Posisi</label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select className="w-full pl-11 pr-8 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white appearance-none cursor-pointer focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none">
                  <option value="">Semua Lowongan</option>
                  <option value="frontend">Frontend Developer</option>
                  <option value="uiux">UI/UX Designer</option>
                </select>
              </div>
            </div>
            {/* Date */}
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Periode</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="date"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Status Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-5 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mr-2 uppercase tracking-tight">Status Aplikasi:</span>
            {STATUS_FILTERS.map((filter, idx) => (
              <button 
                key={idx}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter.active 
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-200 dark:shadow-none' 
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-orange-400 hover:text-orange-600'
                }`}
              >
                {filter.label === 'Semua' ? (
                  <BadgeCheck size={14} />
                ) : (
                  <span className={`size-2 rounded-full ${filter.color}`}></span>
                )}
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* --- MAIN DATA TABLE --- */}
        <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800">
                  <th className="p-5 pl-7 w-12 text-center">
                    <input type="checkbox" className="rounded-md border-slate-300 text-orange-500 focus:ring-orange-500 dark:bg-slate-800 dark:border-slate-700" />
                  </th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.1em]">Kandidat</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.1em]">Target Posisi</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.1em]">Tgl Masuk</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.1em]">Status Akun</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.1em] text-right pr-8">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {APPLICANTS.map((applicant) => (
                  <tr key={applicant.id} className="group hover:bg-orange-50/30 dark:hover:bg-orange-500/5 transition-all">
                    <td className="p-5 pl-7">
                       <input type="checkbox" className="rounded-md border-slate-300 text-orange-500 focus:ring-orange-500 dark:bg-slate-800 dark:border-slate-700" />
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        {applicant.avatar ? (
                          <div className="relative size-11 shrink-0">
                            <img src={applicant.avatar} alt={applicant.name} className="size-full rounded-full object-cover ring-2 ring-white dark:ring-slate-700 shadow-sm" />
                            <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
                          </div>
                        ) : (
                          <div className="size-11 rounded-full bg-gradient-to-br from-orange-100 to-yellow-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 font-bold text-sm flex items-center justify-center ring-2 ring-white dark:ring-slate-700">
                            <User size={18} />
                          </div>
                        )}
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-orange-600 transition-colors">{applicant.name}</span>
                          <span className="text-[11px] text-slate-400 font-medium">{applicant.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{applicant.position}</span>
                      <div className="text-[10px] font-bold text-slate-400 uppercase mt-0.5 tracking-tight">{applicant.dept}</div>
                    </td>
                    <td className="p-5 text-sm font-medium text-slate-600 dark:text-slate-400">
                      {applicant.date}
                    </td>
                    <td className="p-5">
                      <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${applicant.statusColor}`}>
                        {applicant.status}
                      </span>
                    </td>
                    <td className="p-5 pr-8 text-right">
                      <button className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 transition-all bg-orange-50 dark:bg-orange-500/10 px-4 py-2 rounded-xl group-hover:scale-105">
                        Profil <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* --- PAGINATION --- */}
          <div className="px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Menampilkan <span className="text-orange-600">1 - 5</span> dari <span className="text-slate-900 dark:text-white">48</span> Kandidat
            </p>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-orange-50 transition-colors text-slate-400 hover:text-orange-600">
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1">
                <button className="size-8 text-xs font-bold bg-gradient-to-r from-orange-500 to-yellow-400 text-white rounded-lg shadow-sm">1</button>
                <button className="size-8 text-xs font-bold text-slate-500 hover:text-orange-600 transition-colors">2</button>
                <button className="size-8 text-xs font-bold text-slate-500 hover:text-orange-600 transition-colors">3</button>
              </div>
              <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-orange-50 transition-colors text-slate-400 hover:text-orange-600">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}