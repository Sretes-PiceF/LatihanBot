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
  ArrowUpRight,
  Search,
  Building2,
  MapPin,
  Trophy,
  Zap,
  BookOpen,
  AlertCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button"; // Asumsi pakai shadcn button
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge"; // Asumsi pakai shadcn badge
import { Progress } from "@/components/ui/progress"; // Asumsi pakai shadcn progress

// --- DATA DUMMY YANG DIPERBANYAK ---

// Data User saat ini (Sudah diterima magang)
const activeInternship = {
  company: "Tokopedia",
  role: "UI/UX Designer Intern",
  location: "Jakarta Selatan (Hybrid)",
  mentor: "William Tanuwijaya",
  startDate: "10 Agustus 2024",
  endDate: "10 Februari 2025",
  progress: 35, // 35% masa magang berjalan
  status: "Active",
};

const statsData = [
  {
    title: "Pengajuan Dikirim",
    value: "24",
    change: "+4 bulan ini",
    icon: FileText,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-100 dark:border-blue-900/30",
  },
  {
    title: "Dalam Review",
    value: "8",
    change: "Menunggu respon",
    icon: Clock,
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-900/20",
    border: "border-orange-100 dark:border-orange-900/30",
  },
  {
    title: "Panggilan Interview",
    value: "5",
    change: "2 Minggu ini",
    icon: Users,
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50 dark:bg-purple-900/20",
    border: "border-purple-100 dark:border-purple-900/30",
  },
  {
    title: "Tawaran Diterima",
    value: "1",
    change: "Tokopedia",
    icon: Trophy,
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-50 dark:bg-green-900/20",
    border: "border-green-100 dark:border-green-900/30",
  },
];

const chartData = [
  { name: "Mar", applications: 4, interview: 1 },
  { name: "Apr", applications: 8, interview: 2 },
  { name: "Mei", applications: 15, interview: 5 },
  { name: "Jun", applications: 10, interview: 3 },
  { name: "Jul", applications: 20, interview: 8 },
  { name: "Agu", applications: 5, interview: 2 }, // Turun karena sudah diterima
];

const recentApplications = [
  {
    id: 1,
    role: "UI/UX Designer",
    company: "Tokopedia",
    type: "Internship",
    date: "25 Juli 2024",
    status: "Diterima",
    logo: "/logos/tokopedia.webp", // Ganti dengan path logo asli
    initial: "T",
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  },
  {
    id: 2,
    role: "Frontend Engineer",
    company: "Gojek",
    type: "Internship",
    date: "20 Juli 2024",
    status: "Interview",
    initial: "G",
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  },
  {
    id: 3,
    role: "Product Designer",
    company: "Traveloka",
    type: "Fulltime",
    date: "18 Juli 2024",
    status: "Ditolak",
    initial: "Tr",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: 4,
    role: "React Native Dev",
    company: "Bank Jago",
    type: "Internship",
    date: "15 Juli 2024",
    status: "Review",
    initial: "J",
    color:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  },
  {
    id: 5,
    role: "System Analyst",
    company: "Telkom Indonesia",
    type: "Internship",
    date: "10 Juli 2024",
    status: "Ghosting", // Istilah umum user hehe
    initial: "TL",
    color: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300",
  },
];

const upcomingSchedule = [
  {
    id: 1,
    title: "Onboarding Session",
    company: "Tokopedia HQ",
    date: "10 Agu",
    time: "09:00 - 11:00",
    type: "Offline",
    urgent: true,
  },
  {
    id: 2,
    title: "Weekly Sync Mentor",
    company: "Google Meet",
    date: "12 Agu",
    time: "13:00 - 14:00",
    type: "Online",
    urgent: false,
  },
  {
    id: 3,
    title: "Technical Interview",
    company: "Gojek (Opsional)",
    date: "14 Agu",
    time: "15:30",
    type: "Online",
    urgent: false,
  },
];

// --- KOMPONEN PAGE ---

export default function UserDashboard() {
  return (
    <div className="space-y-6 p-4 md:p-8 animate-in fade-in duration-500">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Selamat datang kembali,{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-200"></span>
            Berikut ringkasan aktivitas magangmu.
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="h-10 rounded-xl bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Jadwal
          </Button>
          <Button className="h-10 rounded-xl bg-[#F04E30] hover:bg-[#d64225] text-white shadow-lg shadow-orange-500/20 border-0">
            <BookOpen className="w-4 h-4 mr-2" />
            Isi Logbook
          </Button>
        </div>
      </div>

      {/* 2. ACTIVE INTERNSHIP CARD (Highlight) */}
      {/* Kartu ini muncul karena user sudah dapat tempat magang */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:via-gray-900 dark:to-black p-6 md:p-8 text-white shadow-xl">
        {/* Dekorasi Background */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-[#F04E30] opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-blue-600 opacity-20 blur-3xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Badge className="bg-[#F04E30] hover:bg-[#F04E30] text-white border-none px-3 py-1">
                Active Intern
              </Badge>
              <span className="text-gray-400 text-sm flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {activeInternship.location}
              </span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">
                {activeInternship.company}
              </h2>
              <p className="text-lg text-gray-300 font-medium">
                {activeInternship.role}
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Mentor:{" "}
                <span className="text-white">{activeInternship.mentor}</span>
              </div>
              <div className="h-4 w-px bg-gray-700"></div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Berakhir:{" "}
                <span className="text-white">{activeInternship.endDate}</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/3 bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
            <div className="flex justify-between text-sm mb-2 font-medium">
              <span className="text-gray-300">Masa Magang</span>
              <span className="text-[#F04E30]">
                {activeInternship.progress}% Selesai
              </span>
            </div>
            <Progress
              value={activeInternship.progress}
              className="h-2.5 bg-gray-700"
            >
              <div
                className="bg-gradient-to-r from-[#F04E30] to-[#F9A01B] h-full transition-all"
                style={{ width: `${activeInternship.progress}%` }}
              />
            </Progress>
            <p className="text-xs text-gray-400 mt-3 leading-relaxed">
              Jangan lupa mengisi <b>Logbook Harian</b> agar sertifikat dapat
              diklaim tepat waktu.
            </p>
          </div>
        </div>
      </div>

      {/* 3. STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className={`p-5 bg-white dark:bg-gray-900 border ${stat.border} dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 group`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {stat.value}
                </h3>
              </div>
              <div
                className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}
              >
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-gray-500 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded font-medium mr-2">
                {stat.change}
              </span>
              <span>keterangan</span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KOLOM KIRI (CHART & TABLE) */}
        <div className="lg:col-span-2 space-y-6">
          {/* CHART SECTION */}
          <div className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Aktivitas Pengajuan
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Grafik performa pengajuan & interview 6 bulan terakhir.
                </p>
              </div>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F04E30" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#F04E30" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorInt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                    className="dark:stroke-gray-800"
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                      color: "#1f2937",
                    }}
                    itemStyle={{ color: "#1f2937" }}
                    cursor={{
                      stroke: "#F04E30",
                      strokeWidth: 1,
                      strokeDasharray: "4 4",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    name="Pengajuan"
                    stroke="#F04E30"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorApps)"
                  />
                  <Area
                    type="monotone"
                    dataKey="interview"
                    name="Interview"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorInt)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT APPLICATIONS TABLE */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Riwayat Pengajuan
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Update status terakhir
                </p>
              </div>
              <Button
                variant="ghost"
                className="text-[#F04E30] hover:text-[#d64225] hover:bg-orange-50 dark:hover:bg-orange-900/20"
              >
                Semua <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 font-medium border-b border-gray-100 dark:border-gray-800">
                  <tr>
                    <th className="px-6 py-4">Perusahaan</th>
                    <th className="px-6 py-4">Posisi</th>
                    <th className="px-6 py-4">Tanggal</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {recentApplications.map((app) => (
                    <tr
                      key={app.id}
                      className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className={`h-9 w-9 rounded-lg ${app.color}`}>
                            <AvatarFallback className="rounded-lg font-bold">
                              {app.initial}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <span className="font-semibold text-gray-900 dark:text-white block">
                              {app.company}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {app.type}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-300 font-medium">
                        {app.role}
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                        {app.date}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN (SIDE WIDGETS) */}
        <div className="space-y-6">
          {/* MENTOR WIDGET */}
          <div className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Mentor Kamu
              </h3>
              <Badge
                variant="outline"
                className="text-xs border-green-200 bg-green-50 text-green-700 dark:bg-green-900/30 dark:border-green-800 dark:text-green-400"
              >
                Online
              </Badge>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="h-12 w-12 border-2 border-white dark:border-gray-800 shadow-sm">
                <AvatarImage
                  src="/images/mentor-placeholder.jpg"
                  className="object-cover"
                />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                  WT
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-gray-900 dark:text-white">
                  {activeInternship.mentor}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Senior UX Lead @ Tokopedia
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 h-9 text-xs rounded-lg dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                {" "}
                Profil
              </Button>
              <Button className="flex-1 h-9 text-xs rounded-lg bg-blue-600 hover:bg-blue-700 text-white">
                Chat Mentor
              </Button>
            </div>
          </div>

          {/* UPCOMING SCHEDULE */}
          <div className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Jadwal Minggu Ini
              </h3>
              <MoreHorizontal className="w-5 h-5 text-gray-400 cursor-pointer" />
            </div>

            <div className="space-y-4">
              {upcomingSchedule.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 items-start p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 group hover:border-[#F04E30]/30 transition-colors"
                >
                  <div
                    className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border shadow-sm shrink-0 ${item.urgent ? "bg-red-50 border-red-100 text-red-600 dark:bg-red-900/20 dark:border-red-900/30 dark:text-red-400" : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-200"}`}
                  >
                    <span className="text-xs font-bold">
                      {item.date.split(" ")[0]}
                    </span>
                    <span className="text-[10px] uppercase font-medium">
                      {item.date.split(" ")[1]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm truncate group-hover:text-[#F04E30] transition-colors">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {item.company}
                      </p>
                      {item.urgent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                      <Clock className="w-3 h-3" /> {item.time} • {item.type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-[#F04E30] dark:hover:text-[#F04E30]"
            >
              Kalender Lengkap
            </Button>
          </div>

          {/* DOCUMENT STATUS (MoU, etc) */}
          <div className="p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-2xl shadow-sm">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                  Kelengkapan Dokumen
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Laporan Bulanan periode Agustus belum disubmit.
                </p>
              </div>
            </div>
            <Button
              size="sm"
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs h-8"
            >
              Upload Dokumen
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENT: STATUS BADGE ---
function StatusBadge({ status }) {
  const styles = {
    Diterima:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900/50",
    Interview:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-900/50",
    Review:
      "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-900/50",
    Ditolak:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900/50",
    Ghosting:
      "bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700",
  };

  const currentStyle = styles[status] || styles["Ghosting"];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${currentStyle}`}
    >
      {status === "Diterima" && <CheckCircle2 className="w-3 h-3 mr-1" />}
      {status === "Interview" && <Zap className="w-3 h-3 mr-1" />}
      {status === "Ditolak" && <XCircle className="w-3 h-3 mr-1" />}
      {status === "Ghosting" && <AlertCircle className="w-3 h-3 mr-1" />}
      {status}
    </span>
  );
}
