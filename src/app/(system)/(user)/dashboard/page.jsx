"use client";

import React from "react";
import {
  Briefcase,
  FileText,
  Users,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
  ArrowUpRight,
  Search,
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

// --- DATA DUMMY ---

const statsData = [
  {
    title: "Pendaftaran Terkirim",
    value: "12",
    change: "+2 bulan ini",
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Dalam Review",
    value: "4",
    change: "Menunggu respon",
    icon: Clock,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    title: "Wawancara",
    value: "3",
    change: "Minggu ini",
    icon: Users,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    title: "Tawaran Masuk",
    value: "1",
    change: "Perlu tindakan",
    icon: Briefcase,
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const chartData = [
  { name: "Jan", applications: 2 },
  { name: "Feb", applications: 5 },
  { name: "Mar", applications: 3 },
  { name: "Apr", applications: 8 },
  { name: "Mei", applications: 12 },
  { name: "Jun", applications: 10 },
];

const recentApplications = [
  {
    id: 1,
    role: "Frontend Engineer",
    company: "PT. Gojek Indonesia",
    date: "12 Mei 2024",
    status: "Interview",
    logo: "G",
    color: "bg-green-600",
  },
  {
    id: 2,
    role: "UI/UX Designer",
    company: "Tokopedia",
    date: "10 Mei 2024",
    status: "Review",
    logo: "T",
    color: "bg-green-500",
  },
  {
    id: 3,
    role: "React Native Dev",
    company: "Traveloka",
    date: "08 Mei 2024",
    status: "Ditolak",
    logo: "Tr",
    color: "bg-blue-500",
  },
  {
    id: 4,
    role: "Fullstack Developer",
    company: "Bank Jago",
    date: "01 Mei 2024",
    status: "Terkirim",
    logo: "J",
    color: "bg-yellow-500",
  },
];

const upcomingSchedule = [
  {
    id: 1,
    title: "Interview HR",
    company: "PT. Gojek Indonesia",
    time: "Besok, 10:00 WIB",
    type: "Online (GMeet)",
  },
  {
    id: 2,
    title: "Technical Test",
    company: "Shopee Internasional",
    time: "Jumat, 13:30 WIB",
    type: "HackerRank",
  },
];

// --- KOMPONEN PAGE ---

export default function UserDashboard() {
  return (
    <div className="space-y-6 p-10">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Selamat datang kembali, Berikut aktivitas terbaru Anda.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center justify-center h-10 px-4 rounded-xl text-sm font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors">
            <Calendar className="w-4 h-4 mr-2" />
            Jadwal Saya
          </button>
          <button className="inline-flex items-center justify-center h-10 px-4 rounded-xl text-sm font-medium bg-[#F04E30] text-white hover:bg-[#d64225] shadow-sm shadow-orange-200 transition-colors">
            <Search className="w-4 h-4 mr-2" />
            Cari Lowongan
          </button>
        </div>
      </div>

      {/* 2. STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-gray-500">
              <span className="text-green-600 bg-green-50 px-1.5 py-0.5 rounded font-medium mr-2">
                {stat.change}
              </span>
              <span>dari bulan lalu</span>
            </div>
          </div>
        ))}
      </div>

      {/* 3. MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KOLOM KIRI (CHART & TABLE) */}
        <div className="lg:col-span-2 space-y-6">
          {/* CHART SECTION */}
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Statistik Pendaftaran
                </h3>
                <p className="text-sm text-gray-500">
                  Grafik aktivitas Pendaftaran Anda dalam 6 bulan terakhir.
                </p>
              </div>
              <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F04E30" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#F04E30" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f3f4f6"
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
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    cursor={{
                      stroke: "#F04E30",
                      strokeWidth: 1,
                      strokeDasharray: "4 4",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    stroke="#F04E30"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorApps)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT APPLICATIONS TABLE */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Pendaftaran Terbaru
              </h3>
              <a
                href="#"
                className="text-sm font-medium text-[#F04E30] hover:underline flex items-center"
              >
                Lihat Semua <ArrowUpRight className="w-4 h-4 ml-1" />
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-6 py-4">Perusahaan</th>
                    <th className="px-6 py-4">Posisi</th>
                    <th className="px-6 py-4">Tanggal</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentApplications.map((app) => (
                    <tr
                      key={app.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs ${app.color}`}
                          >
                            {app.logo}
                          </div>
                          <span className="font-semibold text-gray-900">
                            {app.company}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{app.role}</td>
                      <td className="px-6 py-4 text-gray-500">{app.date}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreHorizontal className="w-5 h-5" />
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
          {/* PROFILE COMPLETION */}
          <div className="p-6 bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-2xl shadow-sm text-white relative overflow-hidden">
            {/* Dekorasi Background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Profil Kelengkapan</h3>
                <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">
                  85%
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                <div
                  className="bg-[#F04E30] h-2 rounded-full"
                  style={{ width: "85%" }}
                ></div>
              </div>
              <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                Profil yang lengkap meningkatkan peluang dipanggil interview
                hingga 2x lipat.
              </p>
              <button className="w-full py-2.5 rounded-xl bg-white text-gray-900 text-sm font-bold hover:bg-gray-100 transition-colors">
                Lengkapi Profil
              </button>
            </div>
          </div>

          {/* UPCOMING SCHEDULE */}
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Jadwal Mendatang
            </h3>
            <div className="space-y-4">
              {upcomingSchedule.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 items-start p-3 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div className="flex flex-col items-center justify-center w-12 h-12 bg-white rounded-lg border border-gray-200 shadow-sm shrink-0">
                    <span className="text-xs font-bold text-[#F04E30]">
                      {item.time.split(",")[0]}
                    </span>
                    <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.company}
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                      <Clock className="w-3 h-3" /> {item.time.split(",")[1]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-sm font-medium text-gray-500 hover:text-[#F04E30] transition-colors">
              Lihat Semua Jadwal
            </button>
          </div>

          {/* JOB RECOMMENDATION (Simple List) */}
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Rekomendasi Pekerjaan
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                  B
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-gray-900">
                    Backend Golang
                  </h5>
                  <p className="text-xs text-gray-500">BliBli • Jakarta</p>
                </div>
                <button className="text-gray-400 hover:text-[#F04E30]">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </li>
              <li className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">
                  S
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-gray-900">
                    Product Manager
                  </h5>
                  <p className="text-xs text-gray-500">Sayurbox • Remote</p>
                </div>
                <button className="text-gray-400 hover:text-[#F04E30]">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENT: STATUS BADGE ---
function StatusBadge({ status }) {
  const styles = {
    Interview: "bg-blue-50 text-blue-700 border-blue-100",
    Review: "bg-yellow-50 text-yellow-700 border-yellow-100",
    Ditolak: "bg-red-50 text-red-700 border-red-100",
    Terkirim: "bg-gray-50 text-gray-700 border-gray-200",
  };

  const currentStyle = styles[status] || styles["Terkirim"];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${currentStyle}`}
    >
      {status === "Interview" && <CheckCircle2 className="w-3 h-3 mr-1" />}
      {status === "Ditolak" && <XCircle className="w-3 h-3 mr-1" />}
      {status}
    </span>
  );
}
