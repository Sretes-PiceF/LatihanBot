"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { CheckCircle2, Plus, Filter, Loader2, Building2 } from "lucide-react";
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

export default function MemberLogbookPage() {
  const { locale } = useLang();
  const today = startOfDay(new Date());
  const hasAutoApplied = useRef(false);

  // --- STATE UTAMA ---
  const [userId, setUserId] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [initLoading, setInitLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState([]);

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

  // --- FUNGSI UTAMA (DIOPTIMALKAN) ---
  const handleTerapkan = useCallback(
    async (currentOrgId = selectedOrgId, currentUserId = userId) => {
      if (!currentOrgId || !currentUserId) return;

      setLoading(true);
      try {
        const startParam = startDate.toISOString();
        const endParam = endDate.toISOString();
        const projectQuery =
          selectedProjectId !== "all" ? `&projectId=${selectedProjectId}` : "";

        const res = await fetch(
          `/${locale}/api/reports?orgId=${currentOrgId}&userId=${currentUserId}&startDate=${startParam}&endDate=${endParam}${projectQuery}`,
        );
        const rawReports = await res.json();

        const reportsData = Array.isArray(rawReports)
          ? rawReports
          : rawReports.data || [];

        // MAPPING DATA: Menggunakan projectsMetadata yang sudah di-fetch sekali di useEffect
        const normalized = reportsData.map((item, index) => {
          const user =
            usersMetadata.find(
              (u) => String(u.id) === String(item.created_by),
            ) || {};

          const group = groups.find(
            (g) => String(g.id) === String(item.groupId),
          );

          // Cari project dari state projectsMetadata
          const project = projectsMetadata.find(
            (p) => String(p.id) === String(item.projectId),
          );

          return {
            ...item,
            id: item.id || `temp-${index}`,
            user_name: user.name || user.username || `User #${item.created_by}`,
            user_avatar: user.avatar || user.image || "",
            group_name: group ? group.title : `Group #${item.groupId}`,
            // Perbaikan mapping nama project: cek field nama_project, name, atau title
            project_name: project
              ? project.nama_project || project.name || project.title
              : "N/A",
            description_display:
              item.description || item.uraian || item.content || "-",
          };
        });

        setReports(normalized);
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
      projectsMetadata, // Dependence pada metadata project
      usersMetadata,
    ],
  );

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
        const orgList = Array.isArray(result) ? result : result.data || [];
        setOrganizations(orgList);

        if (orgList.length > 0) {
          setSelectedOrgId(String(orgList[0].id));
        }
      } catch (err) {
        console.error("Init Error:", err);
      } finally {
        setInitLoading(false);
      }
    };
    fetchInitialData();
  }, [locale]);

  // 2. FETCH METADATA (Hanya Sekali per perubahan Org)
  useEffect(() => {
    const fetchMetadata = async () => {
      if (!selectedOrgId || !userId) return;
      try {
        const [resGroups, resUsers, resProjects] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/project?orgId=${selectedOrgId}`), // Fetch semua project dalam org ini sekaligus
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
        setProjectsMetadata(projectsJson.data || []); // Simpan data project untuk dropdown & tabel
      } catch (err) {
        console.error("Metadata fetch error:", err);
      }
    };
    fetchMetadata();
  }, [locale, selectedOrgId, userId]);

  // 3. AUTO-APPLY (Setelah Org dan Metadata Project siap)
  useEffect(() => {
    if (
      selectedOrgId &&
      userId &&
      !hasAutoApplied.current &&
      usersMetadata.length > 0 &&
      projectsMetadata.length > 0 // Pastikan data project sudah ada agar tidak N/A
    ) {
      handleTerapkan(selectedOrgId, userId);
      hasAutoApplied.current = true;
    }
  }, [selectedOrgId, userId, usersMetadata, projectsMetadata, handleTerapkan]);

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
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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
            <SelectTrigger className="w-[150px] h-9 text-sm bg-white">
              <Building2 className="mr-2 h-4 w-4 text-slate-500" />
              <SelectValue placeholder="Pilih Organisasi" />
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
            <SelectTrigger className="w-[180px] h-9 text-sm bg-white">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Project</SelectItem>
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
          <div className="flex items-center rounded-md border border-slate-200 bg-white shadow-sm h-9">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-sm font-normal"
                >
                  {format(startDate, "dd MMM yyyy", { locale: idLocale })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={handleStartDateChange}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <div className="h-4 w-[1px] bg-slate-200" />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-sm font-normal"
                >
                  {format(endDate, "dd MMM yyyy", { locale: idLocale })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={handleEndDateChange}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button
            onClick={() => handleTerapkan()}
            size="sm"
            className="h-9 bg-orange-600 hover:bg-orange-700 text-white"
          >
            {loading ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : null}
            Tampilkan
          </Button>

          <Button
            onClick={() => {
              setSelectedReportForEdit(null);
              setIsEditFormOpen(true);
            }}
            className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm"
          >
            <Plus className="mr-2 h-4 w-4" /> Laporan
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm relative min-h-[300px]">
        {loading && (
          <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        )}
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="w-[120px]">Tanggal</TableHead>
              <TableHead className="w-[100px]">Periode</TableHead>
              <TableHead className="w-[180px]">Project</TableHead>
              <TableHead>Uraian</TableHead>
              <TableHead className="w-[100px] text-center">Industri</TableHead>
              <TableHead className="w-[100px] text-center">
                Pendidikan
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.length > 0 ? (
              reports.map((item) => (
                <TableRow
                  key={item.id}
                  onClick={() => {
                    setSelectedReport(item);
                    setIsDialogOpen(true);
                  }}
                  className="cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <TableCell className="text-sm text-slate-600 font-medium whitespace-nowrap">
                    {format(new Date(item.startDate), "dd MMM yyyy", {
                      locale: idLocale,
                    })}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    {calculateDuration(item.startDate, item.endDate)}
                  </TableCell>
                  <TableCell className="text-sm font-semibold text-slate-900">
                    {item.project_name}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600 max-w-xs truncate">
                    {item.description_display}
                  </TableCell>
                  <TableCell className="text-center">
                    <CheckCircle2
                      className={`mx-auto h-4 w-4 ${item.ver1 ? "text-emerald-500" : "text-slate-300"}`}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <CheckCircle2
                      className={`mx-auto h-4 w-4 ${item.ver2 ? "text-emerald-500" : "text-slate-300"}`}
                    />
                  </TableCell>
                </TableRow>
              ))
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

      <ReportDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editData={selectedReport}
        onDelete={() => {
          handleTerapkan();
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
          handleTerapkan();
          setIsEditFormOpen(false);
        }}
        userOrganizations={organizations}
        locale={locale}
        orgGroups={groups}
      />
    </div>
  );
}
