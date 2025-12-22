"use client";

import React from "react";
import Link from "next/link";
import { 
  Users, Briefcase, FileText, Wallet, TrendingUp, Search, 
  BarChart3, Calendar, ChevronRight, UserPlus, Star, 
  Building2, CheckCircle2, AlertCircle, Clock, ArrowUpRight
} from "lucide-react";

// --- MOCK DATA UNTUK OWNER ---

const COMPANY = {
  name: "Klinik Gigi Mahameru",
  owner: "Luqman Hakim",
  totalInterns: 24,
  activeVacancies: 5,
  pendingApplicants: 128,
  monthlyCost: "Rp 45.500.000",
};

const STATS_CARDS = [
  { label: "Total Peserta Magang", value: "24 Orang", sub: "Aktif di 4 Divisi", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Lowongan Aktif", value: "5 Posisi", sub: "840 Total Kunjungan", icon: Briefcase, color: "text-purple-600", bg: "bg-purple-50" },
  { label: "Pelamar Baru", value: "128 Orang", sub: "+12 dalam 24 jam terakhir", icon: UserPlus, color: "text-orange-600", bg: "bg-orange-50" },
  { label: "Total Budget Magang", value: "Rp 45.5jt", sub: "Periode Desember 2025", icon: Wallet, color: "text-green-600", bg: "bg-green-50" },
];

const RECRUITMENT_TREND = [
  { month: "Sep", count: 45, height: "h-20" },
  { month: "Okt", count: 52, height: "h-24" },
  { month: "Nov", count: 89, height: "h-36" }, // Peak
  { month: "Des", count: 65, height: "h-28" },
];

const TOP_INTERNS = [
  { name: "Luqman Hakim", division: "Frontend", score: 98, img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" },
  { name: "Siti Aminah", division: "UI/UX", score: 95, img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" },
  { name: "Budi Santoso", division: "Backend", score: 92, img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob" },
];

const RECENT_APPLICANTS = [
  { id: 1, name: "Andi Wijaya", position: "Mobile Developer", university: "Univ Indonesia", status: "Review" },
  { id: 2, name: "Rina Putri", position: "Content Creator", university: "ITB", status: "Interview" },
  { id: 3, name: "Dimas Pratama", position: "Data Analyst", university: "UGM", status: "Review" },
];

export default function OwnerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-6">
      
      {/* --- SECTION 1: WELCOME & QUICK ACTIONS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <Building2 className="size-4 text-orange-600" />
                 <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">{COMPANY.name}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Halo, Bapak {COMPANY.owner}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Perusahaan Anda sedang berkembang. Ada <span className="font-bold text-orange-600">{COMPANY.pendingApplicants} pelamar</span> yang menunggu review Anda.
              </p>
            </div>
            <Link href="/jobs/create" className="hidden md:flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-800 transition-all">
               <PlusIcon className="size-4" /> Pasang Lowongan
            </Link>
          </div>

          <div className="mt-8 flex gap-4 border-t pt-6">
             <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs text-gray-600 font-medium">Sistem Recruitment: <span className="text-green-600">Aktif</span></span>
             </div>
             <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-blue-500"></div>
                <span className="text-xs text-gray-600 font-medium">Sesi Magang: <span className="text-blue-600">Batch 4 (Ongoing)</span></span>
             </div>
          </div>
        </div>

        {/* Quick Analytics Card */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between overflow-hidden relative">
           <TrendingUp className="absolute -right-4 -top-4 size-32 opacity-10" />
           <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Total ROI Magang</p>
              <h2 className="text-3xl font-extrabold tracking-tight">+24%</h2>
              <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                 <ArrowUpRight className="size-3" /> Efisiensi meningkat
              </p>
           </div>
           <button className="w-full mt-6 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-xl font-bold text-sm transition-all border border-white/10">
              Unduh Laporan HR
           </button>
        </div>
      </div>

      {/* --- SECTION 2: KEY BUSINESS STATS --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {STATS_CARDS.map((stat, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
               <div className={`p-2 w-fit rounded-lg ${stat.bg} ${stat.color} mb-4`}>
                  <stat.icon className="size-5" />
               </div>
               <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
               <p className="text-sm font-medium text-gray-500">{stat.label}</p>
               <div className="mt-2 pt-2 border-t border-gray-50">
                  <span className="text-[10px] text-gray-400 font-medium">{stat.sub}</span>
               </div>
            </div>
         ))}
      </div>

      {/* --- SECTION 3: MAIN MANAGEMENT CONTENT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Recruitment & Applicants */}
        <div className="lg:col-span-8 space-y-6">
           
           {/* Applicant Chart */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-8">
                 <div>
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                       <BarChart3 className="size-5 text-gray-400" />
                       Tren Pelamar Baru
                    </h3>
                    <p className="text-xs text-gray-500">Statistik jumlah pelamar 4 bulan terakhir</p>
                 </div>
                 <button className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                    Detail Analytics
                 </button>
              </div>

              <div className="flex items-end justify-between gap-8 h-48 px-4">
                 {RECRUITMENT_TREND.map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-3 group">
                       <div className="relative w-full flex items-end justify-center h-full bg-gray-50 rounded-xl overflow-hidden">
                          <div 
                             className={`w-full max-w-[50px] bg-gradient-to-t from-gray-900 to-gray-600 transition-all duration-700 rounded-t-lg group-hover:from-orange-600 group-hover:to-orange-400 ${item.height}`}
                          ></div>
                          <span className="absolute -top-6 text-[10px] font-bold text-gray-400 group-hover:text-orange-600">
                             {item.count} Pelamar
                          </span>
                       </div>
                       <span className="text-xs font-bold text-gray-600">{item.month}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Table Pelamar Terbaru */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <FileText className="size-5 text-gray-400" />
                    Pelamar Perlu Review
                 </h3>
                 <Link href="/applicants" className="text-xs font-bold text-gray-500 hover:text-orange-600">Lihat Semua</Link>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                       <tr>
                          <th className="px-6 py-3">Nama Lengkap</th>
                          <th className="px-6 py-3">Posisi</th>
                          <th className="px-6 py-3">Asal Kampus</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3">Aksi</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {RECENT_APPLICANTS.map((applicant) => (
                          <tr key={applicant.id} className="hover:bg-gray-50/50 transition-colors">
                             <td className="px-6 py-4 text-sm font-bold text-gray-800">{applicant.name}</td>
                             <td className="px-6 py-4 text-sm text-gray-600">{applicant.position}</td>
                             <td className="px-6 py-4 text-xs text-gray-500">{applicant.university}</td>
                             <td className="px-6 py-4">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                                   applicant.status === 'Interview' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                                }`}>
                                   {applicant.status}
                                </span>
                             </td>
                             <td className="px-6 py-4 text-orange-600 font-bold text-xs cursor-pointer hover:underline">Review</td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>

        {/* RIGHT COLUMN: Performance & Schedule */}
        <div className="lg:col-span-4 space-y-6">
           
           {/* Top Performers (Star Interns) */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                 <Star className="size-4 text-yellow-500 fill-yellow-500" />
                 Intern Terbaik Batch Ini
              </h3>
              <div className="space-y-4">
                 {TOP_INTERNS.map((intern, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-50 bg-gray-50/30">
                       <img src={intern.img} alt={intern.name} className="size-10 rounded-full border-2 border-white shadow-sm" />
                       <div className="flex-1">
                          <p className="text-sm font-bold text-gray-800">{intern.name}</p>
                          <p className="text-[10px] text-gray-500">{intern.division} Division</p>
                       </div>
                       <div className="text-right">
                          <p className="text-sm font-extrabold text-orange-600">{intern.score}</p>
                          <p className="text-[8px] text-gray-400 uppercase font-bold">Score</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* Quick Stats: Diversity/Divisi */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4">Distribusi Divisi</h3>
              <div className="space-y-3">
                 <div>
                    <div className="flex justify-between text-xs mb-1 font-medium">
                       <span>Frontend Engineering</span>
                       <span>8 Orang</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                       <div className="h-full bg-orange-500 w-[70%]"></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-xs mb-1 font-medium">
                       <span>UI/UX Design</span>
                       <span>4 Orang</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-500 w-[30%]"></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-xs mb-1 font-medium">
                       <span>Digital Marketing</span>
                       <span>12 Orang</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-500 w-[90%]"></div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Info Box: Biaya & Pajak */}
           <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                 <AlertCircle className="size-5 text-orange-600 mt-0.5" />
                 <div>
                    <h4 className="text-sm font-bold text-orange-900">Info Pembayaran</h4>
                    <p className="text-xs text-orange-800/80 mt-1 leading-relaxed">
                       Pastikan untuk melakukan verifikasi data rekening 24 peserta magang sebelum tanggal 25 untuk proses payroll.
                    </p>
                    <button className="mt-3 text-xs font-bold text-orange-700 hover:underline">Kelola Payroll &rarr;</button>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
}

function PlusIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}