"use client";

import React, { useState, useEffect } from "react";
import { 
  Clock, 
  MapPin, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  AlertCircle, 
  UserCheck, 
  Coffee, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  History,
  Timer
} from "lucide-react";

// --- MOCK DATA ABSENSI ---
const ATTENDANCE_STATS = [
  { label: "Hadir", value: "18 Hari", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
  { label: "Terlambat", value: "2 Hari", icon: AlertCircle, color: "text-orange-600", bg: "bg-orange-50" },
  { label: "Total Jam", value: "144 Jam", icon: Timer, color: "text-blue-600", bg: "bg-blue-50" },
];

const ATTENDANCE_HISTORY = [
  { id: 1, date: "18 Des 2025", in: "07:55", out: "17:05", status: "tepat waktu", location: "Kantor Pusat" },
  { id: 2, date: "17 Des 2025", in: "08:15", out: "17:10", status: "terlambat", location: "Kantor Pusat" },
  { id: 3, date: "16 Des 2025", in: "07:50", out: "17:00", status: "tepat waktu", location: "Work From Home" },
  { id: 4, date: "15 Des 2025", in: "08:02", out: "17:00", status: "tepat waktu", location: "Kantor Pusat" },
];

export default function AbsensiPage() {
  const [currentTime, setCurrentTime] = useState(null); 
  const [mounted, setMounted] = useState(false);
  const [hasCheckedIn, setHasCheckedIn] = useState(false);
  const [hasCheckedOut, setHasCheckedOut] = useState(false);

  useEffect(() => {
    // Membungkus SEMUA update awal dalam timeout 0
    // Ini memindahkan update state ke antrean berikutnya (asinkron)
    // sehingga React 19 tidak menganggapnya sebagai "cascading render"
    const initTimeout = setTimeout(() => {
      setMounted(true);
      setCurrentTime(new Date());
    }, 0);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearTimeout(initTimeout);
      clearInterval(timer);
    };
  }, []);

  // Helper yang aman: Selama belum 'mounted', berikan tampilan default/kosong
  const formatTime = (date) => {
    if (!mounted || !date) return "--:--:--"; 
    return date.toLocaleTimeString("id-ID", { 
      hour: "2-digit", 
      minute: "2-digit", 
      second: "2-digit" 
    });
  };

  const formatDate = (date) => {
    if (!mounted || !date) return "Memuat tanggal..."; 
    return date.toLocaleDateString("id-ID", { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Presensi Kehadiran</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Silakan lakukan presensi masuk dan pulang tepat waktu.
          </p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-orange-50 rounded-lg">
            <CalendarIcon className="size-5 text-orange-600" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tanggal Hari Ini</p>
            <p className="text-sm font-bold text-gray-800" suppressHydrationWarning>
              {formatDate(currentTime)}
            </p>
          </div>
        </div>
      </div>

      {/* --- STATS ROW --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ATTENDANCE_STATS.map((stat, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{stat.label}</p>
              <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: MAIN ACTION */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-8 flex flex-col items-center text-center space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Clock className="size-3.5" /> Jam
                </div>
                {/* suppressHydrationWarning ditambahkan pada elemen teks dinamis */}
                <h2 className="text-5xl font-black text-gray-900 tracking-tighter" suppressHydrationWarning>
                  {formatTime(currentTime)}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                <button 
                  disabled={hasCheckedIn}
                  onClick={() => setHasCheckedIn(true)}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all
                    ${hasCheckedIn ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-green-100 hover:border-green-500 hover:bg-green-50 group'}`}
                >
                  <div className={`p-4 rounded-full ${hasCheckedIn ? 'bg-gray-200' : 'bg-green-100 text-green-600'}`}>
                    <UserCheck className="size-8" />
                  </div>
                  <span className="block font-bold text-gray-900">Absen Masuk</span>
                </button>

                <button 
                  disabled={!hasCheckedIn || hasCheckedOut}
                  onClick={() => setHasCheckedOut(true)}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all
                    ${(!hasCheckedIn || hasCheckedOut) ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-orange-100 hover:border-orange-500 hover:bg-orange-50 group'}`}
                >
                  <div className={`p-4 rounded-full ${(!hasCheckedIn || hasCheckedOut) ? 'bg-gray-200' : 'bg-orange-100 text-orange-600'}`}>
                    <LogOut className="size-8" />
                  </div>
                  <span className="block font-bold text-gray-900">Absen Keluar</span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                <MapPin className="size-4 text-red-500" />
                <span>Lokasi: <span className="font-semibold text-gray-800">Kantor Pusat, Jakarta</span></span>
              </div>
            </div>
          </div>

          {/* HISTORY TABLE */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="size-5 text-gray-400" />
                <h3 className="font-bold text-gray-900">Riwayat Pekan Ini</h3>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase">Tanggal</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase">Masuk</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase">Pulang</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {ATTENDANCE_HISTORY.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50/50 transition-colors text-sm">
                      <td className="px-6 py-4 font-bold text-gray-700">{row.date}</td>
                      <td className="px-6 py-4">{row.in}</td>
                      <td className="px-6 py-4">{row.out}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${row.status === 'tepat waktu' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-orange-50 text-orange-700 border-orange-100'}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-gray-900 text-sm">Desember 2025</h3>
                 <div className="flex gap-1">
                    <button className="p-1 hover:bg-gray-50 rounded"><ChevronLeft className="size-4 text-gray-500"/></button>
                    <button className="p-1 hover:bg-gray-50 rounded"><ChevronRight className="size-4 text-gray-500"/></button>
                 </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                 {Array.from({length: 31}, (_, i) => (
                    <div key={i} className={`aspect-square flex items-center justify-center rounded-lg ${i + 1 === 18 ? 'bg-orange-600 text-white font-bold' : 'text-gray-400'}`}>
                       {i + 1}
                    </div>
                 ))}
              </div>
           </div>

           <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4 text-xs">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Coffee className="size-4 text-orange-500" /> Ketentuan Kerja
              </h3>
              <div className="flex justify-between"><span>Masuk</span><span className="font-bold">08:00 WIB</span></div>
              <div className="flex justify-between"><span>Pulang</span><span className="font-bold">17:00 WIB</span></div>
           </div>

           <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-5 text-white">
              <h3 className="font-bold text-sm mb-2">Kendala Presensi?</h3>
              <p className="text-[11px] text-gray-400 mb-4">Hubungi Admin IT jika lokasi tidak terdeteksi.</p>
              <button className="w-full bg-white/10 hover:bg-white/20 text-xs py-2 rounded-lg border border-white/10">Hubungi IT</button>
           </div>
        </div>
      </div>
    </div>
  );
}