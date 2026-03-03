"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import {
  Plus,
  Search,
  Filter,
  Loader2,
  Users, // Icon baru untuk Grup
  Calendar as CalendarIcon,
  Download,
  Upload,
} from "lucide-react";
import { format, startOfDay, subDays, isAfter, isBefore } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import * as XLSX from "xlsx";

// Shadcn UI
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";
import EvaluationDetailDialog from "@/components/Dialog/detail-penilaian";
import EvaluationAddDialog from "@/components/Dialog/tambah-penilaian";

export default function EvaluationPage() {
  const params = useParams();
  const orgId = params.id;
  const { locale } = useLang();
  const today = startOfDay(new Date());

  // --- REFS ---
  const hasAutoApplied = useRef(false);
  const dataCache = useRef({});
  const lastFilterKey = useRef("");
  const fileInputRef = useRef(null);

  // --- STATE UTAMA ---
  const [evaluations, setEvaluations] = useState([]);
  const [users, setUsers] = useState([]);
  const [groups, setGroups] = useState([]); // State untuk daftar grup
  const [loading, setLoading] = useState(true);
  const [isMetadataLoaded, setIsMetadataLoaded] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  // --- STATE FILTER ---
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [groupFilter, setGroupFilter] = useState("all"); // State filter grup
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);
  const { formatDate, formatDateRange } = useDateFormatter();

  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // --- VALIDASI TANGGAL ---
  const handleStartDateChange = (newStart) => {
    if (!newStart) return;
    setStartDate(newStart);
    if (isAfter(newStart, endDate)) setEndDate(newStart);
  };

  const handleEndDateChange = (newEnd) => {
    if (!newEnd) return;
    setEndDate(newEnd);
    if (isBefore(newEnd, startDate)) setStartDate(newEnd);
  };

  // --- FETCH METADATA (Users & Groups) ---
  const fetchMetadata = useCallback(async () => {
    try {
      const [userRes, groupRes] = await Promise.all([
        fetch(`/${locale}/api/users`),
        fetch(`/${locale}/api/groups?orgId=${orgId}`), // Ambil data grup berdasarkan orgId
      ]);
      const userData = await userRes.json();
      const groupData = await groupRes.json();

      setUsers(Array.isArray(userData) ? userData : userData.data || []);
      setGroups(Array.isArray(groupData) ? groupData : groupData.data || []);
      setIsMetadataLoaded(true);
    } catch (error) {
      console.error("Metadata Error:", error);
    }
  }, [locale, orgId]);

  // --- FETCH DATA EVALUASI ---
  const handleTerapkan = useCallback(
    async (forceRefresh = false) => {
      if (!orgId) return;

      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          orgId: orgId.toString(),
          search: searchQuery,
          category: categoryFilter === "all" ? "" : categoryFilter,
          groupId: groupFilter === "all" ? "" : groupFilter, // Kirim groupId ke API
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        });

        const evalRes = await fetch(
          `/${locale}/api/evaluations?${queryParams.toString()}`,
        );
        const evalData = await evalRes.json();

        setEvaluations(
          Array.isArray(evalData) ? evalData : evalData.data || [],
        );
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    },
    [
      orgId,
      locale,
      searchQuery,
      categoryFilter,
      groupFilter,
      startDate,
      endDate,
    ],
  );

  useEffect(() => {
    fetchMetadata();
  }, [fetchMetadata]);

  useEffect(() => {
    if (orgId && isMetadataLoaded && !hasAutoApplied.current) {
      handleTerapkan();
      hasAutoApplied.current = true;
    }
  }, [orgId, isMetadataLoaded, handleTerapkan]);

  const getUser = (userId) => {
    return (
      users.find((u) => String(u.id) === String(userId)) || {
        name: `User #${userId}`,
      }
    );
  };

  const handleUpdateEvaluation = async (updatedData) => {
    try {
      const response = await fetch(
        `/${locale}/api/evaluations/${updatedData.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedData),
        },
      );

      if (response.ok) {
        alert("Penilaian berhasil diperbarui!");
        handleTerapkan(true); // Paksa refresh data & hapus cache
      } else {
        throw new Error("Gagal memperbarui data");
      }
    } catch (error) {
      alert("Terjadi kesalahan saat memperbarui.");
      console.error(error);
    }
  };

  // --- EXPORT EXCEL (JSX Version) ---
  const handleExportExcel = () => {
    if (evaluations.length === 0) return alert("Tidak ada data untuk diekspor");

    const dataToExport = evaluations.map((item) => {
      const member = getUser(item.user_id);
      const evaluator = getUser(item.created_by);
      return {
        ID: item.id,
        Tanggal: format(new Date(item.created_at), "yyyy-MM-dd"),
        "Nama Anggota": member.name,
        Kategori: item.category,
        Penilai: evaluator.name,
        Deskripsi: item.description || "-",
        Nilai: item.value_number,
        Grade: item.value_alphabet,
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Penilaian");
    XLSX.writeFile(
      workbook,
      `Export_Penilaian_${format(new Date(), "yyyyMMdd")}.xlsx`,
    );
  };

  const handleSaveEvaluation = async (newRating) => {
    try {
      const response = await fetch(`/${locale}/api/evaluations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newRating,
          orgId: orgId,
          created_by: 3, // ID user penilai (sesuaikan session)
        }),
      });

      if (response.ok) {
        // Refresh data tabel setelah simpan berhasil
        handleTerapkan(true);
        alert("Penilaian berhasil disimpan!");
      } else {
        throw new Error("Gagal menyimpan data");
      }
    } catch (error) {
      alert("Terjadi kesalahan saat menyimpan.");
      console.error(error);
    }
  };

  // --- IMPORT EXCEL (JSX Version) ---
  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const bstr = event.target.result;
        const workbook = XLSX.read(bstr, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const fileData = XLSX.utils.sheet_to_json(sheet);

        for (const row of fileData) {
          await fetch(`/${locale}/api/evaluations`, {
            method: "POST",
            body: JSON.stringify({
              orgId: orgId,
              user_id: row["User ID"] || row["user_id"],
              category: row["Kategori"] || "Kinerja",
              description: row["Deskripsi"] || "",
              value_number: row["Nilai"] || 0,
              created_by: 1,
            }),
          });
        }

        alert("Import Selesai!");
        handleTerapkan(true);
      } catch (error) {
        console.error("Import error:", error);
        alert("Gagal impor. Cek format excel.");
      } finally {
        setIsImporting(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="w-full mx-auto py-4 md:py-8 px-4 space-y-6">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Penilaian
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full md:w-48">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTerapkan(true)}
              className="pl-9 h-9 text-sm bg-white"
            />
          </div>
          {/* FILTER GROUP (BARU) */}
          <Select value={groupFilter} onValueChange={setGroupFilter}>
            <SelectTrigger className="w-[150px] h-9 text-sm bg-white shrink-0">
              <Users className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Grup" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Grup</SelectItem>
              {groups.map((group) => (
                <SelectItem key={group.id} value={String(group.id)}>
                  {group.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px] h-9 text-sm bg-white shrink-0">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              <SelectItem value="Kinerja">Kinerja</SelectItem>
              <SelectItem value="Kedisiplinan">Kedisiplinan</SelectItem>
              <SelectItem value="Sikap">Sikap</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center rounded-md border border-slate-200 bg-white shadow-sm h-9 overflow-hidden shrink-0">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-xs md:text-sm font-normal rounded-none"
                >
                  {format(startDate, "dd MMM yyyy", { locale: idLocale })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="center">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={handleStartDateChange}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <div className="h-4 w-[1px] bg-slate-200 shrink-0" />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-xs md:text-sm font-normal rounded-none"
                >
                  {format(endDate, "dd MMM yyyy", { locale: idLocale })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="center">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={handleEndDateChange}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              onClick={() => handleTerapkan(true)}
              disabled={loading}
              className="h-9 bg-orange-500 hover:bg-orange-600 text-white px-4"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Tampilkan"
              )}
            </Button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImportExcel}
              accept=".xlsx, .xls"
              className="hidden"
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef.current.click()}
              disabled={isImporting}
              className="h-9 border-slate-200 px-3 hover:bg-slate-50 text-slate-600"
            >
              <Upload className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline text-xs">Import</span>
            </Button>

            <Button
              variant="outline"
              onClick={handleExportExcel}
              className="h-9 border-slate-200 px-3 hover:bg-slate-50 text-slate-600"
            >
              <Download className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline text-xs">Export</span>
            </Button>

            <Button
              onClick={() => setIsAddOpen(true)}
              className="bg-orange-500 hover:bg-orange-600 ..."
            >
              <Plus className="mr-2 h-4 w-4" /> Penilaian
            </Button>
          </div>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="rounded-none border border-slate-200 bg-white shadow-sm relative overflow-hidden">
        {(loading || isImporting) && (
          <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        )}

        <div className="overflow-x-auto">
          <Table className="min-w-[800px] md:min-w-full">
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead>Tgl Penilaian</TableHead>
                <TableHead>Periode</TableHead>
                <TableHead>Anggota</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Penilai</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead className="text-center">Nilai</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                // 1. TAMPILAN SAAT SEDANG LOADING
                <TableRow>
                  <TableCell colSpan={7} className="h-48 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
                    </div>
                  </TableCell>
                </TableRow>
              ) : evaluations.length > 0 ? (
                // 2. TAMPILAN SAAT DATA ADA
                evaluations.map((item) => {
                  const member = getUser(item.user_id);
                  const evaluator = getUser(item.created_by);

                  return (
                    <TableRow
                      key={item.id}
                      className="hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => {
                        setSelectedItem(item);
                        setIsDetailOpen(true);
                      }}
                    >
                      <TableCell className="text-sm text-slate-600">
                        {formatDate(item.created_at)}
                      </TableCell>
                      <TableCell className="text-xs text-slate-500">
                        {formatDateRange(item.start_date, item.end_date)}
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-sm text-slate-900">
                          {member.name}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="font-normal text-[11px] uppercase bg-slate-50"
                        >
                          {item.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-slate-600">
                        {evaluator.name}
                      </TableCell>
                      <TableCell className="text-sm text-slate-600">
                        {item.description}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="inline-flex flex-col items-center justify-center bg-orange-50 border border-orange-100 rounded px-3 py-1">
                          <span className="text-sm font-bold text-orange-700">
                            {item.value_number}
                          </span>
                          <span className="text-[10px] font-black text-orange-800 uppercase">
                            {item.value_alphabet}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                // 3. TAMPILAN SAAT LOADING SELESAI TAPI DATA KOSONG
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-48 text-center text-slate-500"
                  >
                    Data tidak ditemukan
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      <EvaluationDetailDialog
        isOpen={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        data={selectedItem}
        users={users} // <--- PASTIKAN BARIS INI ADA
        onSave={handleUpdateEvaluation} // Fungsi simpan untuk edit
        getUser={getUser}
      />
      <EvaluationAddDialog
        isOpen={isAddOpen}
        onOpenChange={setIsAddOpen}
        users={users} // Data user yang di-fetch di useEffect
        onSave={handleSaveEvaluation}
      />
    </div>
  );
}
