"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Search, Filter, Loader2, Download, FileText } from "lucide-react";
import { format, startOfDay, subDays } from "date-fns";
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
import CustomPagination from "@/components/pagination"; // Sesuaikan path-nya

export default function EvaluationView() {
  const { locale } = useLang();
  const today = startOfDay(new Date());
  const { formatDate, formatDateRange } = useDateFormatter();

  // --- STATE DATA ---
  const [evaluations, setEvaluations] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);

  // --- STATE PAGINATION ---
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // --- STATE FILTER (Input) ---
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);

  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // --- 1. AMBIL SESSION USER ---
  useEffect(() => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("session_user");
      if (session) {
        const user = JSON.parse(session);
        setCurrentUserId(user.id);
      }
    }
  }, []);

  // --- 2. FUNGSI FETCH DATA ---
  // Ditambahkan parameter p (page) untuk membedakan antara klik tombol "Filter" dan klik "Pagination"
  const handleFetchData = useCallback(
    async (targetPage = 1, targetLimit = limit) => {
      if (!currentUserId) return;

      setLoading(true);
      try {
        const query = new URLSearchParams({
          userId: currentUserId.toString(),
          search: searchQuery,
          category: categoryFilter === "all" ? "" : categoryFilter,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          page: targetPage.toString(),
          limit: targetLimit.toString(),
        }).toString();

        const [userRes, evalRes] = await Promise.all([
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/evaluations?${query}`),
        ]);

        const userData = await userRes.json();
        const evalData = await evalRes.json();

        // Pastikan backend mengembalikan struktur { data, total, totalPages }
        setUsers(Array.isArray(userData) ? userData : userData.data || []);
        setEvaluations(evalData.data || []);
        setTotalItems(evalData.total || 0);
        setTotalPages(evalData.totalPages || 1);

        // Update state page dan limit saat ini
        setPage(targetPage);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    },
    [
      currentUserId,
      locale,
      searchQuery,
      categoryFilter,
      startDate,
      endDate,
      limit,
    ],
  );

  // --- 3. INITIAL LOAD ---
  useEffect(() => {
    if (currentUserId) {
      handleFetchData(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUserId]);

  const getUser = (userId) => {
    return (
      users.find((u) => String(u.id) === String(userId)) || {
        name: `User #${userId}`,
      }
    );
  };

  // --- HANDLER PAGINATION ---
  const onPageChange = (newPage) => {
    handleFetchData(newPage, limit);
  };

  const onLimitChange = (newLimit) => {
    setLimit(newLimit);
    handleFetchData(1, newLimit); // Balik ke halaman 1 jika limit berubah
  };

  const handleExportExcel = () => {
    if (evaluations.length === 0) return alert("Tidak ada data");
    const dataToExport = evaluations.map((item) => ({
      Tanggal: format(new Date(item.created_at), "yyyy-MM-dd"),
      Kategori: item.category,
      Penilai: getUser(item.created_by).name,
      Deskripsi: item.description,
      Nilai: item.value_number,
      Grade: item.value_alphabet,
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Nilai_Saya");
    XLSX.writeFile(workbook, `Riwayat_Penilaian_${currentUserId}.xlsx`);
  };

  return (
    <div className="w-full space-y-6">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-slate-400" />
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Penilaian Saya
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative w-full md:w-48">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari deskripsi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFetchData(1)}
              className="pl-9 h-9 text-sm bg-white"
            />
          </div>

          {/* Category Filter */}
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

          {/* Date Pickers */}
          <div className="flex items-center rounded-md border border-slate-200 bg-white h-9 overflow-hidden shrink-0">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-xs font-normal"
                >
                  {format(startDate, "dd MMM yyyy", { locale: idLocale })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                />
              </PopoverContent>
            </Popover>
            <div className="h-4 w-[1px] bg-slate-200" />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-xs font-normal"
                >
                  {format(endDate, "dd MMM yyyy", { locale: idLocale })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button
            onClick={() => handleFetchData(1)}
            disabled={loading}
            className="h-9 bg-orange-500 hover:bg-orange-600 text-white px-4"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Filter"}
          </Button>

          <Button
            variant="outline"
            onClick={handleExportExcel}
            className="h-9 border-slate-200 px-3 text-slate-600 hover:bg-slate-50"
          >
            <Download className="h-4 w-4 md:mr-2" />
            <span className="hidden md:inline text-xs">Export</span>
          </Button>
        </div>
      </div>

      {/* TABLE */}
      <div className="rounded-none border border-slate-200 bg-white overflow-hidden relative">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead>Tgl Penilaian</TableHead>
                <TableHead>Periode</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Penilai</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead className="text-center">Hasil</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-48 text-center">
                    <Loader2 className="animate-spin inline-block text-orange-500" />
                  </TableCell>
                </TableRow>
              ) : evaluations.length > 0 ? (
                evaluations.map((item) => (
                  <TableRow
                    key={item.id}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                    onClick={() => {
                      setSelectedItem(item);
                      setIsDetailOpen(true);
                    }}
                  >
                    <TableCell className="text-sm text-slate-600 font-medium">
                      {formatDate(item.created_at)}
                    </TableCell>
                    <TableCell>
                      {formatDateRange(item.start_date, item.end_date)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="font-normal text-[11px] bg-slate-50"
                      >
                        {item.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {getUser(item.created_by).name}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600 max-w-[300px] truncate">
                      {item.description || "-"}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="inline-flex flex-col items-center justify-center bg-orange-50 border border-orange-100 rounded-lg px-4 py-1">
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
                    colSpan={5}
                    className="h-48 text-center text-slate-500 italic"
                  >
                    Data tidak ditemukan. Silakan sesuaikan filter.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* COMPONENT PAGINATION */}
      <CustomPagination
        currentPage={page}
        totalPages={totalPages}
        totalItems={totalItems}
        limit={limit}
        onPageChange={onPageChange}
        onLimitChange={onLimitChange}
        loading={loading}
      />

      <EvaluationDetailDialog
        isOpen={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        data={selectedItem}
        users={users}
        getUser={getUser}
        readOnly={true}
      />
    </div>
  );
}
