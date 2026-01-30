"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Search,
  ExternalLink,
  Github,
  MoreVertical,
  FolderGit2,
  Eye,
  Star,
  Layers,
  LayoutTemplate,
  Filter
} from "lucide-react";

// --- DUMMY DATA ---
const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "MagangHub Platform",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    description: "Platform pencarian magang yang menghubungkan mahasiswa dengan industri menggunakan algoritma matching.",
    tags: ["Next.js", "Tailwind", "Supabase"],
    stats: { views: 1240, stars: 45 },
    links: { demo: "#", repo: "#" }
  },
  {
    id: 2,
    title: "E-Learning Dashboard",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2370&auto=format&fit=crop",
    description: "Redesign antarmuka dashboard pembelajaran untuk meningkatkan engagement pengguna siswa SMK.",
    tags: ["Figma", "Prototyping", "User Research"],
    stats: { views: 850, stars: 32 },
    links: { demo: "#", repo: null } // Repo null = private/design only
  },
  {
    id: 3,
    title: "Smart Attendance App",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2370&auto=format&fit=crop",
    description: "Aplikasi absensi berbasis Geolocation dan Face Recognition untuk karyawan remote.",
    tags: ["React Native", "Firebase", "AI Model"],
    stats: { views: 2100, stars: 120 },
    links: { demo: "#", repo: "#" }
  },
  {
    id: 4,
    title: "Personal Branding Kit",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1626785774573-4b7993143a2d?q=80&w=2370&auto=format&fit=crop",
    description: "Identitas visual lengkap untuk personal branding seorang Fullstack Developer.",
    tags: ["Adobe Illustrator", "Photoshop"],
    stats: { views: 540, stars: 15 },
    links: { demo: "#", repo: null }
  }
];

const CATEGORIES = ["Semua", "Web Development", "Mobile App", "UI/UX Design", "Branding"];

export default function PortofolioPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter Logic
  const filteredProjects = PORTFOLIO_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8 space-y-8">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portofolio Saya</h1>
          <p className="text-gray-500 mt-1">
            Tunjukkan hasil karya terbaikmu kepada perekrut.
          </p>
        </div>
        <button className="group flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#F04E30] to-[#F9A01B] text-white rounded-xl font-medium shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:opacity-95 transition-all">
          <Plus className="size-5 group-hover:rotate-90 transition-transform duration-200" />
          <span>Tambah Proyek</span>
        </button>
      </div>

      {/* 2. STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard 
          icon={FolderGit2} 
          label="Proyek" 
          value={PORTFOLIO_ITEMS.length} 
          color="text-blue-600" 
          bg="bg-blue-50" 
        />
        <StatsCard 
          icon={Eye} 
          label="Dilihat" 
          value="4.2k" 
          color="text-[#F04E30]" 
          bg="bg-orange-50" 
        />
        <StatsCard 
          icon={Star} 
          label="Apresiasi" 
          value="212" 
          color="text-amber-500" 
          bg="bg-amber-50" 
        />
      </div>

      {/* 3. FILTER & SEARCH BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
        
        {/* Category Tabs (Scrollable on mobile) */}
        <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0 px-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activeCategory === cat 
                  ? "bg-gray-900 text-white shadow-md" 
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari proyek..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F04E30]/20 focus:border-[#F04E30] transition-all"
          />
        </div>
      </div>

      {/* 4. PROJECTS GRID */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="bg-orange-50 p-4 rounded-full mb-4">
            <Layers className="size-10 text-[#F04E30]" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">Proyek tidak ditemukan</h3>
          <p className="text-gray-500 max-w-sm mt-2">
            Tidak ada proyek yang cocok dengan filter atau pencarian Anda. Coba kata kunci lain atau tambah proyek baru.
          </p>
        </div>
      )}

    </div>
  );
}

// --- SUB COMPONENTS ---

function StatsCard({ icon: Icon, label, value, color, bg }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className={`p-3 rounded-lg ${bg} ${color}`}>
        <Icon className="size-6" />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all duration-300">
      
      {/* Card Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
        <Image
          src={project.image}
          alt={project.title}
          width={400}
          height={300}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay Action Button */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm hover:text-[#F04E30]">
             <MoreVertical className="size-4" />
          </button>
        </div>
        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
           <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold rounded-md uppercase tracking-wider">
             {project.category}
           </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
           <h3 className="font-bold text-gray-900 line-clamp-1 text-lg group-hover:text-[#F04E30] transition-colors">
             {project.title}
           </h3>
        </div>
        
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-md border border-gray-100 font-medium">
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
             <span className="px-2 py-1 bg-gray-50 text-gray-400 text-xs rounded-md border border-gray-100">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Footer: Links & Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex gap-3">
             {project.links.demo && (
                <Link href={project.links.demo} className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#F04E30] transition-colors" prefetch={false}>
                  <ExternalLink className="size-3.5" /> Demo
                </Link>
             )}
             {project.links.repo && (
                <Link href={project.links.repo} className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black transition-colors" prefetch={false}>
                  <Github className="size-3.5" /> Code
                </Link>
             )}
          </div>
          
          <div className="flex items-center gap-3 text-gray-400 text-xs">
             <span className="flex items-center gap-1">
               <Eye className="size-3" /> {project.stats.views}
             </span>
             <span className="flex items-center gap-1">
               <Star className="size-3" /> {project.stats.stars}
             </span>
          </div>
        </div>
      </div>
    </div>
  );
}