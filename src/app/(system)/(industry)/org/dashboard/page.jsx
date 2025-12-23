"use client";

import React from "react";
import Link from "next/link";
import { 
  Users, Briefcase, FileText, Wallet, TrendingUp, 
  BarChart3, Calendar, ChevronRight, UserPlus, Star, 
  Building2, AlertCircle, ArrowUpRight, Plus, 
  CheckCircle, Clock, PieChart, Activity
} from "lucide-react";

// --- EXTENDED MOCK DATA ---

const COMPANY = {
  name: "Klinik Gigi Mahameru",
  owner: "Luqman Hakim",
  batch: "Batch 4 - Winter 2025",
  activeVacancies: 5,
  pendingApplicants: 128,
};

const STATS = [
  { label: "Total Interns", value: "24", sub: "4 Divisi", icon: Users, color: "text-blue-600", bg: "bg-blue-50", trend: "+2" },
  { label: "Avg. Performance", value: "88%", sub: "Skala 100", icon: Activity, color: "text-green-600", bg: "bg-green-50", trend: "+5%" },
  { label: "Attendance", value: "96.4%", sub: "Bulan ini", icon: CheckCircle, color: "text-purple-600", bg: "bg-purple-50", trend: "+0.2%" },
  { label: "Monthly Budget", value: "45.5jt", sub: "Payroll", icon: Wallet, color: "text-orange-600", bg: "bg-orange-50", trend: "-2%" },
];

const RECRUITMENT_DATA = [
  { month: "Sep", value: 45 },
  { month: "Okt", value: 52 },
  { month: "Nov", value: 89 },
  { month: "Des", value: 65 },
  { month: "Jan", value: 78 },
];

const DIVISIONS = [
  { name: "Frontend Eng.", count: 8, color: "bg-blue-500", width: "w-[75%]" },
  { name: "UI/UX Design", count: 4, color: "bg-purple-500", width: "w-[40%]" },
  { name: "Digital Marketing", count: 12, color: "bg-orange-500", width: "w-[90%]" },
];

const RECENT_APPLICANTS = [
  { id: 1, name: "Andi Wijaya", pos: "Mobile Dev", univ: "UI", status: "Interview", date: "2 Jam lalu" },
  { id: 2, name: "Rina Putri", pos: "UI/UX Designer", univ: "ITB", status: "Review", date: "5 Jam lalu" },
  { id: 3, name: "Dimas Pratama", pos: "Data Analyst", univ: "UGM", status: "Review", date: "Kemarin" },
];

const TOP_INTERNS = [
  { name: "Luqman Hakim", score: 98, img: "https://i.pravatar.cc/150?u=1" },
  { name: "Siti Aminah", score: 95, img: "https://i.pravatar.cc/150?u=2" },
  { name: "Budi Santoso", score: 92, img: "https://i.pravatar.cc/150?u=3" },
];

export default function OwnerDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 font-sans text-slate-900">
      
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
              Dashboard
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Kelola lamaran magang dan pantau progres karirmu
            </p>
          </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm">
            <Plus size={18} /> Pasang Lowongan
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN (8 Units) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STATS GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                    <stat.icon size={20} />
                  </div>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {stat.trend}
                  </span>
                </div>
                <p className="text-2xl font-bold tracking-tight group-hover:scale-105 transition-transform">{stat.value}</p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* MAIN CHART & TREND */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-700">Tren Rekrutmen</h3>
                <p className="text-xs text-slate-400 font-medium">Data volume pelamar masuk 5 bulan terakhir</p>
              </div>
              <select className="text-xs font-bold bg-slate-50 border-none rounded-lg focus:ring-0 cursor-pointer">
                <option>Semester 1</option>
                <option>Semester 2</option>
              </select>
            </div>
            
            <div className="p-6">
              <div className="flex items-end justify-between gap-2 h-40">
                {RECRUITMENT_DATA.map((item, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                    <div className="w-full relative flex items-end justify-center h-full group">
                      {/* Tooltip on hover */}
                      <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[10px] py-1 px-2 rounded-md font-bold mb-1">
                        {item.value}
                      </div>
                      <div 
                        className="w-full max-w-[40px] bg-slate-100 rounded-t-lg group-hover:bg-blue-100 transition-colors absolute h-full" 
                      />
                      <div 
                        className="w-full max-w-[40px] bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative z-10 transition-all duration-1000 group-hover:from-blue-500"
                        style={{ height: `${(item.value / 100) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 group-hover:text-blue-600">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TABLE APPLICANTS */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-700">Pelamar Terbaru</h3>
              <button className="text-xs font-bold text-blue-600 hover:text-blue-700">Lihat Semua</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[10px] uppercase text-slate-400 font-bold border-b border-slate-50">
                    <th className="px-6 py-4">Nama & Kampus</th>
                    <th className="px-6 py-4">Posisi</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {RECENT_APPLICANTS.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-3">
                        <div className="text-sm font-bold text-slate-800">{app.name}</div>
                        <div className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">{app.univ} • {app.date}</div>
                      </td>
                      <td className="px-6 py-3 text-sm font-medium text-slate-600">{app.pos}</td>
                      <td className="px-6 py-3">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          app.status === 'Interview' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right">
                        <button className="text-xs font-bold text-slate-400 hover:text-blue-600 border border-slate-200 hover:border-blue-200 px-3 py-1 rounded-lg transition-all">
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (4 Units) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* TOP PERFORMERS WIDGET */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Star size={16} className="text-yellow-400 fill-yellow-400" /> Star Interns
              </h3>
              <PieChart size={16} className="text-slate-300" />
            </div>
            <div className="space-y-4">
              {TOP_INTERNS.map((intern, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={intern.img} alt="" className="size-10 rounded-full object-cover ring-2 ring-slate-50" />
                      <div className="absolute -bottom-1 -right-1 size-4 bg-green-500 border-2 border-white rounded-full" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{intern.name}</p>
                      <div className="flex items-center gap-1">
                        <div className="h-1 w-12 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500" style={{ width: `${intern.score}%` }} />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">{intern.score}%</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
          </div>

          {/* DISTRIBUTION CHART */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
             <h3 className="font-bold text-sm uppercase tracking-wider text-slate-700 mb-5">Distribusi Per Divisi</h3>
             <div className="space-y-5">
                {DIVISIONS.map((div, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-end mb-1.5">
                       <span className="text-xs font-bold text-slate-600">{div.name}</span>
                       <span className="text-[10px] font-bold text-slate-400">{div.count} Orang</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                       <div className={`h-full ${div.color} transition-all duration-1000`} style={{ width: div.width.match(/\d+/)?.[0] + '%' }}></div>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* FINANCIAL CARD */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden group">
            <TrendingUp className="absolute -right-4 -top-4 size-24 opacity-20 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mb-1">Estimasi ROI Magang</p>
              <h4 className="text-2xl font-bold mb-1">+24.8%</h4>
              <p className="text-xs text-blue-100/80 leading-relaxed mb-4">
                Peningkatan output produksi dibandingkan periode sebelumnya.
              </p>
              <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold transition-all backdrop-blur-sm">
                Lihat Laporan Efisiensi
              </button>
            </div>
          </div>

          {/* NOTIFICATION BOX */}
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex gap-3">
             <AlertCircle className="text-orange-600 shrink-0" size={18} />
             <div>
                <p className="text-xs font-bold text-orange-900">Perhatian Payroll</p>
                <p className="text-[10px] text-orange-700 mt-0.5 font-medium">
                  Ada 3 peserta magang belum melengkapi data rekening. Segera validasi sebelum tgl 25.
                </p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}