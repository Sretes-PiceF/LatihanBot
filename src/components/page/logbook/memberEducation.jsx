"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Plus,
  Calendar as CalendarIcon,
  Search,
  RotateCcw,
  CheckCircle2,
  User,
  Building2,
  Briefcase,
} from "lucide-react";
import {
  format,
  startOfDay,
  endOfDay,
  isAfter,
  isBefore,
  isSameDay,
} from "date-fns";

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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ReportDialog from "./report-dialog"; // Pastikan file ini ada di folder yang sama

export default function MemberEducation({ locale, orgId, canDelete = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [reports, setReports] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  // FETCH DATA API
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch(`/${locale}/api/reports?orgId=${orgId}`);
        const rawData = await res.json();

        // --- NORMALISASI DATA (PENTING AGAR TABEL TIDAK KOSONG) ---
        // Kita memetakan berbagai kemungkinan struktur data API ke format tabel
        const normalizedData = Array.isArray(rawData)
          ? rawData.map((item, index) => ({
              id: item.id || `temp-id-${index}`, // Fallback ID agar tidak error key
              date: item.date || new Date().toISOString(),

              // Handle User (bisa object nested atau flat string)
              user_name:
                item.user?.name ||
                item.user_name ||
                item.username ||
                "Tanpa Nama",
              user_avatar: item.user?.image || item.user_avatar || "",
              user_role: item.user?.role || item.user_role || "Member", // Jabatan di group

              // Handle Organization
              org_name:
                item.organization?.name || item.org_name || "Organisasi",

              // Handle Project/Group
              group_name:
                item.group?.title ||
                item.group_name ||
                item.project ||
                "Project Umum",
              group_id: item.group?.id || item.groupId || item.project_id,

              // Handle Tasks & Verifikasi
              tasks: item.tasks || [],
              screenshots: item.screenshots || item.files || [],
              ver1: item.ver1 || false,
              ver2: item.ver2 || false,
            }))
          : [];

        setReports(normalizedData);

        // Debugging: Cek data di console browser
        console.log("Data Laporan Normalisasi:", normalizedData);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    if (orgId) fetchReports();
  }, [locale, orgId]);

  // LOGIKA FILTER
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const itemDate = new Date(item.date);

      const matchesSearch =
        (item.user_name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (item.group_name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (item.tasks || []).some((t) =>
          t.toLowerCase().includes(searchTerm.toLowerCase()),
        );

      const matchesProject =
        selectedProject === "all" || item.group_name === selectedProject;

      const matchesStartDate =
        !startDate ||
        isAfter(itemDate, startOfDay(startDate)) ||
        isSameDay(itemDate, startDate);
      const matchesEndDate =
        !endDate ||
        isBefore(itemDate, endOfDay(endDate)) ||
        isSameDay(itemDate, endDate);

      return (
        matchesSearch && matchesProject && matchesStartDate && matchesEndDate
      );
    });
  }, [searchTerm, selectedProject, startDate, endDate, reports]);

  // Ambil list unik project untuk dropdown filter
  const uniqueProjects = useMemo(() => {
    const projects = reports.map((r) => r.group_name).filter(Boolean);
    return [...new Set(projects)];
  }, [reports]);

  const handleSaveReport = async (entries) => {
    console.log("Simpan Data ke API:", entries);
    setIsDialogOpen(false);
    // Tambahkan logika refresh data di sini
  };

  const handleDeleteReport = async (id) => {
    console.log("Hapus ID ke API:", id);
    setReports((prev) => prev.filter((r) => r.id !== id));
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* TOOLBAR */}
      <div className="flex flex-col xl:flex-row items-end justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-end gap-3 w-full xl:w-auto flex-1">
          {/* Search */}
          <div className="flex-1 min-w-[200px] space-y-1.5">
            <Label className="text-xs font-semibold text-slate-500 ml-1">
              Pencarian
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari user, project..."
                className="pl-9 h-9 text-sm border-slate-200 focus-visible:ring-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filter Project */}
          <div className="w-[180px] space-y-1.5">
            <Label className="text-xs font-semibold text-slate-500 ml-1">
              Project
            </Label>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="h-9 text-sm focus:ring-orange-500 bg-white border-slate-200">
                <SelectValue placeholder="Semua" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Project</SelectItem>
                {uniqueProjects.map((p, idx) => (
                  <SelectItem key={`${p}-${idx}`} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Range Tanggal */}
          <div className="flex items-center gap-2">
            <div className="w-[130px] space-y-1.5">
              <Label className="text-xs font-semibold text-slate-500 ml-1">
                Mulai
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-9 justify-start text-xs px-2 border-slate-200 text-slate-600 font-normal bg-white"
                  >
                    <CalendarIcon className="mr-2 h-3.5 w-3.5 text-orange-500" />
                    {startDate ? format(startDate, "dd/MM/yy") : "Tanggal"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="w-[130px] space-y-1.5">
              <Label className="text-xs font-semibold text-slate-500 ml-1">
                Selesai
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-9 justify-start text-xs px-2 border-slate-200 text-slate-600 font-normal bg-white"
                  >
                    <CalendarIcon className="mr-2 h-3.5 w-3.5 text-orange-500" />
                    {endDate ? format(endDate, "dd/MM/yy") : "Tanggal"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Reset */}
          {(searchTerm ||
            selectedProject !== "all" ||
            startDate ||
            endDate) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSelectedProject("all");
                setStartDate(null);
                setEndDate(null);
              }}
              className="h-9 mb-0.5 text-slate-400 hover:text-orange-500"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Tombol Tambah */}
        <div className="w-full xl:w-auto">
          <div className="h-[21px] xl:block hidden"></div>{" "}
          {/* Spacer untuk alignment label */}
          <Button
            onClick={() => {
              setSelectedReport(null);
              setIsDialogOpen(true);
            }}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-9 px-6 shadow-md transition-transform active:scale-95 w-full"
          >
            <Plus className="mr-2 h-4 w-4" /> Buat Laporan
          </Button>
        </div>
      </div>

      {/* TABLE DATA */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden text-slate-800">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow>
              <TableHead className="w-[120px] font-bold text-slate-700">
                Tanggal
              </TableHead>
              <TableHead className="w-[220px] font-bold text-slate-700">
                Nama User
              </TableHead>
              <TableHead className="w-[150px] font-bold text-slate-700">
                Role Group
              </TableHead>
              <TableHead className="w-[180px] font-bold text-slate-700">
                Organisasi
              </TableHead>
              <TableHead className="w-[200px] font-bold text-slate-700">
                Project / Group
              </TableHead>
              <TableHead className="w-[80px] text-center font-bold text-slate-700">
                Ver 1
              </TableHead>
              <TableHead className="w-[80px] text-center font-bold text-slate-700">
                Ver 2
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.length > 0 ? (
              filteredReports.map((item, index) => (
                <TableRow
                  key={item.id || index} // Fix Error Key
                  className="cursor-pointer hover:bg-orange-50/50 transition-colors border-b border-slate-100 last:border-0"
                  onClick={() => {
                    setSelectedReport(item);
                    setIsDialogOpen(true);
                  }}
                >
                  {/* 1. Tanggal */}
                  <TableCell className="text-sm font-medium text-slate-500 whitespace-nowrap">
                    {format(new Date(item.date), "dd MMM yyyy")}
                  </TableCell>

                  {/* 2. Nama User */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 border border-slate-200">
                        <AvatarImage src={item.user_avatar} />
                        <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-xs">
                          {item.user_name
                            ? item.user_name.substring(0, 2).toUpperCase()
                            : "UN"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 text-sm truncate max-w-[150px]">
                          {item.user_name}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* 3. Group User pada Organisasi */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="font-normal text-slate-600 bg-slate-50 border-slate-200 whitespace-nowrap"
                    >
                      <User className="mr-1 h-3 w-3 text-orange-500" />{" "}
                      {item.user_role}
                    </Badge>
                  </TableCell>

                  {/* 4. Nama Organisasi */}
                  <TableCell className="text-sm text-slate-600 truncate max-w-[160px]">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.org_name}</span>
                    </div>
                  </TableCell>

                  {/* 5. Nama Group pada Laporan */}
                  <TableCell>
                    <div className="flex items-center gap-2 font-semibold text-orange-600 truncate max-w-[180px]">
                      <Briefcase className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{item.group_name}</span>
                    </div>
                  </TableCell>

                  {/* 6. Ver 1 */}
                  <TableCell className="text-center">
                    {item.ver1 ? (
                      <CheckCircle2 className="mx-auto h-5 w-5 text-green-500" />
                    ) : (
                      <div className="mx-auto h-2 w-2 rounded-full bg-slate-200" />
                    )}
                  </TableCell>

                  {/* 7. Ver 2 */}
                  <TableCell className="text-center">
                    {item.ver2 ? (
                      <CheckCircle2 className="mx-auto h-5 w-5 text-blue-500" />
                    ) : (
                      <div className="mx-auto h-2 w-2 rounded-full bg-slate-200" />
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-60 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <Search className="h-10 w-10 mb-2 opacity-20" />
                    <p className="font-medium">Belum ada laporan ditemukan.</p>
                    <p className="text-xs">
                      Coba ubah filter atau tanggal pencarian.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* DIALOG COMPONENT */}
      <ReportDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editData={selectedReport}
        onSave={handleSaveReport}
        canDelete={canDelete}
        onDelete={handleDeleteReport}
        locale={locale}
      />
    </div>
  );
}
