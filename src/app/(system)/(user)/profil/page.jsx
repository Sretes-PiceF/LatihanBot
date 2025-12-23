"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Settings,
  Download,
  FileText,
  Clock,
  MoreHorizontal,
  Globe,
  Github,
  Plus,
  Trash2,
  ExternalLink,
  Upload,
  User,
  Edit3,
  CheckCircle2,
  Linkedin,
  Twitter
} from "lucide-react";

// UI Components
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// ================= DUMMY DATA MELIMPAH =================
const SKILLS = [
  "UI/UX Design", "Figma", "React.js", "Next.js", "Tailwind CSS", 
  "TypeScript", "Node.js", "Laravel", "PostgreSQL", "Docker", 
  "Prisma ORM", "Git/Github", "Rest API", "Zustand State Management"
];

const PROJECTS = [
  {
    id: 1,
    name: "MagangHub Dashboard",
    role: "Fullstack Developer",
    tech: ["Next.js", "Prisma"],
    link: "https://maganghub.com",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80"
  },
  {
    id: 2,
    name: "Qurani App Redesign",
    role: "UI/UX Designer",
    tech: ["Figma", "React Native"],
    link: "https://behance.net",
    image: "https://images.unsplash.com/photo-1585241936939-be4099591252?w=500&q=80"
  },
  {
    id: 3,
    name: "E-Commerce API",
    role: "Backend Engineer",
    tech: ["Node.js", "Express"],
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=500&q=80"
  },
  {
    id: 4,
    name: "Portfolio V2",
    role: "Frontend Dev",
    tech: ["React", "Framer Motion"],
    link: "#",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&q=80"
  },
  {
    id: 5,
    name: "Management System",
    role: "Fullstack",
    tech: ["Laravel", "Inertia"],
    link: "#",
    image: "https://images.unsplash.com/photo-1454165833767-027ffea9e77b?w=500&q=80"
  },
  {
    id: 6,
    name: "Chatting App",
    role: "Frontend Engineer",
    tech: ["Socket.io", "React"],
    link: "#",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=500&q=80"
  }
];

const ACTIVITIES = [
  {
    title: "Menyelesaikan Modul: Frontend Mastery",
    date: "2 Desember 2025",
    desc: "Berhasil menyelesaikan 20+ materi pembelajaran termasuk React Hooks dan State Management.",
    type: "course",
    tag: "Certificate"
  },
  {
    title: "Upload Proyek: E-Commerce Dashboard",
    date: "28 November 2025",
    desc: "Desain dan implementasi dashboard admin menggunakan Shadcn UI dan Chart.js.",
    type: "project",
    tag: "Design"
  },
  {
    title: "Update Informasi Profil",
    date: "25 November 2025",
    desc: "Memperbarui CV dan deskripsi pengalaman kerja terbaru.",
    type: "info",
    tag: "Profile"
  },
  {
    title: "Mengajukan Magang di PT. Jaya Tech",
    date: "20 November 2025",
    desc: "Status lamaran saat ini: Dalam Peninjauan.",
    type: "apply",
    tag: "Internship"
  }
];

const HISTORY = [
  { item: "Paket Premium 1 Bulan", date: "12/10/2025", amount: "Rp 50.000", status: "paid" },
  { item: "Sertifikasi Kompetensi React", date: "10/13/2025", amount: "Rp 150.000", status: "paid" },
  { item: "E-Book Design System", date: "05/13/2025", amount: "Rp 90.000", status: "paid" },
  { item: "Workshop Next.js 14", date: "01/13/2025", amount: "Rp 250.000", status: "failed" },
];

const CONNECTIONS = [
  { name: "Sarah Wijaya", role: "HR at Tokopedia", avatar: "https://i.pravatar.cc/150?u=sarah", status: "connected" },
  { name: "Budi Santoso", role: "Senior Dev at Gojek", avatar: "https://i.pravatar.cc/150?u=budi", status: "not_connected" },
  { name: "Andi Pratama", role: "CEO at StartupX", avatar: "https://i.pravatar.cc/150?u=andi", status: "connected" },
  { name: "Rina Sari", role: "UI Designer at Shopee", avatar: "https://i.pravatar.cc/150?u=rina", status: "not_connected" },
  { name: "Doni Setiawan", role: "Project Manager", avatar: "https://i.pravatar.cc/150?u=doni", status: "connected" },
];

// ================= KOMPONEN UTAMA =================
export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [cvFile, setCvFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCvFile({ name: file.name, size: (file.size / 1024).toFixed(1) + " KB" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-black p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Pengaturan Profil</h1>
            <p className="text-sm text-gray-500 mt-1">Kelola data magang dan portofolio profesional Anda.</p>
          </div>

          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                {/* <Button variant="outline" className="rounded-xl border-gray-200">
                  <Edit3 className="w-4 h-4 mr-2" /> Edit Profil
                </Button> */}
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-2xl">
                <DialogHeader>
                  <DialogTitle>Edit Profil</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label>Nama Lengkap</Label>
                    <Input defaultValue="Luqman Hakim" />
                  </div>
                  <div className="space-y-2">
                    <Label>Bio</Label>
                    <Textarea placeholder="Tulis bio singkat kamu..." />
                  </div>
                </div>
                <DialogFooter>
                  <Button className="bg-[#F04E30] hover:bg-[#d13e24] w-full">Simpan</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Link href="/profil/pengaturan">
              <Button className="bg-black text-white rounded-xl">
                <Settings className="w-4 h-4 mr-2" /> Pengaturan
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SIDEBAR (KIRI) */}
          <div className="space-y-6">
            {/* PROFILE CARD */}
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
              <Avatar className="w-24 h-24 mx-auto border-4 border-white shadow-lg">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>LH</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold mt-4">Luqman Hakim</h2>
              <p className="text-sm text-gray-500">Fullstack Developer</p>
              
              <div className="mt-6 space-y-3 text-left border-t pt-6">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail className="w-4 h-4" /> luqman@example.com
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" /> Jakarta, Indonesia
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Globe className="w-4 h-4" /> portfolio-luqman.com
                </div>
              </div>
            </div>

            {/* UPLOAD CV SECTION */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#F04E30]" /> Curriculum Vitae
              </h3>
              {!cvFile ? (
                <div 
                  onClick={() => fileInputRef.current.click()}
                  className="border-2 border-dashed border-gray-100 rounded-xl p-6 text-center hover:border-[#F04E30]/50 transition-all cursor-pointer"
                >
                  <Plus className="w-6 h-6 mx-auto text-gray-400 mb-2" />
                  <p className="text-xs font-bold">Unggah CV (PDF)</p>
                  <input type="file" ref={fileInputRef} className="hidden" accept=".pdf" onChange={handleFileUpload} />
                </div>
              ) : (
                <div className="bg-orange-50 p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileText className="w-4 h-4 text-[#F04E30]" />
                    <span className="text-xs font-bold truncate">{cvFile.name}</span>
                  </div>
                  <button onClick={() => setCvFile(null)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              )}
            </div>

            {/* SKILLS */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map(s => (
                  <Badge key={s} variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-[#F04E30]/10 hover:text-[#F04E30] transition-colors cursor-default">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* MAIN CONTENT (KANAN) */}
          <div className="lg:col-span-2 space-y-6">
            {/* TABS */}
            <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm flex gap-2">
              {['Overview', 'Projects', 'Activities'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                    activeTab === tab 
                      ? 'bg-[#F04E30] text-white' 
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* TAB CONTENT: OVERVIEW */}
            {activeTab === 'Overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold mb-4">Riwayat Transaksi</h3>
                  <div className="space-y-4">
                    {HISTORY.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <div>
                          <p className="font-bold">{h.item}</p>
                          <p className="text-xs text-gray-400">{h.date}</p>
                        </div>
                        <Badge className={`${h.status === 'paid' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'} border-none`}>
                          {h.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold mb-4">Koneksi Terbaru</h3>
                  <div className="space-y-4">
                    {CONNECTIONS.map((c, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={c.avatar} />
                            <AvatarFallback>{c.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="overflow-hidden">
                            <p className="text-xs font-bold truncate">{c.name}</p>
                            <p className="text-[10px] text-gray-400 truncate">{c.role}</p>
                          </div>
                        </div>
                        <Button variant={c.status === 'connected' ? 'outline' : 'default'} size="sm" className="h-7 text-[10px] px-3">
                          {c.status === 'connected' ? 'Chat' : 'Connect'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: PROJECTS (KLIKABLE) */}
            {activeTab === 'Projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {PROJECTS.map(p => (
                  <div key={p.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
                    <div className="relative h-40">
                      <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                        <a href={p.link} target="_blank" className="bg-white p-3 rounded-full hover:bg-[#F04E30] hover:text-white transition-colors">
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-gray-900">{p.name}</h4>
                      <p className="text-xs text-gray-500 mb-2">{p.role}</p>
                      <div className="flex flex-wrap gap-1">
                        {p.tech.map(t => <Badge key={t} variant="secondary" className="text-[9px] font-normal">{t}</Badge>)}
                      </div>
                    </div>
                  </div>
                ))}
                <button className="border-2 border-dashed border-gray-200 rounded-2xl h-full min-h-[220px] flex flex-col items-center justify-center text-gray-400 hover:text-[#F04E30] hover:border-[#F04E30] transition-all bg-white hover:bg-orange-50/20">
                  <Plus className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">Tambah Proyek</span>
                </button>
              </div>
            )}

            {/* TAB CONTENT: ACTIVITIES */}
            {activeTab === 'Activities' && (
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h3 className="font-bold mb-6">Aktivitas Terbaru</h3>
                <div className="space-y-8 relative">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-100"></div>
                  {ACTIVITIES.map((a, i) => (
                    <div key={i} className="relative pl-10">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-2 border-[#F04E30] flex items-center justify-center z-10 shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-[#F04E30]"></div>
                      </div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold">{a.title}</h4>
                        <Badge variant="outline" className="text-[9px] h-5">{a.tag}</Badge>
                      </div>
                      <p className="text-[10px] text-gray-400 mb-1">{a.date}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{a.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}