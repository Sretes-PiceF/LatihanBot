"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  CheckCircle2,
  Filter,
  Loader2,
  Download,
  BookOpen,
  Calendar as CalendarIcon,
} from "lucide-react";
import { format, startOfDay, subDays, isAfter, isBefore } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import * as XLSX from "xlsx";

// Shadcn UI
import { Button } from "@/components/ui/button";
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card } from "@/components/ui/card";

// Utilities & Dialog
import ReportDialog from "@/components/page/logbook/report-dialog";
import { useDateFormatter } from "@/utils/formatDate";
import CustomPagination from "@/components/pagination";

export default function LogbookListView({ userId, orgId, locale }) {
  const today = startOfDay(new Date());
  const { formatDate, formatDateRange } = useDateFormatter();

  // --- STATE DATA ---
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMetadataLoaded, setIsMetadataLoaded] = useState(false);

  // --- STATE METADATA ---
  const [usersMetadata, setUsersMetadata] = useState([]);
  const [projectsMetadata, setProjectsMetadata] = useState([]);

  // --- STATE FILTER ---
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);
  const [selectedProjectId, setSelectedProjectId] = useState("all");

  // --- STATE PAGINATION ---
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit] = useState(10);

  // --- STATE DIALOG ---
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  // --- FETCH METADATA ---
  const fetchMetadata = useCallback(async () => {
    if (!orgId) return;
    try {
      const [resUsers, resProjects] = await Promise.all([
        fetch(`/${locale}/api/users`),
        fetch(`/${locale}/api/project?orgId=${orgId}`),
      ]);
      const usersJson = await resUsers.json();
      const projectsJson = await resProjects.json();

      setUsersMetadata(usersJson.data || []);
      setProjectsMetadata(projectsJson.data || []);
      setIsMetadataLoaded(true);
    } catch (err) {
      console.error("Metadata fetch error:", err);
    }
  }, [locale, orgId]);

  // --- FETCH REPORTS ---
  const fetchReports = useCallback(
    async (page = 1, currentLimit = limit) => {
      if (!userId || !orgId) return;
      setLoading(true);
      try {
        const projectQuery =
          selectedProjectId !== "all" ? `&projectId=${selectedProjectId}` : "";
        const url = `/${locale}/api/reports?orgId=${orgId}&userId=${userId}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}${projectQuery}&page=${page}&limit=${currentLimit}`;

        const res = await fetch(url);
        const response = await res.json();

        const reportsData = response.data || [];
        const meta = response.meta || {};

        // Mapping Metadata ke Report
        const normalized = reportsData.map((item) => {
          const project = projectsMetadata.find(
            (p) => String(p.id) === String(item.projectId),
          );
          return {
            ...item,
            project_name: project
              ? project.nama_project || project.title
              : "N/A",
            description_display: item.description || item.uraian || "-",
          };
        });

        setReports(normalized);
        setTotalPages(meta.totalPages || 1);
        setTotalItems(meta.totalItems || normalized.length);
        setCurrentPage(page);
      } catch (err) {
        console.error("Fetch reports error:", err);
      } finally {
        setLoading(false);
      }
    },
    [
      userId,
      orgId,
      locale,
      startDate,
      endDate,
      selectedProjectId,
      limit,
      projectsMetadata,
    ],
  );

  useEffect(() => {
    fetchMetadata();
  }, [fetchMetadata]);

  useEffect(() => {
    if (isMetadataLoaded) {
      fetchReports(1);
    }
  }, [isMetadataLoaded, fetchReports]);

  // --- HANDLERS ---
  const handleExportExcel = () => {
    if (reports.length === 0) return alert("Tidak ada data");
    const dataToExport = reports.map((item) => ({
      Tanggal: formatDate(item.created_at),
      Proyek: item.project_name,
      Periode: `${item.startDate} - ${item.endDate}`,
      Deskripsi: item.description_display,
      Status_Industri: item.ver1 ? "Terverifikasi" : "Pending",
      Status_Sekolah: item.ver2 ? "Terverifikasi" : "Pending",
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Logbook");
    XLSX.writeFile(
      workbook,
      `Logbook_Export_${format(new Date(), "yyyyMMdd")}.xlsx`,
    );
  };

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-500">
      {/* FILTER HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-bold text-slate-800">Riwayat LogBook</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Project Select */}
          <Select
            value={selectedProjectId}
            onValueChange={setSelectedProjectId}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm bg-white border-slate-200">
              <SelectValue placeholder="Proyek" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Proyek</SelectItem>
              {projectsMetadata.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>
                  {p.nama_project || p.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Date Range */}
          <div className="flex items-center rounded-md border border-slate-200 bg-white h-9 overflow-hidden">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-xs font-normal"
                >
                  {format(startDate, "dd MMM yy")}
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
            <div className="h-4 w-[1px] bg-slate-200" />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-xs font-normal"
                >
                  {format(endDate, "dd MMM yy")}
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

          <Button
            onClick={() => fetchReports(1)}
            disabled={loading}
            size="sm"
            className="h-9 bg-orange-600 hover:bg-orange-700 text-white"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Filter"}
          </Button>

          <Button
            variant="outline"
            onClick={handleExportExcel}
            size="sm"
            className="h-9 border-slate-200 text-slate-600"
          >
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
        </div>
      </div>

      {/* TABLE */}
      <Card className="border-slate-200 shadow-sm overflow-hidden rounded-none py-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="w-[150px]">Tgl Laporan</TableHead>
                <TableHead className="w-[150px]">Periode</TableHead>
                <TableHead className="w-[200px]">Proyek</TableHead>
                <TableHead>Uraian Aktivitas</TableHead>
                <TableHead className="w-[100px] text-center">
                  Industri
                </TableHead>
                <TableHead className="w-[100px] text-center">Sekolah</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-48 text-center">
                    <Loader2 className="animate-spin inline-block text-orange-500" />
                  </TableCell>
                </TableRow>
              ) : reports.length > 0 ? (
                reports.map((item) => (
                  <TableRow
                    key={item.id}
                    className="hover:bg-slate-50/50 cursor-pointer"
                    onClick={() => {
                      setSelectedReport(item);
                      setIsDialogOpen(true);
                    }}
                  >
                    <TableCell className="text-sm font-medium">
                      {formatDate(item.created_at)}
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {formatDateRange(item.startDate, item.endDate)}
                    </TableCell>
                    <TableCell className="text-sm font-semibold text-slate-700">
                      {item.project_name}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600 max-w-xs truncate">
                      {item.description_display}
                    </TableCell>

                    {/* Verifikasi Industri */}
                    <TableCell className="text-center">
                      <CheckCircle2
                        className={`h-5 w-5 mx-auto ${item.ver1 ? "text-emerald-500" : "text-slate-200"}`}
                      />
                    </TableCell>

                    {/* Verifikasi Sekolah */}
                    <TableCell className="text-center">
                      <CheckCircle2
                        className={`h-5 w-5 mx-auto ${item.ver2 ? "text-emerald-500" : "text-slate-200"}`}
                      />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-48 text-center text-slate-400"
                  >
                    Belum ada logbook ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        limit={limit}
        onPageChange={(p) => fetchReports(p)}
        onLimitChange={(l) => {
          setLimit(l);
          fetchReports(1, l);
        }}
        loading={loading}
      />

      {/* DETAIL DIALOG - Dipaksa Read Only */}
      <ReportDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editData={selectedReport}
        userRole="viewer" // Flag agar dialog tidak menampilkan tombol aksi
        canDelete={false}
        locale={locale}
        readOnly={true}
      />
    </div>
  );
}
