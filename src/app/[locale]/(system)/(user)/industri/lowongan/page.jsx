"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Search, 
  Download, 
  Plus, 
  Briefcase, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown,
  Zap,
  Flame,
  Users,
  Filter,
  MoreVertical,
  MapPin,
  Layers,
  Edit,
  Trash2,
  EyeOff
} from "lucide-react";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const VACANCIES = [
  {
    id: 1,
    title: "Frontend Engineer Intern",
    category: "Teknologi",
    type: "Remote",
    date: "2025-10-24",
    status: "Aktif",
    quota: 5,
    applicants: 48,
    is_premium: true,
    is_hot: true,
    statusColor: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200"
  },
  {
    id: 2,
    title: "UI/UX Designer Intern",
    category: "Produk & Desain",
    type: "WFO (Jakarta)",
    date: "2025-10-23",
    status: "Aktif",
    quota: 2,
    applicants: 125,
    is_premium: true,
    is_hot: false,
    statusColor: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200"
  },
  {
    id: 3,
    title: "Backend Engineer Intern",
    category: "Teknologi",
    type: "Hybrid",
    date: "2025-10-22",
    status: "Draft",
    quota: 3,
    applicants: 0,
    is_premium: false,
    is_hot: false,
    statusColor: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200"
  },
  {
    id: 4,
    title: "Digital Marketing Intern",
    category: "Pemasaran",
    type: "Remote",
    date: "2025-10-20",
    status: "Aktif",
    quota: 10,
    applicants: 89,
    is_premium: false,
    is_hot: true,
    statusColor: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200"
  },
  {
    id: 5,
    title: "Content Writer Intern",
    category: "Pemasaran",
    type: "Hybrid",
    date: "2025-10-19",
    status: "Tutup",
    quota: 1,
    applicants: 230,
    is_premium: false,
    is_hot: false,
    statusColor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200"
  }
];

export default function KelolaLowongan() {
  const router = useRouter();
  
  // --- STATES UNTUK FILTER ---
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");

  // --- LOGIKA FILTERING ---
  const filteredData = useMemo(() => {
    return VACANCIES.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "Semua" || item.status === statusFilter || (statusFilter === "Premium" && item.is_premium);
      const matchesCategory = categoryFilter === "all" || item.category.toLowerCase().includes(categoryFilter.toLowerCase());
      const matchesLocation = locationFilter === "all" || item.type.toLowerCase().includes(locationFilter.toLowerCase());
      
      return matchesSearch && matchesStatus && matchesCategory && matchesLocation;
    });
  }, [search, statusFilter, categoryFilter, locationFilter]);

  const handleReset = () => {
    setSearch("");
    setStatusFilter("Semua");
    setCategoryFilter("all");
    setLocationFilter("all");
  };

  const handleExport = () => {
    alert("Mengekspor " + filteredData.length + " data ke Excel...");
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#09090b] min-h-screen p-4 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
        
        {/* --- PAGE HEADING --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
             <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Daftar <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">Lowongan Magang</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Monitor performa dan publikasi lowongan magang organisasi Anda
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleExport} variant="outline" size="sm" className="hidden md:flex gap-2 rounded-xl border-slate-200 dark:border-slate-800">
              <Download size={16} /> Export
            </Button>
            <Link href="/industri/lowongan/pasang-lowongan" prefetch={false}>
              <Button size="sm" className="rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold px-4">
                <Plus size={18} strokeWidth={3} /> Pasang Lowongan
              </Button>
            </Link>
          </div>
        </div>

        {/* --- FILTER & SEARCH CARD --- */}
        <div className="bg-white dark:bg-[#121214] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search */}
            <div className="md:col-span-4">
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">Cari Lowongan</label>
              <div className="relative group">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Judul, posisi, atau kata kunci..."
                  className="pl-9 h-10 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 focus-visible:ring-2 focus-visible:ring-orange-500/30"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="md:col-span-3">
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">Bidang</label>
              <div className="relative">
                <Layers size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full h-10 pl-9 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800">
                    <SelectValue placeholder="Semua Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Kategori</SelectItem>
                    <SelectItem value="teknologi">Teknologi</SelectItem>
                    <SelectItem value="produk">Produk & Desain</SelectItem>
                    <SelectItem value="pemasaran">Pemasaran</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Location Filter */}
            <div className="md:col-span-3">
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">Lokasi</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-full h-10 pl-9 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800">
                    <SelectValue placeholder="Semua Lokasi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Lokasi</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="jakarta">Jakarta</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Date (Mock) */}
            <div className="md:col-span-2">
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">Tanggal Terbit</label>
              <Input type="date" className="h-10 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: "Semua", color: "bg-orange-500" },
                { label: "Aktif", color: "bg-green-500" },
                { label: "Draft", color: "bg-slate-400" },
                { label: "Premium", color: "bg-yellow-500" },
                { label: "Tutup", color: "bg-red-500" },
              ].map((filter) => (
                <Button
                  key={filter.label}
                  onClick={() => setStatusFilter(filter.label)}
                  size="sm"
                  variant="ghost"
                  className={`h-8 rounded-lg text-[10px] font-semibold gap-2 px-3 ${
                    statusFilter === filter.label ? "bg-orange-500 text-white hover:bg-orange-600 shadow-sm" : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {filter.label === "Semua" ? <Filter size={12} /> : <span className={`size-1.5 rounded-full ${filter.color}`} />}
                  {filter.label}
                </Button>
              ))}
            </div>
            <Button onClick={handleReset} variant="ghost" size="sm" className="text-xs text-slate-500">Reset</Button>
          </div>
        </div>

        {/* --- TABLE SECTION --- */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-slate-900/40">
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800">
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider pl-6">Informasi Lowongan</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Kuota</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider text-center">Pelamar</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider text-right pr-6">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <TableRow 
                    key={item.id} 
                    onClick={() => router.push(`/industri/lowongan/${item.id}`)}
                    className="group border-slate-50 dark:border-slate-800 hover:bg-orange-50/30 dark:hover:bg-orange-500/5 transition-colors cursor-pointer"
                  >
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3 py-1">
                        <div className="size-9 rounded-lg bg-gradient-to-br from-orange-100 to-yellow-50 text-orange-600 dark:from-orange-900/40 dark:to-yellow-900/20 dark:text-orange-400 flex items-center justify-center shrink-0 border border-orange-200/50">
                          <Briefcase size={16} />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-orange-600 transition-colors">
                              {item.title}
                            </span>
                            {item.is_premium && <Zap size={11} className="text-yellow-500 fill-yellow-500" />}
                            {item.is_hot && <Flame size={11} className="text-orange-500 fill-orange-500" />}
                          </div>
                          <span className="text-[10px] text-slate-400 font-medium mt-1 uppercase">
                            {item.category} • {item.date}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.quota} Kuota</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1 mt-0.5">
                          <Users size={10} /> {item.type}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="px-2.5 py-0.5 dark:bg-slate-900 text-slate-700 dark:text-slate-300 dark:border-slate-800">
                        {item.applicants}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-[9px] font-bold uppercase tracking-wider h-5 ${item.statusColor}`}>
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8 text-slate-400 hover:text-orange-600">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 rounded-xl">
                          <DropdownMenuItem onClick={() => router.push(`/industri/lowongan/edit/${item.id}`)} className="text-xs gap-2">
                            <Edit size={14} /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-xs gap-2">
                            <EyeOff size={14} /> Nonaktifkan
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-xs gap-2 text-red-500 focus:text-red-500">
                            <Trash2 size={14} /> Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-slate-400 text-xs">
                    Tidak ada lowongan yang ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* --- PAGINATION --- */}
          <div className="px-6 py-3 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Showing <span className="text-orange-600">{filteredData.length}</span> of {VACANCIES.length}
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="size-7 rounded-lg border-slate-200 dark:border-slate-800"><ChevronLeft size={14} /></Button>
              <Button size="icon" className="size-7 rounded-lg bg-orange-500 text-white text-[10px] font-bold">1</Button>
              <Button variant="outline" size="icon" className="size-7 rounded-lg border-slate-200 dark:border-slate-800"><ChevronRight size={14} /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}