"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Download,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  BadgeCheck,
  User,
  Filter,
  MoreVertical,
  Mail,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Fungsi helper untuk mendapatkan warna status
const getStatusStyles = (status) => {
  switch (status) {
    case "Baru":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200";
    case "Review CV":
      return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200";
    case "Seleksi":
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200";
    case "Ditolak":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border-red-200";
    case "Diterima":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
};

const INITIAL_APPLICANTS = [
  {
    id: 1,
    name: "Andi Pratama",
    email: "andi.pratama@gmail.com",
    position: "Frontend Engineer Intern",
    positionId: "1", // ID untuk navigasi lowongan
    dept: "Teknologi",
    date: "2023-10-24",
    status: "Seleksi",
    avatar: "https://i.pravatar.cc/150?u=andi",
  },
  {
    id: 2,
    name: "Sarah Wijaya",
    email: "sarah.w@outlook.com",
    position: "UI/UX Designer Intern",
    positionId: "job-102",
    dept: "Produk",
    date: "2023-10-23",
    status: "Baru",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.s@gmail.com",
    position: "Backend Engineer Intern",
    positionId: "job-103",
    dept: "Teknologi",
    date: "2023-10-22",
    status: "Review CV",
    avatar: null,
  },
  {
    id: 4,
    name: "Jessica Tan",
    email: "jessica.tan@yahoo.com",
    position: "Digital Marketing Intern",
    positionId: "job-104",
    dept: "Pemasaran",
    date: "2023-10-20",
    status: "Ditolak",
    avatar: "https://i.pravatar.cc/150?u=jessica",
  },
  {
    id: 5,
    name: "Michael Wong",
    email: "michael.wong@dev.io",
    position: "Frontend Engineer Intern",
    positionId: "job-101",
    dept: "Teknologi",
    date: "2023-10-19",
    status: "Diterima",
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
];

const STATUS_FILTERS = [
  { label: "Semua", count: 48, color: "bg-orange-500" },
  { label: "Baru", count: 12, color: "bg-blue-400" },
  { label: "Review CV", count: 8, color: "bg-orange-400" },
  { label: "Seleksi", count: 15, color: "bg-purple-500" },
  { label: "Ditolak", count: 13, color: "bg-red-500" },
  { label: "Diterima", count: 13, color: "bg-green-500" },
];

const STATUS_OPTIONS = ["Baru", "Review CV", "Seleksi", "Ditolak", "Diterima"];

export default function DaftarPelamarCompact() {
  const router = useRouter();

  // --- STATES ---
  const [applicants, setApplicants] = useState(INITIAL_APPLICANTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeStatus, setActiveStatus] = useState("Semua");
  const [posFilter, setPosFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");

  // --- HANDLERS ---
  const handleStatusUpdate = (id, newStatus) => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app)),
    );
  };

  // --- LOGIKA FILTER ---
  const filteredApplicants = useMemo(() => {
    return applicants.filter((app) => {
      const matchesSearch =
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        activeStatus === "Semua" || app.status === activeStatus;
      const matchesPos =
        posFilter === "all" ||
        app.position.toLowerCase().includes(posFilter.toLowerCase());
      const matchesDate = !dateFilter || app.date === dateFilter;

      return matchesSearch && matchesStatus && matchesPos && matchesDate;
    });
  }, [applicants, searchTerm, activeStatus, posFilter, dateFilter]);

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#09090b] min-h-screen p-4 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
        {/* --- PAGE HEADING --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Daftar{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                Pengajuan
              </span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Kelola dan review pengajuanan magang yang masuk ke organisasi
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => alert("Exporting data...")}
              variant="outline"
              size="sm"
              className="rounded-xl border-slate-200 dark:border-slate-800 gap-2  text-xs"
            >
              <Download size={15} /> Export CSV
            </Button>
            <Button
              size="sm"
              className="rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold  px-4 text-xs"
            >
              <Search size={16} strokeWidth={3} /> Cari Kandidat
            </Button>
          </div>
        </div>

        {/* --- FILTER & SEARCH CARD --- */}
        <div className="bg-white dark:bg-[#121214] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search */}
            <div className="md:col-span-5">
              <label className="text-[10px] font-bold text-slate-400  tracking-widest mb-1.5 block">
                Nama Kandidat
              </label>
              <div className="relative group">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"
                  size={16}
                />
                <Input
                  placeholder="Cari nama atau email..."
                  className="pl-9 rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs "
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            {/* Position */}
            <div className="md:col-span-4">
              <label className="text-[10px] font-bold text-slate-400  tracking-widest mb-1.5 block">
                Posisi
              </label>
              <Select value={posFilter} onValueChange={setPosFilter}>
                <SelectTrigger className="rounded-xl w-full bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs ">
                  <div className="flex items-center gap-2">
                    <Briefcase size={14} className="text-slate-400" />
                    <SelectValue placeholder="Semua Lowongan" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Lowongan</SelectItem>
                  <SelectItem value="frontend">Frontend Developer</SelectItem>
                  <SelectItem value="uiux">UI/UX Designer</SelectItem>
                  <SelectItem value="backend">Backend Engineer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* Date */}
            <div className="md:col-span-3">
              <label className="text-[10px] font-bold text-slate-400  tracking-widest mb-1.5 block">
                Periode
              </label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <Input
                  type="date"
                  className="pl-9 rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs "
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Compact Status Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            {STATUS_FILTERS.map((filter, idx) => (
              <Button
                key={idx}
                onClick={() => setActiveStatus(filter.label)}
                variant={activeStatus === filter.label ? "default" : "outline"}
                size="sm"
                className={`h-8 rounded-lg text-[10px] font-bold gap-2 ${
                  activeStatus === filter.label
                    ? "bg-orange-500 hover:bg-orange-600 text-white border-none"
                    : "bg-transparent text-slate-500 dark:text-slate-400"
                }`}
              >
                {filter.label === "Semua" ? (
                  <BadgeCheck size={13} />
                ) : (
                  <span className={`size-1.5 rounded-full ${filter.color}`} />
                )}
                {filter.label}
                <Badge
                  variant="secondary"
                  className="ml-0.5 px-1 py-0 h-4 text-[9px] bg-black/5 dark:bg-white/10 font-bold"
                >
                  {filter.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* --- TABLE SECTION --- */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-slate-900/40 font-bold">
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800">
                <TableHead className="text-[10px] font-bold  text-slate-400 tracking-wider">
                  Kandidat
                </TableHead>
                <TableHead className="text-[10px] font-bold  text-slate-400 tracking-wider">
                  Lowongan
                </TableHead>
                <TableHead className="text-[10px] font-bold  text-slate-400 tracking-wider">
                  Tgl Ajukan
                </TableHead>
                <TableHead className="text-[10px] font-bold  text-slate-400 tracking-wider">
                  Status
                </TableHead>
                <TableHead className="text-[10px] font-bold  text-slate-400 tracking-wider text-right pr-6">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplicants.map((applicant) => (
                <TableRow
                  key={applicant.id}
                  className="group border-slate-50 dark:border-slate-800 hover:bg-orange-50/10 dark:hover:bg-orange-500/5 transition-colors cursor-pointer"
                  onClick={() => router.push(`/members/${applicant.id}`)} // Ke Profil Anggota
                >
                  <TableCell>
                    <div className="flex items-center gap-3 py-1">
                      <Avatar className="size-9 border border-white dark:border-slate-700 shadow-sm">
                        <AvatarImage
                          src={applicant.avatar}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-orange-100 text-orange-600 dark:bg-orange-900/40 text-[10px] font-bold">
                          <User size={14} />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-orange-600 transition-colors leading-none">
                          {applicant.name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium mt-1 flex items-center gap-1">
                          <Mail size={10} /> {applicant.email}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* KOLOM LOWONGAN - Navigasi ke Lowongan/id & Hover Text Saja */}
                  <TableCell
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/jobs/${applicant.positionId}`);
                    }}
                  >
                    <div className="flex flex-col group/text w-fit">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover/text:text-orange-500 group-hover/text:underline decoration-orange-500 underline-offset-2 transition-all">
                        {applicant.position}
                      </span>
                      <span className="text-[9px] font-bold text-slate-400  tracking-tight mt-0.5">
                        {applicant.dept}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {applicant.date}
                    </span>
                  </TableCell>

                  {/* KOLOM STATUS - Bisa dirubah langsung */}
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Select
                      defaultValue={applicant.status}
                      onValueChange={(val) =>
                        handleStatusUpdate(applicant.id, val)
                      }
                    >
                      <SelectTrigger
                        className={`h-2 w-fit min-w-[100px] text-[9px] font-bold  tracking-wider px-2 border-none rounded-lg shadow-none focus:ring-0 ${getStatusStyles(applicant.status)}`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_OPTIONS.map((opt) => (
                          <SelectItem
                            key={opt}
                            value={opt}
                            className="text-[10px] font-bold "
                          >
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>

                  <TableCell
                    className="text-right pr-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        onClick={() =>
                          router.push(
                            `/industri/pelamar/seleksi/${applicant.id}`,
                          )
                        } // Ke Halaman Seleksi
                        variant="secondary"
                        size="sm"
                        className="h-7 text-[10px] font-bold gap-1.5 rounded-lg bg-orange-50 dark:bg-orange-500/10 text-orange-600 hover:bg-orange-500 hover:text-white transition-all border border-orange-100 dark:border-orange-800 px-3 group/btn"
                      >
                        Seleksi{" "}
                        <ArrowRight
                          size={12}
                          className="group-hover/btn:translate-x-0.5 transition-transform"
                        />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredApplicants.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-10 text-slate-400 text-xs"
                  >
                    Tidak ada pelamar yang ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* --- PAGINATION --- */}
          <div className="px-6 py-3 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold text-slate-400  tracking-widest">
              Showing{" "}
              <span className="text-orange-600">
                1 - {filteredApplicants.length}
              </span>{" "}
              of {applicants.length}
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="size-7 rounded-lg border-slate-200 dark:border-slate-800"
              >
                <ChevronLeft size={14} />
              </Button>
              <div className="flex items-center gap-1 px-1">
                <Button
                  size="icon"
                  className="size-7 rounded-lg bg-orange-500 text-white text-[10px] font-bold border-none shadow-sm shadow-orange-200"
                >
                  1
                </Button>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="size-7 rounded-lg border-slate-200 dark:border-slate-800"
              >
                <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
