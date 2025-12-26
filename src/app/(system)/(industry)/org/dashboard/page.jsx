"use client";

import React from "react";
import {
  Briefcase,
  Users,
  Calendar,
  Clock,
  CheckCircle2,
  MoreHorizontal,
  Plus,
  Building2,
  Zap,
  TrendingUp,
  Sparkles,
  BarChart3,
  Bell,
  Settings,
  UserPlus,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// --- DATA DUMMY INDUSTRY ---

const statsData = [
  {
    title: "Pengajuan Magang",
    value: "342",
    change: "+12% dari batch lalu",
    icon: Users,
    gradient: "from-[#F04E30] to-[#F9A01B]",
  },
  {
    title: "Lowongan Aktif",
    value: "8",
    change: "3 Menunggu approval",
    icon: Briefcase,
    gradient: "from-[#F9A01B] to-[#FFD200]",
  },
  {
    title: "Peserta Magang",
    value: "24",
    change: "Batch 4 - Terisi 80%",
    icon: UserPlus,
    gradient: "from-[#F04E30] to-[#F9A01B]",
  },
  {
    title: "Employer Brand",
    value: "4.8",
    change: "Skala 5.0 (Sangat Baik)",
    icon: Sparkles,
    gradient: "from-[#F9A01B] to-[#FFD200]",
  },
];

const applicants = [
  {
    id: 1,
    name: "Andi Wijaya",
    university: "Univ. Indonesia",
    position: "UI/UX Designer",
    status: "Review",
    date: "2 Jam lalu",
    initial: "AW",
  },
  {
    id: 2,
    name: "Siti Aminah",
    university: "ITB",
    position: "Frontend Dev",
    status: "Interview",
    date: "5 Jam lalu",
    initial: "SA",
  },
  {
    id: 3,
    name: "Budi Santoso",
    university: "UGM",
    position: "Data Analyst",
    status: "Ditolak",
    date: "Kemarin",
    initial: "BS",
  },
];

export default function IndustryDashboard() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] dark:bg-[#09090B] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8 p-4 md:p-8">
        {/* 1. HEADER SECTION (Fokus HR/Owner) */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                Dashboard
              </span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Selamat datang kembali, Klinik Gigi Mahameru
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full dark:bg-slate-900 dark:border-slate-800"
            >
              <Bell className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full dark:bg-slate-900 dark:border-slate-800"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2 hidden md:block"></div>
            <Button className="rounded-xl bg-gradient-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 text-white border-0 shadow-md">
              <Plus className="w-4 h-4 mr-2" />
              Pasang Lowongan
            </Button>
          </div>
        </div>

        {/* 2. RECRUITMENT PROGRESS HERO */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1E293B] to-[#0F172A] p-6 md:p-10 text-white shadow-lg">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-[#F04E30]/20 blur-3xl"></div>

          <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center justify-between">
            <div className="space-y-4 max-w-xl">
              {/* <Badge className="bg-[#F04E30] text-white border-none px-3 py-1 rounded-lg text-[10px] uppercase font-bold tracking-widest">
                <BarChart3 className="w-3 h-3 mr-2" /> Kuota Batch 4: Winter 2025
              </Badge> */}
              <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                Rekrutmen Hampir Selesai, <br className="hidden md:block" />{" "}
                Sisa 5 Slot Peserta Magang
              </h2>
              <p className="text-white/60 text-sm md:text-base font-normal leading-relaxed">
                Tingkatkan eksposur lowongan Anda untuk mendapatkan talenta
                terbaik dari universitas mitra sebelum periode batch berakhir.
              </p>
              <div className="flex gap-3 pt-2">
                <Button className="bg-gradient-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 rounded-xl font-semibold px-6 border-none shadow-sm">
                  Review Penngajuan
                </Button>
                <Button
                  variant="outline"
                  className="rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold"
                >
                  Report
                </Button>
              </div>
            </div>

            <div className="w-full lg:w-80 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-slate-300">
                  Target Rekrutmen
                </span>
                <span className="text-xl font-bold">82%</span>
              </div>
              <Progress value={82} className="h-2 bg-white/10 mb-6" />
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Kebutuhan</span>
                  <span className="font-bold">30 Orang</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Tersertifikasi</span>
                  <span className="font-bold text-green-400">25 Orang</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. STATS SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div
                  className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.gradient} text-white shadow-sm`}
                >
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Performa
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold dark:text-white">
                  {stat.value}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.title}
                </p>
              </div>
              <p className="mt-3 text-[10px] text-[#F04E30] font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* 4. MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Applicants */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
              <div className="p-5 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-semibold text-base">
                  Pengajuan Perlu Review
                </h3>
                <Button
                  variant="link"
                  size="sm"
                  className="text-[#F04E30] font-bold p-0"
                >
                  Semua
                </Button>
              </div>
              <div className="divide-y divide-slate-50 dark:divide-slate-800">
                {applicants.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-sm border border-slate-200 dark:border-slate-700">
                        <AvatarFallback>{app.initial}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-sm dark:text-white">
                          {app.name}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {app.university} • {app.position}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusBadge status={app.status} />
                      <div className="text-[10px] text-slate-400 font-medium hidden md:block">
                        {app.date}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-400"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Division Efficiency Mini
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 { div: "Teknologi", slot: "8/10", color: "from-[#F04E30] to-[#F9A01B]" },
                 { div: "Marketing", slot: "4/5", color: "from-[#F9A01B] to-[#FFD200]" }
               ].map((item, i) => (
                 <div key={i} className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="text-[10px] font-bold border-slate-200">{item.slot} Slot</Badge>
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Divisi {item.div}</h4>
                    <Progress value={(i === 0 ? 80 : 75)} className="h-1.5 mb-4" />
                    <Button className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-none transition-all text-xs font-bold shadow-none">
                      Kelola Divisi
                    </Button>
                 </div>
               ))}
            </div> */}
          </div>

          <div className="space-y-6">
            {/* Interview Sidebar */}
            <div className="p-6 rounded-2xl bg-[#0F172A] text-white shadow-lg border border-slate-800">
              <h3 className="font-semibold text-base mb-6 flex items-center gap-2 text-[#F9A01B]">
                <Calendar className="w-4 h-4" /> Jadwal Interview
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-[#F9A01B] uppercase tracking-wider">
                      Interview User
                    </span>
                    <Badge className="bg-orange-500/20 text-orange-400 border-none text-[9px]">
                      Online
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-sm mt-1">
                    Andi Wijaya (UI/UX)
                  </h4>
                  <div className="flex items-center gap-2 mt-4 text-[10px] text-slate-400">
                    <Clock className="w-3 h-3" /> Hari ini, 14:00 WIB
                  </div>
                  <Button className="w-full mt-4 bg-white text-slate-900 hover:bg-slate-100 border-none h-8 text-xs font-bold rounded-lg shadow-sm">
                    Mulai Meeting
                  </Button>
                </div>
              </div>
            </div>

            {/* Industry Tips Section */}
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
              <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#F04E30]" /> Industry Insights
              </h3>
              <div className="space-y-4">
                {[
                  "Trend Kebutuhan Talenta Digital 2025",
                  "Cara Membuat Program Magang Efektif",
                  "Regulasi Terbaru Mengenai Peserta Magang",
                ].map((tip, i) => (
                  <div
                    key={i}
                    className="flex gap-3 group cursor-pointer items-start"
                  >
                    <div className="mt-1">
                      <ArrowUpRight className="w-3 h-3 text-[#F04E30]" />
                    </div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-[#F04E30] transition-colors leading-relaxed">
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
              <Button
                variant="link"
                className="w-full mt-4 text-[#F9A01B] text-[10px] font-bold p-0 h-auto"
              >
                Library HR
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Interview:
      "bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-900/50",
    Review:
      "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-900/50",
    Ditolak:
      "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
  };
  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight border ${styles[status]}`}
    >
      {status}
    </span>
  );
}
