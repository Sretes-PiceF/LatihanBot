"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Download, 
  Plus, 
  Briefcase, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
    ArrowUpDown,
  Zap,
  Flame,
  Users,
  Filter,
  MoreVertical,
    MapPin,
  Layers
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
import { Checkbox } from "@/components/ui/checkbox";

// --- MOCK DATA ---
const VACANCIES = [
  {
    id: 1,
    title: "Frontend Engineer Intern",
    category: "Teknologi",
    type: "Remote",
    date: "24 Okt 2025",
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
    date: "23 Okt 2025",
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
    date: "22 Okt 2025",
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
    date: "20 Okt 2025",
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
    date: "19 Okt 2025",
    status: "Tutup",
    quota: 1,
    applicants: 230,
    is_premium: false,
    is_hot: false,
    statusColor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200"
  }
];

const STATUS_FILTERS = [
  { label: "Semua", count: 24, active: true, color: "bg-orange-500" },
  { label: "Aktif", count: 18, active: false, color: "bg-green-500" },
  { label: "Draft", count: 4, active: false, color: "bg-slate-400" },
  { label: "Premium", count: 6, active: false, color: "bg-yellow-500" },
  { label: "Tutup", count: 2, active: false, color: "bg-red-500" },
];

export default function KelolaLowongan() {
  const [searchTerm, setSearchTerm] = useState("");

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
            <Button variant="outline" size="sm" className="hidden md:flex gap-2 rounded-xl border-slate-200 dark:border-slate-800">
              <Download size={16} /> Export
            </Button>
            <Link href="/org/pasang-lowongan">
              <Button size="sm" className="rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold px-4">
                <Plus size={18} strokeWidth={3} /> Pasang Lowongan
              </Button>
            </Link>
          </div>
        </div>

        {/* --- FILTER & SEARCH CARD --- */}
    <div className="bg-white dark:bg-[#121214] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col gap-5">

  {/* FILTER GRID */}
  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

    {/* Search */}
    <div className="md:col-span-4">
      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">
        Cari Lowongan
      </label>
      <div className="relative group">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500"
        />
        <Input
          placeholder="Judul, posisi, atau kata kunci..."
          className="pl-9 h-10 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60
          border-slate-200 dark:border-slate-800
          focus-visible:ring-2 focus-visible:ring-orange-500/30"
        />
      </div>
    </div>

    {/* Category */}
    <div className="md:col-span-3">
      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">
        Bidang
      </label>
      <div className="relative">
        <Layers size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <Select>
          <SelectTrigger className="h-10 pl-9 w-full text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800">
            <SelectValue placeholder="Semua Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            <SelectItem value="tech">Teknologi</SelectItem>
            <SelectItem value="marketing">Pemasaran</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    {/* Location */}
    <div className="md:col-span-3">
      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">
        Lokasi
      </label>
      <div className="relative">
        <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <Select>
          <SelectTrigger className="w-full h-10 pl-9 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800">
            <SelectValue placeholder="Semua Lokasi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Lokasi</SelectItem>
            <SelectItem value="remote">Remote</SelectItem>
            <SelectItem value="jakarta">Jakarta</SelectItem>
            <SelectItem value="bandung">Bandung</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    {/* Date */}
    <div className="md:col-span-2">
      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2 block">
        Tanggal Terbit
      </label>
      <div className="relative">
        <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <Input
          type="date"
          className="pl-9 h-10 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60
          border-slate-200 dark:border-slate-800 appearance-none"
        />
      </div>
    </div>
  </div>

  {/* STATUS + ACTION */}
  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">

    {/* STATUS FILTER */}
    <div className="flex flex-wrap items-center gap-2">
      {STATUS_FILTERS.map((filter, idx) => (
        <Button
          key={idx}
          size="sm"
          variant="ghost"
          className={`h-8 rounded-lg text-[10px] font-semibold gap-2 px-3
          ${
            filter.active
              ? "bg-orange-500 text-white hover:bg-orange-600 shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          {filter.label === "Semua" ? (
            <Filter size={12} />
          ) : (
            <span className={`size-1.5 rounded-full ${filter.color}`} />
          )}
          {filter.label}
          <Badge
            className={`ml-1 px-1.5 h-4 text-[9px]
            ${
              filter.active
                ? "bg-white/20 text-white"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {filter.count}
          </Badge>
        </Button>
      ))}
    </div>

    {/* ACTION */}
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" className="text-xs gap-1">
        <ArrowUpDown size={14} /> Terbaru
      </Button>
      <Button variant="ghost" size="sm" className="text-xs text-slate-500">
        Reset
      </Button>
    </div>

  </div>
</div>


        {/* --- TABLE SECTION --- */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-slate-900/40">
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800">
                {/* <TableHead className="w-12 text-center pl-6">
                  <Checkbox className="rounded-md border-slate-300 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500" />
                </TableHead> */}
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Informasi Lowongan</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Kuota</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider text-center">Pelamar</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-slate-400 tracking-wider text-right pr-6">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {VACANCIES.map((item) => (
                <TableRow key={item.id} className="group border-slate-50 dark:border-slate-800 hover:bg-orange-50/30 dark:hover:bg-orange-500/5 transition-colors">
                  {/* <TableCell className="text-center pl-6">
                    <Checkbox className="rounded-md border-slate-300 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500" />
                  </TableCell> */}
                  <TableCell>
                    <div className="flex items-center gap-3 py-1">
                      <div className="size-9 rounded-lg bg-gradient-to-br from-orange-100 to-yellow-50 text-orange-600 dark:from-orange-900/40 dark:to-yellow-900/20 dark:text-orange-400 flex items-center justify-center shrink-0 border border-orange-200/50 dark:border-orange-800/50">
                        <Briefcase size={16} />
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-orange-600 transition-colors leading-none">
                            {item.title}
                          </span>
                          {item.is_premium && <Zap size={11} className="text-yellow-500 fill-yellow-500" />}
                          {item.is_hot && <Flame size={11} className="text-orange-500 fill-orange-500" />}
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-tight">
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
                  <TableCell className="text-right pr-6">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="size-8 text-slate-400 hover:text-orange-600">
                        <MoreVertical size={16} />
                      </Button>
                      <Button variant="secondary" size="sm" className="h-7 text-[10px] font-bold gap-1.5 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 hover:bg-orange-100 transition-all border border-orange-100 dark:border-orange-800">
                        Detail <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* --- PAGINATION --- */}
          <div className="px-6 py-3 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Showing <span className="text-orange-600">1 - 5</span> of 24
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="size-7 rounded-lg border-slate-200 dark:border-slate-800">
                <ChevronLeft size={14} />
              </Button>
              <div className="flex items-center gap-1 px-1">
                <Button size="icon" className="size-7 rounded-lg bg-orange-500 text-white text-[10px] font-bold">1</Button>
                <Button variant="ghost" size="icon" className="size-7 rounded-lg text-slate-400 text-[10px] font-bold">2</Button>
              </div>
              <Button variant="outline" size="icon" className="size-7 rounded-lg border-slate-200 dark:border-slate-800">
                <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}