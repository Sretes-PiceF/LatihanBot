"use client";

import React from "react";
import Link from "next/link";
import { 
  Briefcase, Clock, Calendar, CheckCircle2, AlertCircle, ChevronRight, 
  MoreHorizontal, MapPin, TrendingUp, FileText, Bell, PlayCircle,
  Wallet, Users, Video, BookOpen, Trophy, Zap, BarChart3, Star
} from "lucide-react";

// --- MOCK DATA YANG LEBIH LENGKAP ---

const INTERN = {
  name: "Luqman Hakim",
  role: "Frontend Engineer Intern",
  company: "Telkom Indonesia",
  division: "Digital Service Division (DSD)",
  streak: 12, // Hari berturut-turut login/isi logbook
  level: 3, // Gamification level
  xp: 750, // Gamification XP
  max_xp: 1000
};

const STATS_CARDS = [
  { label: "Total Jam Kerja", value: "320 Jam", sub: "+12 Jam minggu ini", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Logbook Pending", value: "3 Laporan", sub: "Butuh persetujuan", icon: FileText, color: "text-orange-600", bg: "bg-orange-50" },
  { label: "Sisa Cuti", value: "2 Hari", sub: "Dari total 5 hari", icon: Calendar, color: "text-purple-600", bg: "bg-purple-50" },
  { label: "Uang Saku", value: "Rp 2.5jt", sub: "Estimasi bulan ini", icon: Wallet, color: "text-green-600", bg: "bg-green-50" },
];

const WEEKLY_ACTIVITY = [
  { day: "Sen", hours: 8, height: "h-32" },
  { day: "Sel", hours: 7.5, height: "h-28" },
  { day: "Rab", hours: 8.5, height: "h-36" }, // Highest
  { day: "Kam", hours: 6, height: "h-24" },
  { day: "Jum", hours: 0, height: "h-0" }, // Today/Future
];

const UPCOMING_MEETINGS = [
  { id: 1, title: "Daily Standup", time: "09:00 - 09:30", type: "GMeet", link: "#" },
  { id: 2, title: "Sprint Review w/ Mentor", time: "13:00 - 14:00", type: "Zoom", link: "#" },
];

const TEAM_MEMBERS = [
  { name: "Budi (Mentor)", role: "Senior Dev", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" },
  { name: "Siti", role: "UI/UX", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" },
  { name: "Joko", role: "Backend", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob" },
  { name: "Dimas", role: "Intern", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack" },
];

const SKILLS_PROGRESS = [
  { skill: "React.js", progress: 85, color: "bg-blue-500" },
  { skill: "System Design", progress: 40, color: "bg-orange-500" },
  { skill: "Communication", progress: 90, color: "bg-green-500" },
];

export default function ActivityDashboard() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-6">
      
      {/* --- SECTION 1: HERO & GAMIFICATION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Hero Card (3 Cols) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-orange-100 to-transparent rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none opacity-50"></div>
          
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[10px] font-bold border border-orange-200 uppercase tracking-wide">
                   {INTERN.company}
                 </span>
                 <span className="text-gray-400 text-xs font-medium">Minggu ke-12</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Semangat Pagi, {INTERN.name}!
              </h1>
              <p className="text-gray-500 text-sm mt-1 max-w-xl">
                Kamu memiliki <span className="font-bold text-gray-800">2 Meeting</span> dan <span className="font-bold text-gray-800">3 Tugas Prioritas</span> hari ini. Jangan lupa isi logbook sebelum pulang.
              </p>
            </div>
            
            {/* Gamification Badge (Level) */}
            <div className="hidden md:flex flex-col items-center bg-white border border-gray-100 shadow-sm rounded-xl p-3">
               <div className="relative">
                 <Trophy className="size-8 text-yellow-500" />
                 <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-bold">
                   {INTERN.level}
                 </span>
               </div>
               <span className="text-xs font-bold text-gray-600 mt-1">Level {INTERN.level}</span>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="mt-8 relative z-10">
            <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
               <span>XP Progress (Next Level: Senior Intern)</span>
               <span>{INTERN.xp}/{INTERN.max_xp} XP</span>
            </div>
            <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div 
                   className="h-full bg-gradient-to-r from-[#F04E30] to-[#F9A01B] rounded-full relative" 
                   style={{ width: `${(INTERN.xp / INTERN.max_xp) * 100}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                </div>
            </div>
          </div>
        </div>

        {/* Attendance Widget (1 Col) - Made clearer */}
        <div className="bg-gradient-to-br from-[#F04E30] to-[#F9A01B] rounded-2xl p-6 text-white shadow-lg shadow-orange-500/20 flex flex-col justify-between relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Clock className="size-24" />
           </div>
           
           <div>
              <p className="text-orange-100 text-xs font-medium uppercase tracking-wider mb-1">Waktu Server</p>
              <h2 className="text-3xl font-extrabold tracking-tight">08:45</h2>
              <p className="text-xs text-white/80">Rabu, 17 Des 2025</p>
           </div>

           <div className="mt-6 space-y-2 relative z-10">
              <button className="w-full py-2.5 bg-white text-[#F04E30] rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:bg-gray-50 active:scale-95 transition-all">
                  <PlayCircle className="size-4 fill-current" />
                  Clock In
              </button>
              <div className="text-center">
                 <span className="text-[10px] text-white/70 bg-black/10 px-2 py-0.5 rounded-full">
                    Lokasi: WFH (Terverifikasi)
                 </span>
              </div>
           </div>
        </div>
      </div>

      {/* --- SECTION 2: KEY STATS --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {STATS_CARDS.map((stat, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full">
               <div className="flex justify-between items-start mb-2">
                  <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                     <stat.icon className="size-5" />
                  </div>
                  {idx === 0 && <span className="flex h-2 w-2 rounded-full bg-green-500"></span>}
               </div>
               <div>
                  <h3 className="text-lg font-bold text-gray-900">{stat.value}</h3>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{stat.sub}</p>
               </div>
            </div>
         ))}
      </div>

      {/* --- SECTION 3: MAIN DASHBOARD CONTENT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN (8 SPAN) */}
        <div className="lg:col-span-8 space-y-6">
           
           {/* Chart & Activity Graph */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                 <div>
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                       <BarChart3 className="size-5 text-gray-400" />
                       Aktivitas Mingguan
                    </h3>
                    <p className="text-xs text-gray-500">Durasi jam kerja efektif berdasarkan logbook</p>
                 </div>
                 <select className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 outline-none focus:border-orange-500">
                    <option>Minggu Ini</option>
                    <option>Minggu Lalu</option>
                 </select>
              </div>

              <div className="flex items-end justify-between gap-4 h-40 pt-4 px-2">
                 {WEEKLY_ACTIVITY.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 w-full group cursor-pointer">
                       <div className="relative w-full max-w-[40px] flex items-end justify-center h-full bg-gray-50 rounded-t-xl overflow-hidden">
                          <div 
                             className={`w-full bg-gradient-to-t from-[#F04E30] to-[#F9A01B] opacity-80 group-hover:opacity-100 transition-all duration-500 rounded-t-xl ${item.height}`}
                          ></div>
                          {/* Tooltip on hover */}
                          <div className="absolute -top-8 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                             {item.hours} Jam
                          </div>
                       </div>
                       <span className={`text-xs font-medium ${item.hours === 0 ? 'text-gray-300' : 'text-gray-600'}`}>{item.day}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Today's Focus / Tasks */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Zap className="size-5 text-yellow-500 fill-yellow-500" />
                    Fokus Hari Ini
                 </h3>
                 <Link href="/dashboard/activity/tasks" className="text-xs font-bold text-orange-600 hover:underline">
                    Lihat Semua
                 </Link>
              </div>
              <div className="space-y-3">
                 {[1, 2, 3].map((task, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-gray-100 hover:bg-orange-50/30 transition-colors group cursor-pointer">
                       <div className="mt-0.5 h-5 w-5 rounded border-2 border-gray-300 group-hover:border-orange-500 flex items-center justify-center transition-colors">
                          {/* Checkbox simulation */}
                       </div>
                       <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800 group-hover:text-orange-700">
                             {i === 0 ? "Slicing Component Navbar & Sidebar" : i === 1 ? "Integrasi API Login" : "Meeting dengan Tim UI/UX"}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                             <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${i===0 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                {i === 0 ? 'High Priority' : 'Medium'}
                             </span>
                             <span className="text-[10px] text-gray-400">• Deadline: 17:00 WIB</span>
                          </div>
                       </div>
                       <ChevronRight className="size-4 text-gray-300 group-hover:text-orange-400" />
                    </div>
                 ))}
              </div>
           </div>

           {/* Skill Development Progress */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <BookOpen className="size-5 text-gray-400" />
                 Perkembangan Skill
              </h3>
              <div className="space-y-4">
                 {SKILLS_PROGRESS.map((skill, idx) => (
                    <div key={idx}>
                       <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium text-gray-700">{skill.skill}</span>
                          <span className="text-gray-500">{skill.progress}%</span>
                       </div>
                       <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${skill.color} rounded-full`} style={{ width: `${skill.progress}%` }}></div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

        </div>

        {/* RIGHT COLUMN (4 SPAN) */}
        <div className="lg:col-span-4 space-y-6">
           
           {/* Agenda / Upcoming Meetings */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Agenda Meeting</h3>
              <div className="relative border-l-2 border-gray-100 ml-2 space-y-6 py-1">
                 {UPCOMING_MEETINGS.map((meet) => (
                    <div key={meet.id} className="ml-4 relative">
                       <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-white bg-orange-500 ring-2 ring-orange-100"></div>
                       <h4 className="text-sm font-bold text-gray-800">{meet.title}</h4>
                       <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <Clock className="size-3" /> {meet.time}
                       </p>
                       <a href={meet.link} className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">
                          <Video className="size-3" />
                          Join {meet.type}
                       </a>
                    </div>
                 ))}
              </div>
           </div>

           {/* Team & Mentor */}
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Tim & Mentor</h3>
                 <button className="text-gray-400 hover:text-orange-600"><Users className="size-4" /></button>
              </div>
              <div className="space-y-4">
                 {TEAM_MEMBERS.map((member, i) => (
                    <div key={i} className="flex items-center gap-3">
                       <img src={member.img} alt={member.name} className="h-9 w-9 rounded-full bg-gray-100 border border-gray-100" />
                       <div className="flex-1">
                          <p className="text-sm font-bold text-gray-800">{member.name}</p>
                          <p className="text-xs text-gray-500">{member.role}</p>
                       </div>
                       {i === 0 && <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold">MENTOR</span>}
                    </div>
                 ))}
              </div>
              <button className="w-full mt-4 py-2 text-xs font-medium text-gray-500 border border-dashed border-gray-300 rounded-lg hover:border-orange-400 hover:text-orange-600 transition-all">
                 + Lihat Struktur Divisi
              </button>
           </div>

           {/* Achievements / Badges */}
           <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg p-5 text-white">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-sm flex items-center gap-2">
                    <Star className="size-4 text-yellow-400" />
                    Pencapaian
                 </h3>
                 <span className="text-xs text-gray-400">Streak: {INTERN.streak} Hari 🔥</span>
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                 {[1, 2, 3, 4].map((badge) => (
                    <div key={badge} className="aspect-square bg-white/10 rounded-lg flex items-center justify-center relative group cursor-help">
                       <Trophy className={`size-5 ${badge <= 2 ? 'text-yellow-400' : 'text-gray-600'}`} />
                       {badge > 2 && <div className="absolute inset-0 bg-black/40 rounded-lg backdrop-blur-[1px]"></div>}
                    </div>
                 ))}
              </div>
              <p className="text-[10px] text-gray-400 mt-3 text-center">
                 2 Badge lagi untuk membuka reward "Intern of the Month"
              </p>
           </div>

           {/* Quick Resource Links */}
           <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
               <h3 className="font-bold text-orange-800 text-sm mb-2">Pusat Bantuan</h3>
               <ul className="space-y-2">
                  <li>
                     <Link href="#" className="flex items-center gap-2 text-xs text-gray-600 hover:text-orange-600">
                        <FileText className="size-3.5" /> Panduan Penulisan Logbook
                     </Link>
                  </li>
                  <li>
                     <Link href="#" className="flex items-center gap-2 text-xs text-gray-600 hover:text-orange-600">
                        <Wallet className="size-3.5" /> Info Pencairan Uang Saku
                     </Link>
                  </li>
               </ul>
           </div>

        </div>
      </div>
    </div>
  );
}