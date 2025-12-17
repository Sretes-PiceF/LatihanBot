"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Link as LinkIcon,
  Mail,
  Phone,
  Settings,
  Download,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
  Briefcase,
  Globe,
  Github,
  Twitter,
  Linkedin
} from "lucide-react";
import { Button } from "@/components/ui/button"; // Asumsi pakai shadcn/ui button
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// --- DUMMY DATA ---

const SKILLS = [
  "UI/UX Design", "Figma", "React.js", "Next.js", 
  "Tailwind CSS", "TypeScript", "Node.js", "Laravel"
];

const ACTIVITIES = [
  {
    title: "Menyelesaikan Modul: Frontend Mastery",
    date: "2 Desember 2025",
    desc: "Berhasil menyelesaikan 20+ materi pembelajaran termasuk React Hooks, State Management, dan API Integration.",
    type: "course",
    tag: "Certificate"
  },
  {
    title: "Upload Proyek: E-Commerce Dashboard",
    date: "28 November 2025",
    desc: "Desain dan implementasi dashboard admin menggunakan Shadcn UI dan Recharts.",
    type: "project",
    tag: "Design"
  },
  {
    title: "Update Portofolio v2.0",
    date: "25 November 2025",
    desc: "Memperbarui tampilan portofolio pribadi dengan stack teknologi terbaru.",
    type: "update",
    tag: null
  }
];

const HISTORY = [
  { item: "Paket Premium (Bulanan)", date: "12/10/2025", amount: "Rp 50.000", status: "pending" },
  { item: "Kelas React Advanced", date: "11/13/2025", amount: "Rp 150.000", status: "paid" },
  { item: "Sertifikasi Kompetensi", date: "10/13/2025", amount: "Rp 90.000", status: "paid" },
  { item: "E-Book System Design", date: "09/13/2025", amount: "Rp 120.000", status: "failed" },
];

const CONNECTIONS = [
  { name: "Sarah Wijaya", role: "HR at Tokopedia", avatar: "/avatars/1.png", status: "connected" },
  { name: "Budi Santoso", role: "Senior Dev at Gojek", avatar: "/avatars/2.png", status: "not_connected" },
  { name: "Andi Pratama", role: "Frontend Lead", avatar: "/avatars/3.png", status: "connected" },
  { name: "Dewi Lestari", role: "Product Manager", avatar: "/avatars/4.png", status: "not_connected" },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen font-sans p-4 md:p-8 animate-in fade-in duration-500">
       <div className="pb-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white tracking-tight">
            Pengaturan Profil
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
           Sesuaikan profilmu dan akses data magang yang telah tercatat selama program berlangsung.
          </p>
        </div>
      {/* --- GRID LAYOUT --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ================= KIRI (SIDEBAR) ================= */}
        <div className="space-y-6 lg:col-span-1">
          
          {/* 1. PROFILE CARD */}
          <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="w-28 h-28 border-4 border-white dark:border-gray-800 shadow-lg">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 bg-green-500 w-5 h-5 rounded-full border-4 border-white dark:border-gray-950"></div>
              </div>
              
              <div className="mt-4">
                <h2 className="text-xl font-bold text-gray-950 dark:text-white flex items-center justify-center gap-2">
                  Luqman Hakim
                  <Badge variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-1.5 py-0 text-[10px]">PRO</Badge>
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Fullstack Developer</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 w-full mt-6 border-t border-b border-gray-100 dark:border-gray-800 py-4">
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-white">184</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Post</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-white">32</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Projects</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-white">4.5K</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Followers</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="w-full mt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>ahmad.dhani@example.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>(+62) 812-3456-7890</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>Jakarta Selatan, Indonesia</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <a href="#" className="hover:text-[#F04E30]">ahmad.dev</a>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Github className="w-4 h-4 text-gray-400" />
                  <a href="#" className="hover:text-[#F04E30]">github.com/ahmaddhani</a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. PROFILE COMPLETION */}
          <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-gray-950 dark:text-white mb-4">Kelengkapan Profil</h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div></div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-[#F04E30]">
                    66%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-100 dark:bg-gray-800">
                <div style={{ width: "66%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-[#F04E30] to-[#F9A01B]"></div>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Lengkapi portofolio dan sertifikat Anda untuk meningkatkan visibilitas.</p>
          </div>

          {/* 3. SKILLS */}
          <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-gray-950 dark:text-white mb-4">Keahlian</h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span key={skill} className="px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-[#F04E30] hover:text-[#F04E30] transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* ================= KANAN (CONTENT) ================= */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* HEADER TABS & SETTINGS */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-950 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
             <div className="flex gap-1 overflow-x-auto w-full sm:w-auto scrollbar-hide">
               {['Overview', 'Projects', 'Activities', 'Members'].map((tab, idx) => (
                 <button 
                    key={tab}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${idx === 0 ? 'bg-orange-50 dark:bg-orange-900/20 text-[#F04E30]' : 'text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'}`}
                 >
                   {tab}
                 </button>
               ))}
             </div>
           <Link
  href="profil/pengaturan"
  className="flex items-center px-3 bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 rounded-lg h-9 text-sm font-medium transition-colors"
>
  <Settings className="w-4 h-4 mr-2" />
  Pengaturan
</Link>

          </div>

          {/* 4. LATEST ACTIVITY */}
          <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-950 dark:text-white">Aktivitas Terbaru</h3>
              <a href="#" className="text-xs text-[#F04E30] hover:underline">Lihat Semua</a>
            </div>

            <div className="space-y-8 relative">
              {/* Vertical Line */}
              <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-100 dark:bg-gray-800"></div>

              {ACTIVITIES.map((act, index) => (
                <div key={index} className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white dark:bg-gray-950 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-[#F04E30]"></div>
                  </div>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-gray-950 dark:text-white">{act.title}</h4>
                      {act.tag && (
                         <span className="px-2 py-0.5 rounded text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 font-medium w-fit">
                           {act.tag}
                         </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                       <Clock className="w-3 h-3" />
                       {act.date}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                      {act.desc}
                    </p>
                    {act.type === 'course' && (
                       <Button variant="outline" size="sm" className="h-8 text-xs rounded-lg border-gray-200 dark:border-gray-700 hover:text-[#F04E30]">
                         <Download className="w-3 h-3 mr-2" />
                         Download Sertifikat
                       </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SPLIT ROW: HISTORY & CONNECTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             
             {/* 5. TRANSACTION HISTORY */}
             <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
                <h3 className="font-bold text-gray-950 dark:text-white mb-4">Riwayat Transaksi</h3>
                <div className="overflow-x-auto flex-1">
                  <table className="w-full text-sm text-left">
                    <thead className="text-gray-400 font-medium border-b border-gray-100 dark:border-gray-800">
                      <tr>
                        <th className="pb-3 font-medium">Item</th>
                        <th className="pb-3 font-medium text-center">Status</th>
                        <th className="pb-3 font-medium text-right">Harga</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {HISTORY.map((hist, idx) => (
                        <tr key={idx} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="py-3 pr-2">
                            <p className="font-medium text-gray-950 dark:text-white">{hist.item}</p>
                            <p className="text-xs text-gray-500">{hist.date}</p>
                          </td>
                          <td className="py-3 text-center">
                            <Badge variant="outline" className={`
                              ${hist.status === 'paid' ? 'bg-green-50 text-green-600 border-green-200 dark:bg-green-900/20 dark:border-green-800' : ''}
                              ${hist.status === 'pending' ? 'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800' : ''}
                              ${hist.status === 'failed' ? 'bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:border-red-800' : ''}
                              capitalize font-normal
                            `}>
                              {hist.status}
                            </Badge>
                          </td>
                          <td className="py-3 text-right text-gray-600 dark:text-gray-300 font-medium">
                            {hist.amount}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>

             {/* 6. CONNECTIONS */}
             <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-950 dark:text-white">Koneksi</h3>
                  <div className="flex gap-1">
                     <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"><MoreHorizontal className="w-4 h-4 text-gray-400"/></button>
                  </div>
                </div>
                
                <div className="space-y-4 flex-1">
                   {CONNECTIONS.map((conn, idx) => (
                     <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <Avatar className="h-10 w-10 border border-gray-100 dark:border-gray-700">
                             <AvatarImage src={conn.avatar} />
                             <AvatarFallback className="bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs">{conn.name.charAt(0)}</AvatarFallback>
                           </Avatar>
                           <div>
                              <h4 className="text-sm font-bold text-gray-950 dark:text-white">{conn.name}</h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{conn.role}</p>
                           </div>
                        </div>
                        {conn.status === 'not_connected' ? (
                          <Button className="h-8 text-xs bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 rounded-lg px-3">
                             Connect
                          </Button>
                        ) : (
                          <Button variant="outline" className="h-8 text-xs border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg px-3">
                             Message
                          </Button>
                        )}
                     </div>
                   ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-50 dark:border-gray-800 text-center">
                   <a href="#" className="text-xs text-gray-500 hover:text-[#F04E30]">Lihat semua koneksi</a>
                </div>
             </div>

          </div>

        </div>

      </div>
    </div>
  );
}