"use client";

import React from "react";
import {
  Briefcase,
  FileText,
  Users,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
  Search,
  Building2,
  Zap,
  AlertCircle,
  Sparkles,
  GraduationCap,
  Bell,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// --- DATA DUMMY ---

const statsData = [
  {
    title: "Total Lamaran",
    value: "14",
    change: "+2 minggu ini",
    icon: FileText,
    gradient: "from-[#F04E30] to-[#F9A01B]",
  },
  {
    title: "Profil Dilihat",
    value: "128",
    change: "Oleh 5 Perusahaan",
    icon: Users,
    gradient: "from-[#F9A01B] to-[#FFD200]",
  },
  {
    title: "Undangan Interview",
    value: "2",
    change: "1 Menunggu respon",
    icon: Calendar,
    gradient: "from-[#F04E30] to-[#F9A01B]",
  },
  {
    title: "Peluang Magang",
    value: "45",
    change: "Sesuai minatmu",
    icon: Briefcase,
    gradient: "from-[#F9A01B] to-[#FFD200]",
  },
];

const applications = [
  { id: 1, role: "UI/UX Designer", company: "Gojek", status: "Interview", date: "22 Des", initial: "G" },
  { id: 2, role: "Frontend Dev", company: "Traveloka", status: "Review", date: "20 Des", initial: "T" },
  { id: 3, role: "Product Manager", company: "Shopee", status: "Ditolak", date: "15 Des", initial: "S" },
];

export default function SeekerDashboard() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] dark:bg-[#09090B] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8 p-4 md:p-8">
        
        {/* 1. HEADER SECTION (Hanya Judul) */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
              Dashboard Member
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Kelola lamaran magang dan pantau progres karirmu
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="rounded-full dark:bg-slate-900 dark:border-slate-800">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full dark:bg-slate-900 dark:border-slate-800">
              <Settings className="w-4 h-4" />
            </Button>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2 hidden md:block"></div>
            <Button className="rounded-xl bg-gradient-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 text-white border-0 shadow-md">
              <Search className="w-4 h-4 mr-2" />
              Cari Magang
            </Button>
          </div>
        </div>

        {/* 2. PROFILE READINESS HERO */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#F04E30] to-[#F9A01B] p-6 md:p-10 text-white shadow-lg">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center justify-between">
            <div className="space-y-4 max-w-xl">
              <Badge className="bg-white/20 text-white border-none backdrop-blur-md px-3 py-1 rounded-lg text-[10px] uppercase font-bold">
                <Sparkles className="w-3 h-3 mr-2" /> Skor Profil: 75%
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                Lengkapi Profilmu untuk Menarik <br className="hidden md:block" /> Perhatian Rekruter
              </h2>
              <p className="text-white/80 text-sm md:text-base font-normal">
                Member dengan profil lengkap memiliki peluang 3x lebih besar untuk mendapatkan panggilan interview pertama mereka.
              </p>
              <Button className="bg-white text-[#F04E30] hover:bg-slate-50 rounded-xl font-semibold px-6 shadow-sm border-none">
                Perbarui Profil
              </Button>
            </div>

            <div className="w-full lg:w-80 bg-black/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
               <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-xl font-bold">75%</span>
               </div>
               <Progress value={75} className="h-2 bg-white/20 mb-6" />
               <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs">
                    <AlertCircle className="w-4 h-4 text-yellow-200 shrink-0" />
                    <span>Belum ada link Portfolio/Github</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-green-300 shrink-0" />
                    <span className="opacity-70">CV sudah diunggah</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* 3. STATS SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm transition-all duration-300">
              <div className="flex justify-between items-start">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.gradient} text-white shadow-sm`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Statistik</div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold dark:text-white">{stat.value}</h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
              </div>
              <p className="mt-3 text-[10px] text-[#F04E30] font-bold flex items-center gap-1">
                <Zap className="w-3 h-3 fill-[#F04E30]" /> {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* 4. MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Applications */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
              <div className="p-5 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-semibold text-base">Status Lamaran Terakhir</h3>
                <Button variant="link" size="sm" className="text-[#F04E30] font-bold p-0">Lihat Semua</Button>
              </div>
              <div className="divide-y divide-slate-50 dark:divide-slate-800">
                {applications.map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-sm">
                        <AvatarFallback>{app.initial}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-sm dark:text-white">{app.role}</h4>
                        <p className="text-xs text-slate-500">{app.company} • {app.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusBadge status={app.status} />
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations Mini */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[1, 2].map((i) => (
                 <div key={i} className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-[#F04E30]">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="text-[10px] border-slate-200 dark:border-slate-700">Internship</Badge>
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Software Engineer Intern</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">PT. Teknologi Maju • Jakarta</p>
                    <Button className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-gradient-to-r from-[#F04E30] to-[#F9A01B] hover:text-white text-slate-600 dark:text-slate-300 border-none transition-all text-xs font-bold shadow-none">
                      Lamar Sekarang
                    </Button>
                 </div>
               ))}
            </div>
          </div>

          <div className="space-y-6">
            {/* Interview Sidebar */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-lg dark:bg-slate-900 dark:border dark:border-slate-800">
               <h3 className="font-semibold text-base mb-6 flex items-center gap-2 text-[#F9A01B]">
                 <Calendar className="w-4 h-4" /> Agenda Terdekat
               </h3>
               <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] font-bold text-[#F9A01B] uppercase tracking-wider">Interview User</span>
                  <h4 className="font-semibold text-sm mt-1">Gojek - UI/UX Designer</h4>
                  <div className="flex items-center gap-2 mt-4 text-[10px] text-slate-400">
                    <Clock className="w-3 h-3" /> Besok, 10:00 WIB
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-[#F04E30] to-[#F9A01B] border-none h-8 text-xs font-bold rounded-lg shadow-sm">
                    Persiapan
                  </Button>
               </div>
            </div>

            {/* Tips Section */}
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
               <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
                 <GraduationCap className="w-4 h-4 text-[#F04E30]" /> Tips Karir
               </h3>
               <div className="space-y-4">
                  {[
                    "Optimasi LinkedIn dalam 10 Menit",
                    "Cara membuat Portfolio menarik",
                    "Etika kirim email ke HRD"
                  ].map((tip, i) => (
                    <div key={i} className="flex gap-3 group cursor-pointer items-center">
                      <div className="w-6 h-6 shrink-0 rounded bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-[#F04E30] font-bold text-[10px]">
                        {i+1}
                      </div>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-[#F04E30] transition-colors">
                        {tip}
                      </p>
                    </div>
                  ))}
               </div>
               <Button variant="link" className="w-full mt-4 text-[#F9A01B] text-[10px] font-bold p-0 h-auto">Selengkapnya</Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Interview: "bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-900/50",
    Review: "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-900/50",
    Ditolak: "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
  };
  return (
    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight border ${styles[status]}`}>
      {status}
    </span>
  );
}