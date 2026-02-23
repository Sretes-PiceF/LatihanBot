"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
// Tambahkan Download icon di sini
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  CheckCircle2,
  Plus,
  Filter,
  Loader2,
  Building2,
  Download,
} from "lucide-react";
import {
  format,
  startOfDay,
  differenceInDays,
  subDays,
  addDays,
  isAfter,
  isBefore,
} from "date-fns";
import { id as idLocale } from "date-fns/locale";

// Import XLSX untuk fitur export
import * as XLSX from "xlsx";

// Shadcn UI Components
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
import { useLang } from "@/components/LanguageProvider";

// Import Dialogs
import ReportDialog from "@/components/page/logbook/report-dialog";
import EditFormDialog from "@/components/page/logbook/editreports";
import { useDateFormatter } from "@/utils/formatDate";

// Import Pagination
import CustomPagination from "@/components/pagination";

export default function MemberLogbookPage() {
  const { locale } = useLang();
  const today = startOfDay(new Date());
  const hasAutoApplied = useRef(false);
  const { formatDate, formatDateRange } = useDateFormatter();

  // --- STATE UTAMA ---
  const [userId, setUserId] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [initLoading, setInitLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState([]);

  // --- STATE PAGINATION ---
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit] = useState(10); // 1. UBAH LIMIT JADI STATE

  // --- CACHE REF ---
  const dataCache = useRef({});
  const lastFilterKey = useRef("");

  // --- STATE FILTER ---
  const [endDate, setEndDate] = useState(today);
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("all");

  // --- STATE METADATA ---
  const [groups, setGroups] = useState([]);
  const [usersMetadata, setUsersMetadata] = useState([]);
  const [projectsMetadata, setProjectsMetadata] = useState([]);

  // --- STATE DIALOG ---
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [selectedReportForEdit, setSelectedReportForEdit] = useState(null);
  const [isMetadataLoaded, setIsMetadataLoaded] = useState(false);

  // --- LOGIKA VALIDASI TANGGAL ---
  const handleStartDateChange = (newStart) => {
    if (!newStart) return;
    setStartDate(newStart);
    if (isAfter(newStart, endDate)) {
      setEndDate(newStart);
    } else if (differenceInDays(endDate, newStart) > 30) {
      setEndDate(addDays(newStart, 30));
    }
  };

  const handleEndDateChange = (newEnd) => {
    if (!newEnd) return;
    setEndDate(newEnd);
    if (isBefore(newEnd, startDate)) {
      setStartDate(newEnd);
    } else if (differenceInDays(newEnd, startDate) > 30) {
      setStartDate(subDays(newEnd, 30));
    }
  };

  // --- FUNGSI EXPORT EXCEL (FITUR BARU) ---
  const handleExportExcel = () => {
    if (reports.length === 0) {
      alert("Tidak ada data untuk diekspor");
      return;
    }

    const dataToExport = reports.map((item) => {
      // Cari nama verifikator dari metadata jika ada id-nya
      const verifier1 = usersMetadata.find(
        (u) => String(u.id) === String(item.ver1_by),
      );
      const verifier2 = usersMetadata.find(
        (u) => String(u.id) === String(item.ver2_by),
      );

      return {
        "Tanggal Laporan": formatDate(item.created_at),
        Organisasi: item.organization_name,
        Proyek: item.project_name,
        Grup: item.group_name,
        "Periode Mulai": item.startDate,
        "Periode Selesai": item.endDate,
        Tugas: Array.isArray(item.tasks)
          ? item.tasks.join(", ")
          : item.tasks || "-",
        "Uraian / Deskripsi": item.description_display,
        "Lampiran (Files)": Array.isArray(item.files)
          ? item.files.join("\n")
          : item.files || "-",
        "Status Industri (Ver1)": item.ver1
          ? "Terverifikasi"
          : "Belum Verifikasi",
        "Waktu Verif Industri": item.ver1_at ? formatDate(item.ver1_at) : "-",
        "Diverifikasi Industri Oleh": verifier1
          ? verifier1.name || verifier1.username
          : "-",
        "Status Pendidikan (Ver2)": item.ver2
          ? "Terverifikasi"
          : "Belum Verifikasi",
        "Waktu Verif Pendidikan": item.ver2_at ? formatDate(item.ver2_at) : "-",
        "Diverifikasi Pendidikan Oleh": verifier2
          ? verifier2.name || verifier2.username
          : "-",
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);

    // Atur Lebar Kolom agar muat data banyak
    const wscols = [
      { wch: 10 },
      { wch: 20 },
      { wch: 25 },
      { wch: 25 },
      { wch: 20 },
      { wch: 15 },
      { wch: 15 },
      { wch: 40 },
      { wch: 50 },
      { wch: 40 },
      { wch: 20 },
      { wch: 20 },
      { wch: 25 },
      { wch: 20 },
      { wch: 20 },
      { wch: 25 },
    ];
    worksheet["!cols"] = wscols;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Logbook Lengkap");

    const fileName = `Logbook_Full_${format(new Date(), "yyyy-MM-dd_HHmm")}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  // --- FUNGSI UTAMA (CACHE & FETCH) ---
  const handleTerapkan = useCallback(
    async (
      currentOrgId = selectedOrgId,
      currentUserId = userId,
      targetPage = 1,
      isPaginationClick = false,
      forceRefresh = false,
      currentLimit = limit, // 2. TERIMA PARAMETER LIMIT (Default ke state limit)
    ) => {
      if (!currentOrgId || !currentUserId) return;

      const filterKey = JSON.stringify({
        orgId: currentOrgId,
        userId: currentUserId,
        start: startDate.toISOString(),
        end: endDate.toISOString(),
        project: selectedProjectId,
        limit: currentLimit, // Gunakan currentLimit untuk cache key
      });

      if (filterKey !== lastFilterKey.current) {
        if (!isPaginationClick) {
          targetPage = 1;
        }
        dataCache.current = {};
        lastFilterKey.current = filterKey;
      }

      // Cek Cache
      if (dataCache.current[targetPage] && !forceRefresh) {
        const cached = dataCache.current[targetPage];
        setReports(cached.data);
        setTotalPages(cached.totalPages);
        setTotalItems(cached.totalItems || 0);
        setCurrentPage(targetPage);
        return;
      }

      setLoading(true);
      try {
        const startParam = startDate.toISOString();
        const endParam = endDate.toISOString();
        const projectQuery =
          selectedProjectId !== "all" ? `&projectId=${selectedProjectId}` : "";

        // Gunakan currentLimit di URL fetch
        const res = await fetch(
          `/${locale}/api/reports?orgId=${currentOrgId}&userId=${currentUserId}&startDate=${startParam}&endDate=${endParam}${projectQuery}&page=${targetPage}&limit=${currentLimit}`,
        );
        const rawResponse = await res.json();

        let reportsData = [];
        let totalPagesData = 1;
        let totalItemsData = 0;

        if (Array.isArray(rawResponse)) {
          reportsData = rawResponse;
          totalPagesData = 1;
          totalItemsData = rawResponse.length;
        } else {
          reportsData = rawResponse.data || [];
          const meta = rawResponse.meta || {};
          totalPagesData = meta.totalPage || meta.totalPages || 1;
          totalItemsData = meta.totalItems || reportsData.length || 0;
        }

        const normalized = reportsData.map((item, index) => {
          const user =
            usersMetadata.find(
              (u) => String(u.id) === String(item.created_by),
            ) || {};

          const group = groups.find(
            (g) => String(g.id) === String(item.groupId),
          );

          const project = projectsMetadata.find(
            (p) => String(p.id) === String(item.projectId),
          );
          const organization = organizations.find(
            (o) => String(o.id) === String(item.orgId),
          );

          return {
            ...item,
            id: item.id || `temp-${index}`,
            user_name: user.name || user.username || `User #${item.created_by}`,
            user_avatar: user.avatar || user.image || "",
            group_name: group ? group.title : `Group #${item.groupId}`,
            project_name: project
              ? project.nama_project || project.name || project.title
              : "N/A",
            organization_name: organization?.name || "N/A",
            description_display:
              item.description || item.uraian || item.content || "-",
          };
        });

        // Simpan ke Cache
        dataCache.current[targetPage] = {
          data: normalized,
          totalPages: totalPagesData,
          totalItems: totalItemsData,
        };

        setReports(normalized);
        setTotalPages(totalPagesData);
        setTotalItems(totalItemsData);
        setCurrentPage(targetPage);
      } catch (err) {
        console.error("Fetch reports error:", err);
      } finally {
        setLoading(false);
      }
    },
    [
      selectedOrgId,
      userId,
      startDate,
      endDate,
      selectedProjectId,
      locale,
      groups,
      projectsMetadata,
      usersMetadata,
      limit, // Limit masuk dependency
    ],
  );

  // Wrapper ganti halaman
  const handlePageChange = (page) => {
    handleTerapkan(selectedOrgId, userId, page, true, false, limit);
  };

  // 3. FUNGSI BARU: Wrapper ganti limit
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    // Panggil fetch langsung dengan newLimit agar tidak menunggu state update
    handleTerapkan(selectedOrgId, userId, 1, false, false, newLimit);
  };

  // 1. Ambil User & Daftar Organisasi (Awal)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const sessionData = localStorage.getItem("session_user");
        if (!sessionData) return;
        const session = JSON.parse(sessionData);
        setUserId(session.id);

        const res = await fetch(
          `/${locale}/api/organization?userId=${session.id}`,
        );
        const result = await res.json();
        const rawList = Array.isArray(result) ? result : result.data || [];

        const industryList = rawList.filter((org) => {
          const status = String(org.status || "")
            .toLowerCase()
            .trim();
          const validStatuses = ["industry", "industri", "indsutri"];

          return validStatuses.includes(status);
        });

        setOrganizations(industryList);

        if (industryList.length > 0) {
          setSelectedOrgId(String(industryList[0].id));
        }
      } catch (err) {
        console.error("Init Error:", err);
      } finally {
        setInitLoading(false);
      }
    };
    fetchInitialData();
  }, [locale]);

  // 2. FETCH METADATA
  useEffect(() => {
    const fetchMetadata = async () => {
      // Reset dulu biar loading ulang kalau org ganti
      setIsMetadataLoaded(false);

      if (!selectedOrgId || !userId) return;
      try {
        const [resGroups, resUsers, resProjects] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/project?orgId=${selectedOrgId}`),
        ]);

        const groupsJson = await resGroups.json();
        const groupsData = Array.isArray(groupsJson)
          ? groupsJson
          : groupsJson.data || [];
        setGroups(
          groupsData.filter(
            (g) => String(g.organizationId) === String(selectedOrgId),
          ),
        );

        const usersJson = await resUsers.json();
        setUsersMetadata(usersJson.data || []);

        const projectsJson = await resProjects.json();
        setProjectsMetadata(projectsJson.data || []);
      } catch (err) {
        console.error("Metadata fetch error:", err);
      } finally {
        setIsMetadataLoaded(true); // TANDAI SELESAI
      }
    };
    fetchMetadata();
  }, [locale, selectedOrgId, userId]);

  // 3. AUTO-APPLY
  // 3. AUTO-APPLY
  useEffect(() => {
    if (
      selectedOrgId &&
      userId &&
      !hasAutoApplied.current &&
      isMetadataLoaded // Cukup cek apakah sudah selesai loading metadata
    ) {
      handleTerapkan(selectedOrgId, userId, 1, false, false, limit);
      hasAutoApplied.current = true;
    }
  }, [
    selectedOrgId,
    userId,
    isMetadataLoaded, // Dependensi ke flag ini
    handleTerapkan,
    limit,
  ]);

  const calculateDuration = (start, end) => {
    if (!start || !end) return "1 Hari";
    const diff = differenceInDays(new Date(end), new Date(start)) + 1;
    return `${diff} Hari`;
  };

  if (initLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Loader2 className="animate-spin text-orange-500 h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="w-full mx-auto py-4 md:py-8 px-4 space-y-6">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            LogBook
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* PILIH ORGANISASI */}
          <Select
            value={selectedOrgId}
            onValueChange={(val) => {
              setSelectedOrgId(val);
              setSelectedProjectId("all");
              hasAutoApplied.current = false;
            }}
          >
            <SelectTrigger className="w-[180px] h-9 text-sm bg-white shrink-0">
              <Building2 className="mr-2 h-4 w-4 text-slate-500 shrink-0" />
              <SelectValue placeholder="Pilih Industri" />
            </SelectTrigger>
            <SelectContent>
              {organizations.map((org) => (
                <SelectItem key={org.id} value={String(org.id)}>
                  {org.name || org.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* PILIH PROJECT */}
          <Select
            value={selectedProjectId}
            onValueChange={setSelectedProjectId}
          >
            <SelectTrigger className="w-[180px] h-9 text-sm bg-white shrink-0">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500 shrink-0" />
              <SelectValue placeholder="Semua Project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Proyek</SelectItem>
              {projectsMetadata
                .filter(
                  (p) => String(p.idorganization) === String(selectedOrgId),
                )
                .map((p) => (
                  <SelectItem key={p.id} value={String(p.id)}>
                    {p.nama_project || p.name || p.title}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>

          {/* DATE RANGE */}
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

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              onClick={() =>
                handleTerapkan(selectedOrgId, userId, 1, false, true, limit)
              }
              size="sm"
              disabled={loading}
              className="h-9 bg-orange-600 hover:bg-orange-700 text-white px-4"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Tampilkan"
              )}
            </Button>

            <Button
              onClick={handleExportExcel}
              variant="outline"
              disabled={loading || reports.length === 0}
              className="h-9 border-orange-600 text-orange-600 hover:bg-orange-50 px-3"
            >
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>

            <Button
              onClick={() => {
                setSelectedReportForEdit(null);
                setIsEditFormOpen(true);
              }}
              className="bg-orange-600 hover:bg-orange-700 text-white h-9 px-3 shadow-sm"
            >
              <Plus className="mr-2 h-4 w-4" /> Laporan
            </Button>
          </div>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="rounded-none border border-slate-200 bg-white shadow-sm relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        )}

        <div className="overflow-x-auto">
          <Table className="min-w-[800px] md:min-w-full rounded-none">
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="w-[120px]">Tgl Laporan</TableHead>
                <TableHead className="w-[100px]">Periode</TableHead>
                <TableHead className="w-[180px]">Proyek</TableHead>
                <TableHead>Uraian</TableHead>
                <TableHead className="w-[100px] text-center">
                  Industri
                </TableHead>
                <TableHead className="w-[100px] text-center">
                  Pendidikan
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.length > 0 ? (
                reports.map((item) => {
                  // Fungsi pembantu untuk mengambil info verifikator
                  const getVerifierInfo = (verifierId, verifiedAt) => {
                    if (!verifiedAt) return null;
                    const user = usersMetadata.find(
                      (u) => String(u.id) === String(verifierId),
                    );
                    return {
                      name: user
                        ? user.name || user.username
                        : `User #${verifierId}`,
                      date: formatDate(verifiedAt),
                    };
                  };

                  const infoIndustri = getVerifierInfo(
                    item.ver1_by,
                    item.ver1_at,
                  );
                  const infoPendidikan = getVerifierInfo(
                    item.ver2_by,
                    item.ver2_at,
                  );

                  return (
                    <TableRow
                      key={item.id}
                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      {/* Kolom-kolom sebelumnya tetap sama */}
                      <TableCell
                        className="text-sm text-slate-600 whitespace-nowrap"
                        onClick={() => {
                          setSelectedReport(item);
                          setIsDialogOpen(true);
                        }}
                      >
                        {formatDate(item.created_at)}
                      </TableCell>
                      <TableCell
                        className="text-sm text-slate-600 font-medium whitespace-nowrap"
                        onClick={() => {
                          setSelectedReport(item);
                          setIsDialogOpen(true);
                        }}
                      >
                        {typeof formatDateRange === "function"
                          ? formatDateRange(item.startDate, item.endDate)
                          : calculateDuration(item.startDate, item.endDate)}
                      </TableCell>
                      <TableCell
                        className="text-sm font-semibold text-slate-900"
                        onClick={() => {
                          setSelectedReport(item);
                          setIsDialogOpen(true);
                        }}
                      >
                        {item.project_name}
                      </TableCell>
                      <TableCell
                        className="text-sm text-slate-600 max-w-xs md:max-w-none truncate md:whitespace-normal"
                        onClick={() => {
                          setSelectedReport(item);
                          setIsDialogOpen(true);
                        }}
                      >
                        {item.description_display}
                      </TableCell>

                      {/* KOLOM VERIFIKASI INDUSTRI DENGAN HOVER */}
                      <TableCell className="text-center">
                        <TooltipProvider>
                          <Tooltip delayDuration={200}>
                            <TooltipTrigger asChild>
                              <div className="flex justify-center cursor-help">
                                <CheckCircle2
                                  className={`h-5 w-5 ${item.ver1 ? "text-emerald-500" : "text-slate-200"}`}
                                />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="bg-white p-3 shadow-lg border border-slate-200"
                            >
                              {item.ver1 ? (
                                <div className="space-y-1">
                                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                    Verifikasi Industri
                                  </p>
                                  <p className="text-sm font-semibold text-slate-900">
                                    {infoIndustri?.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">
                                    {infoIndustri?.date}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-sm text-slate-500">
                                  Belum diverifikasi Industri
                                </p>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>

                      {/* KOLOM VERIFIKASI PENDIDIKAN DENGAN HOVER */}
                      <TableCell className="text-center">
                        <TooltipProvider>
                          <Tooltip delayDuration={200}>
                            <TooltipTrigger asChild>
                              <div className="flex justify-center cursor-help">
                                <CheckCircle2
                                  className={`h-5 w-5 ${item.ver2 ? "text-emerald-500" : "text-slate-200"}`}
                                />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="bg-white p-3 shadow-lg border border-slate-200"
                            >
                              {item.ver2 ? (
                                <div className="space-y-1">
                                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                    Verifikasi Pendidikan
                                  </p>
                                  <p className="text-sm font-semibold text-slate-900">
                                    {infoPendidikan?.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">
                                    {infoPendidikan?.date}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-sm text-slate-500">
                                  Belum diverifikasi Pendidikan
                                </p>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-48 text-center text-slate-500"
                  >
                    {loading
                      ? "Memuat data..."
                      : "Tidak ada laporan ditemukan dalam rentang ini."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* 4. PASSING PROPS totalItems & limit & onLimitChange KE PAGINATION */}
      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        limit={limit}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange} // INI YANG SEBELUMNYA KURANG
        loading={loading}
      />

      <ReportDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editData={selectedReport}
        onDelete={() => {
          dataCache.current = {};
          handleTerapkan(
            selectedOrgId,
            userId,
            currentPage,
            true,
            false,
            limit,
          );
          setIsDialogOpen(false);
        }}
        onEdit={(data) => {
          setIsDialogOpen(false);
          setSelectedReportForEdit(data);
          setIsEditFormOpen(true);
        }}
        userRole="member"
        userOrganizations={organizations}
        orgStatus="industry"
        canDelete={true}
        locale={locale}
        orgGroups={groups}
      />
      <EditFormDialog
        isOpen={isEditFormOpen}
        onOpenChange={setIsEditFormOpen}
        editData={selectedReportForEdit}
        onSave={() => {
          dataCache.current = {};
          handleTerapkan(
            selectedOrgId,
            userId,
            currentPage,
            true,
            false,
            limit,
          );
          setIsEditFormOpen(false);
        }}
        userOrganizations={organizations}
        locale={locale}
        orgGroups={groups}
      />
    </div>
  );
}
