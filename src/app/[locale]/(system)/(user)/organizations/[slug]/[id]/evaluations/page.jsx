"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import {
  Plus,
  Search,
  Filter,
  Loader2,
  Users,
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

// Components
import EvaluationDetailDialog from "@/components/Dialog/detail-penilaian";
import EvaluationAddDialog from "@/components/Dialog/tambah-penilaian";
import ImportEvaluationDialog from "@/components/Dialog/ImportEvaluationDialog";

export default function EvaluationPage() {
  const params = useParams();
  const orgId = params.id;
  const { locale } = useLang();
  const today = startOfDay(new Date());

  // --- REFS ---
  const hasAutoApplied = useRef(false);
  const fileInputRef = useRef(null);

  // --- STATE DATA ---
  const [evaluations, setEvaluations] = useState([]);
  const [users, setUsers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [joinedGroups, setJoinedGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMetadataLoaded, setIsMetadataLoaded] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  // --- STATE FILTER ---
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);

  const { formatDate, formatDateRange } = useDateFormatter();

  // --- STATE DIALOG ---
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // --- FETCH METADATA ---
  const fetchMetadata = useCallback(async () => {
    if (!orgId) return;
    try {
      const [userRes, groupRes, joinedRes] = await Promise.all([
        fetch(`/${locale}/api/users`),
        fetch(`/${locale}/api/groups?orgId=${orgId}`),
        fetch(`/${locale}/api/groups/joined`),
      ]);

      const userData = await userRes.json();
      const groupData = await groupRes.json();
      const joinedData = await joinedRes.json();

      setUsers(Array.isArray(userData) ? userData : userData.data || []);
      setGroups(Array.isArray(groupData) ? groupData : groupData.data || []);
      setJoinedGroups(
        Array.isArray(joinedData) ? joinedData : joinedData.data || [],
      );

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
          groupId: groupFilter === "all" ? "" : groupFilter,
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

  // --- HELPERS ---
  const getUser = (userId) => {
    return (
      users.find((u) => String(u.id) === String(userId)) || {
        name: `User #${userId}`,
      }
    );
  };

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

  // --- LOGIKA IMPORT EXCEL ---
  const handleImportExcel = async (e) => {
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

        if (fileData.length === 0) {
          alert("File Excel kosong.");
          setIsImporting(false);
          return;
        }

        // Kirim data satu per satu ke API
        let successCount = 0;
        for (const row of fileData) {
          try {
            const res = await fetch(`/${locale}/api/evaluations`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orgId: orgId,
                user_id: row["User ID"] || row["user_id"],
                category: row["Kategori"] || row["category"] || "Kinerja",
                value_number: row["Nilai"] || row["value_number"],
                description: row["Deskripsi"] || row["description"] || "",
                note: row["Catatan"] || row["note"] || "",
                start_date:
                  row["Tgl Mulai"] ||
                  row["start_date"] ||
                  new Date().toISOString(),
                end_date:
                  row["Tgl Selesai"] ||
                  row["end_date"] ||
                  new Date().toISOString(),
                created_by: 1, // Penilai default
              }),
            });
            if (res.ok) successCount++;
          } catch (err) {
            console.error("Gagal import baris:", row, err);
          }
        }

        alert(`Berhasil mengimpor ${successCount} data.`);
        handleTerapkan(true); // Refresh tabel
      } catch (error) {
        console.error("Import Error:", error);
        alert("Gagal membaca file Excel. Pastikan format benar.");
      } finally {
        setIsImporting(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };

    reader.readAsBinaryString(file);
  };

  const handleSaveEvaluation = async (newRating) => {
    try {
      const response = await fetch(`/${locale}/api/evaluations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newRating, orgId: orgId, created_by: 1 }),
      });
      if (response.ok) {
        handleTerapkan(true);
        alert("Penilaian berhasil disimpan!");
      }
    } catch (error) {
      alert("Terjadi kesalahan saat menyimpan.");
    }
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
        handleTerapkan(true);
      }
    } catch (error) {
      alert("Gagal memperbarui.");
    }
  };

  const handleExportExcel = () => {
    if (evaluations.length === 0) return alert("Tidak ada data");
    const dataToExport = evaluations.map((item) => ({
      ID: item.id,
      Tanggal: format(new Date(item.created_at), "yyyy-MM-dd"),
      "Nama Anggota": getUser(item.user_id).name,
      Kategori: item.category,
      Penilai: getUser(item.created_by).name,
      Deskripsi: item.description || "-",
      Nilai: item.value_number,
      Grade: item.value_alphabet,
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Penilaian");
    XLSX.writeFile(
      workbook,
      `Export_Penilaian_${format(new Date(), "yyyyMMdd")}.xlsx`,
    );
  };

  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);

  // Fungsi untuk menangani data yang dikirim dari Dialog Import
  const handleBulkImport = async (fileData) => {
    setIsImporting(true);
    let successCount = 0;

    for (const row of fileData) {
      try {
        const res = await fetch(`/${locale}/api/evaluations`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orgId: orgId,
            user_id: row["User ID"] || row["user_id"],
            category: row["Kategori"] || row["category"] || "Kinerja",
            value_number: row["Nilai"] || row["value_number"],
            description: row["Deskripsi"] || row["description"] || "",
            note: row["Catatan"] || row["note"] || "",
            start_date:
              row["Tgl Mulai"] || row["start_date"] || new Date().toISOString(),
            end_date:
              row["Tgl Selesai"] || row["end_date"] || new Date().toISOString(),
            created_by: 1, // Sesuaikan dengan session
          }),
        });
        if (res.ok) successCount++;
      } catch (err) {
        console.error("Gagal simpan baris:", err);
      }
    }

    alert(`Berhasil mengimpor ${successCount} dari ${fileData.length} data.`);
    setIsImporting(false);
    handleTerapkan(true); // Refresh data tabel
  };

  return (
    <div className="w-full mx-auto py-4 md:py-8 px-4 space-y-6 text-left">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-900">Penilaian</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Filter Search, Group, Category, Date (Tetap sama) */}
          <div className="relative w-full md:w-48">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTerapkan(true)}
              className="pl-9 h-9 text-sm"
            />
          </div>

          <Select value={groupFilter} onValueChange={setGroupFilter}>
            <SelectTrigger className="w-[150px] h-9 text-sm bg-white shrink-0">
              <Users className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Grup" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Grup</SelectItem>
              {groups.map((g) => (
                <SelectItem key={g.id} value={String(g.id)}>
                  {g.name || g.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px] h-9 text-sm">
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

          {/* Date Picker Range */}
          <div className="flex items-center rounded-md border border-slate-200 bg-white h-9 overflow-hidden shadow-sm shrink-0">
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

          <div className="flex items-center gap-2">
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

            {/* TOMBOL IMPORT (BARU) */}
            <Button
              variant="outline"
              onClick={() => setIsImportDialogOpen(true)}
              disabled={isImporting || loading}
              className="h-9 border-slate-200 px-3 hover:bg-slate-50 text-slate-600"
            >
              {isImporting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4 md:mr-2" />
              )}
              <span className="hidden md:inline text-xs font-bold uppercase">
                Import
              </span>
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
              className="bg-orange-500 hover:bg-orange-600 h-9"
            >
              <Plus className="mr-2 h-4 w-4" /> Penilaian
            </Button>
          </div>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="rounded-none border border-slate-200 bg-white shadow-sm relative overflow-hidden">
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
                <TableRow>
                  <TableCell colSpan={7} className="h-48 text-center">
                    <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto" />
                  </TableCell>
                </TableRow>
              ) : evaluations.length > 0 ? (
                evaluations.map((item) => (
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
                        {getUser(item.user_id).name}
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
                      {getUser(item.created_by).name}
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
                ))
              ) : (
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
        users={users}
        onSave={handleUpdateEvaluation}
        getUser={getUser}
      />

      <EvaluationAddDialog
        isOpen={isAddOpen}
        onOpenChange={setIsAddOpen}
        users={users}
        groups={groups}
        joinedGroups={joinedGroups}
        onSave={handleSaveEvaluation}
      />

      <ImportEvaluationDialog
        isOpen={isImportDialogOpen}
        onOpenChange={setIsImportDialogOpen}
        onImport={handleBulkImport}
      />
    </div>
  );
}
