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
  MoreVertical,
  Mail,
  ShieldCheck,
  Building2,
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

// Fungsi helper untuk mendapatkan warna status anggota
const getMemberStatusStyles = (status) => {
  switch (status) {
    case "Aktif":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200";
    case "Cuti":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200";
    case "Masa Percobaan":
      return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200";
    case "Non-Aktif":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border-red-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
};

const INITIAL_MEMBERS = [
  {
    id: 1,
    name: "Andi Pratama",
    email: "andi.pratama@perusahaan.com",
    role: "Senior Frontend Developer",
    username: "andipratama",
    access: "Member",
    dept: "Teknologi",
    joinDate: "2022-01-15",
    status: "Aktif",
    avatar: "https://i.pravatar.cc/150?u=andi",
  },
  {
    id: 2,
    name: "Sarah Wijaya",
    email: "sarah.w@perusahaan.com",
    username: "sarahwijaya",
    role: "UI/UX Designer",
    access: "Staff",
    dept: "Produk",
    joinDate: "2023-05-10",
    status: "Cuti",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.s@perusahaan.com",
    role: "Backend Lead",
    access: "Owner",
    username: "budisantoso",
    dept: "Teknologi",
    joinDate: "2021-11-20",
    status: "Aktif",
    avatar: null,
  },
  {
    id: 4,
    name: "Jessica Tan",
    email: "jessica.tan@perusahaan.com",
    role: "Marketing Specialist",
    access: "Staff",
    dept: "Pemasaran",
    username: "jessicatan",
    joinDate: "2023-08-01",
    status: "Masa Percobaan",
    avatar: "https://i.pravatar.cc/150?u=jessica",
  },
  {
    id: 5,
    name: "Michael Wong",
    email: "michael.wong@perusahaan.com",
    role: "HR Manager",
    access: "Admin",
    username: "michaelwong",
    dept: "Sumber Daya Manusia",
    joinDate: "2022-06-12",
    status: "Aktif",
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
];

const MEMBER_FILTERS = [
  { label: "Semua", count: 124, color: "bg-orange-500" },
  { label: "Aktif", count: 110, color: "bg-green-500" },
  { label: "Alumni", count: 6, color: "bg-orange-400" },
];

const MEMBER_STATUS_OPTIONS = ["Aktif", "Cuti", "Masa Percobaan", "Non-Aktif"];

export default function DaftarAnggotaPerusahaan() {
  const router = useRouter();

  // --- STATES ---
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeStatus, setActiveStatus] = useState("Semua");
  const [deptFilter, setDeptFilter] = useState("all");

  // --- HANDLERS ---
  const handleStatusUpdate = (id, newStatus) => {
    setMembers((prev) =>
      prev.map((mem) => (mem.id === id ? { ...mem, status: newStatus } : mem)),
    );
  };

  // --- LOGIKA FILTER ---
  const filteredMembers = useMemo(() => {
    return members.filter((mem) => {
      const matchesSearch =
        mem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mem.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        activeStatus === "Semua" || mem.status === activeStatus;
      const matchesDept =
        deptFilter === "all" ||
        mem.dept.toLowerCase().includes(deptFilter.toLowerCase());

      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [members, searchTerm, activeStatus, deptFilter]);

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#09090b] min-h-screen p-4 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
        {/* --- PAGE HEADING --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Kelola{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                Anggota
              </span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Kelola data karyawan, jabatan, dan hak akses internal perusahaan
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-slate-200 dark:border-slate-800 gap-2 text-xs"
            >
              <Download size={15} /> Export Anggota
            </Button>
            <Button
              size="sm"
              className="rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold px-4 text-xs"
            >
              <User size={16} strokeWidth={3} /> Tambah Anggota
            </Button>
          </div>
        </div>

        {/* --- FILTER & SEARCH CARD --- */}
        <div className="bg-white dark:bg-[#121214] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search */}
            <div className="md:col-span-7">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest mb-1.5 block">
                Cari Anggota
              </label>
              <div className="relative group">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"
                  size={16}
                />
                <Input
                  placeholder="Cari nama, email, atau jabatan..."
                  className="pl-9 rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs "
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            {/* Department */}
            <div className="md:col-span-5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest mb-1.5 block">
                Kategori
              </label>
              <Select value={deptFilter} onValueChange={setDeptFilter}>
                <SelectTrigger className="rounded-xl w-full bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs ">
                  <div className="flex items-center gap-2">
                    <Building2 size={14} className="text-slate-400" />
                    <SelectValue placeholder="Semua Departemen" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kategori</SelectItem>
                  <SelectItem value="teknologi">Teknologi</SelectItem>
                  <SelectItem value="produk">Produk</SelectItem>
                  <SelectItem value="pemasaran">Pemasaran</SelectItem>
                  <SelectItem value="sdm">Sumber Daya Manusia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Status Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            {MEMBER_FILTERS.map((filter, idx) => (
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
                <TableHead className="text-[10px] font-bold text-slate-400 tracking-wider">
                  Anggota
                </TableHead>
                <TableHead className="text-[10px] font-bold text-slate-400 tracking-wider">
                  Project
                </TableHead>
                <TableHead className="text-[10px] font-bold text-slate-400 tracking-wider">
                  Tgl Bergabung
                </TableHead>
                <TableHead className="text-[10px] font-bold text-slate-400 tracking-wider">
                  Status
                </TableHead>
                <TableHead className="text-[10px] font-bold text-slate-400 tracking-wider text-right pr-6">
                  Role
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow
                  key={member.id}
                  className="group border-slate-50 dark:border-slate-800 hover:bg-orange-50/10 dark:hover:bg-orange-500/5 transition-colors cursor-pointer"
                  onClick={() => router.push(`/members/${member.id}`)}
                >
                  <TableCell>
                    <div className="flex items-center gap-3 py-1">
                      <Avatar className="size-9 border border-white dark:border-slate-700 shadow-sm">
                        <AvatarImage
                          src={member.avatar}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-orange-100 text-orange-600 dark:bg-orange-900/40 text-[10px] font-bold">
                          <User size={14} />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-orange-600 transition-colors leading-none">
                          {member.name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium mt-1 flex items-center gap-1">
                          @{member.username}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {member.role}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-slate-400  tracking-tight">
                          {member.dept}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {member.joinDate}
                    </span>
                  </TableCell>

                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Badge
                      className={`h-4 text-[8px] px-1.5 bg-slate-100 text-slate-500 dark:bg-slate-800 border-none font-bold ${getMemberStatusStyles(member.status)}`}
                    >
                      {member.status}
                    </Badge>
                  </TableCell>

                  <TableCell
                    className="text-right pr-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <Badge className="h-4 text-[8px] px-1.5 bg-slate-100 text-slate-500 dark:bg-slate-800 border-none font-bold ">
                        <ShieldCheck size={8} className="mr-1" />{" "}
                        {member.access}
                      </Badge>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* --- PAGINATION --- */}
          <div className="px-6 py-3 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold text-slate-400 tracking-widest">
              Total Anggota:{" "}
              <span className="text-orange-600">
                {filteredMembers.length} Personel
              </span>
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
                  className="size-7 rounded-lg bg-orange-500 text-white text-[10px] font-bold"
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
