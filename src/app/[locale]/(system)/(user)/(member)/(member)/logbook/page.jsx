"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  RotateCcw,
  CheckCircle2,
  Plus,
  Filter,
  Loader2,
  Building2,
} from "lucide-react";
import {
  format,
  startOfDay,
  addDays,
  differenceInDays,
  isSameDay,
  isSameMonth,
  isSameYear,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";

// Import Dialogs (Pastikan path ini sesuai dengan project kamu)
import ReportDialog from "@/components/page/logbook/report-dialog";
import EditFormDialog from "@/components/page/logbook/editreports";

export default function MemberLogbookPage() {
  const { locale } = useLang();
  const today = startOfDay(new Date());

  // --- STATE SESSION & ORGANIZATIONS ---
  const [userId, setUserId] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [initLoading, setInitLoading] = useState(true);

  // --- STATE FILTER (PERSIS DENGAN CONTOH) ---
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  // --- STATE DATA METADATA (PERSIS DENGAN CONTOH) ---
  const [metaData, setMetaData] = useState({
    users: [],
    groups: [],
    roles: [],
  });

  // --- STATE REPORTS & LOADING (PERSIS DENGAN CONTOH) ---
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- STATE DIALOG (PERSIS DENGAN CONTOH) ---
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [selectedReportForEdit, setSelectedReportForEdit] = useState(null);

  // --- 1. AMBIL SESSION & DAFTAR ORGANISASI ---
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const sessionData = localStorage.getItem("session_user");
        if (!sessionData) return;
        const session = JSON.parse(sessionData);
        setUserId(session.id);

        // Fetch organisasi berdasarkan userId yang login
        const res = await fetch(
          `/${locale}/api/organization?userId=${session.id}`,
        );
        const result = await res.json();
        const orgList = Array.isArray(result) ? result : result.data || [];
        setOrganizations(orgList);
      } catch (err) {
        console.error("Init Error:", err);
      } finally {
        setInitLoading(false);
      }
    };
    fetchInitialData();
  }, [locale]);

  // --- 2. FETCH METADATA (GROUPS, USERS, ROLES) SAAT ORG DIPILIH ---
  useEffect(() => {
    const fetchMetadata = async () => {
      if (!selectedOrgId) return;
      try {
        const [groupsRes, usersRes, rolesRes] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/roles`),
        ]);

        const groupsData = groupsRes.ok
          ? (await groupsRes.json()).data || []
          : [];
        const usersData = usersRes.ok ? (await usersRes.json()).data || [] : [];
        const rolesData = rolesRes.ok ? await rolesRes.json() : [];

        // FILTER: Hanya ambil grup yang milik organisasi terpilih
        const filteredGroups = groupsData.filter(
          (g) => String(g.organizationId) === String(selectedOrgId),
        );

        setMetaData({
          users: usersData,
          groups: filteredGroups,
          roles: Array.isArray(rolesData) ? rolesData : rolesData.data || [],
        });
      } catch (err) {
        console.error("Metadata error:", err);
      }
    };
    fetchMetadata();
  }, [locale, selectedOrgId]);

  // --- 3. FETCH REPORTS (LOGIKA PERSIS CONTOH) ---
  const fetchReports = useCallback(async () => {
    if (!selectedOrgId || !userId) return;

    setLoading(true);
    try {
      const startParam = startDate.toISOString();
      const endParam = endDate.toISOString();

      // Query ditambah userId agar hanya mengambil laporan miliknya sendiri (Member)
      const res = await fetch(
        `/${locale}/api/reports?orgId=${selectedOrgId}&userId=${userId}&startDate=${startParam}&endDate=${endParam}`,
      );
      const rawReports = await res.json();

      const normalized = Array.isArray(rawReports)
        ? rawReports.map((item, index) => {
            const user =
              metaData.users.find(
                (u) => String(u.id) === String(item.created_by),
              ) || {};
            const group = metaData.groups.find(
              (g) => String(g.id) === String(item.groupId),
            );
            const groupName = group ? group.title : `Group #${item.groupId}`;

            return {
              ...item,
              id: item.id || `temp-${index}`,
              user_name:
                user.name || user.username || `User #${item.created_by}`,
              user_avatar: user.avatar || user.image || "",
              group_name: groupName,
            };
          })
        : [];

      setReports(normalized);
    } catch (err) {
      console.error("Reports fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [
    locale,
    selectedOrgId,
    userId,
    startDate,
    endDate,
    metaData.users,
    metaData.groups,
  ]);

  // Initial Load Reports saat Metadata siap
  useEffect(() => {
    if (selectedOrgId && metaData.users.length > 0) {
      fetchReports();
    }
  }, [selectedOrgId, metaData.users.length, fetchReports]);

  // --- 4. FILTER LOCAL (PERSIS CONTOH) ---
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      return (
        selectedGroupId === "all" ||
        String(item.groupId) === String(selectedGroupId)
      );
    });
  }, [selectedGroupId, reports]);

  // --- HELPERS (PERSIS CONTOH) ---
  const formatDateRange = (startStr, endStr) => {
    if (!startStr) return "-";
    const start = new Date(startStr);
    const end = endStr ? new Date(endStr) : start;
    if (isSameDay(start, end))
      return format(start, "dd MMM yyyy", { locale: idLocale });
    if (isSameMonth(start, end) && isSameYear(start, end))
      return `${format(start, "dd")} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
    return `${format(start, "dd MMM yyyy", { locale: idLocale })} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
  };

  const handleStartDateSelect = (date) => {
    if (!date) return;
    setStartDate(date);
    if (differenceInDays(endDate, date) < 0) setEndDate(date);
    if (differenceInDays(endDate, date) > 30) setEndDate(addDays(date, 30));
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
      {/* HEADER: TITLE + ORG SELECT */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            LogBook
          </h2>
          {/* SELECT ORGANISASI */}
          <Select
            value={selectedOrgId}
            onValueChange={(val) => {
              setSelectedOrgId(val);
              setSelectedGroupId("all");
            }}
          >
            <SelectTrigger className="w-[280px] h-9 text-sm bg-white border-orange-200">
              <Building2 className="mr-2 h-4 w-4 text-orange-500" />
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
        </div>

        {/* FILTER & ACTIONS (HANYA MUNCUL JIKA ORG DIPILIH) */}
        {selectedOrgId && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => {
                setSelectedReportForEdit(null);
                setIsEditFormOpen(true);
              }}
              className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm mr-2"
            >
              <Plus className="mr-2 h-4 w-4" /> Tambah Laporan
            </Button>

            <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
              <SelectTrigger className="w-[180px] h-9 text-sm bg-white">
                <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
                <SelectValue placeholder="Semua Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Group</SelectItem>
                {metaData.groups.map((g) => (
                  <SelectItem key={g.id} value={String(g.id)}>
                    {g.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center rounded-md border border-slate-200 bg-white shadow-sm h-9">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className="h-9 px-3 text-sm font-normal"
                  >
                    {startDate
                      ? format(startDate, "dd MMM yyyy", { locale: idLocale })
                      : "Mulai"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={handleStartDateSelect}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <div className="h-4 w-[1px] bg-slate-200"></div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className="h-9 px-3 text-sm font-normal"
                  >
                    {endDate
                      ? format(endDate, "dd MMM yyyy", { locale: idLocale })
                      : "Sampai"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={(d) => d && setEndDate(d)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <Button
              onClick={fetchReports}
              size="sm"
              className="h-9 bg-orange-600 hover:bg-orange-700 text-white"
            >
              Terapkan
            </Button>

            {(selectedGroupId !== "all" ||
              !isSameDay(startDate, today) ||
              !isSameDay(endDate, today)) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedGroupId("all");
                  setStartDate(today);
                  setEndDate(today);
                }}
                className="h-9 w-9 p-0 text-slate-400 hover:text-red-600"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}
      </div>

      {/* TABLE SECTION */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm relative">
        {!selectedOrgId ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <Building2 className="h-10 w-10 opacity-20" />
            <p className="text-sm font-medium">
              Silakan pilih organisasi untuk melihat logbook.
            </p>
          </div>
        ) : (
          <>
            {loading && (
              <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                <Loader2 className="animate-spin text-orange-500" />
              </div>
            )}
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-[200px]">Tanggal</TableHead>
                  <TableHead className="w-[180px]">Member</TableHead>
                  <TableHead>Group</TableHead>
                  <TableHead className="w-[100px] text-center">
                    Verify Industri
                  </TableHead>
                  <TableHead className="w-[100px] text-center">
                    Ver Pendidikan
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.length > 0 ? (
                  filteredReports.map((item) => (
                    <TableRow
                      key={item.id}
                      onClick={() => {
                        setSelectedReport(item);
                        setIsDialogOpen(true);
                      }}
                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <TableCell className="text-sm text-slate-600 font-medium whitespace-nowrap">
                        {formatDateRange(item.startDate, item.endDate)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage
                              src={item.user_avatar}
                              className="object-cover"
                            />
                            <AvatarFallback>
                              {item.user_name.substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm text-slate-900">
                            {item.user_name}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-slate-900 font-medium">
                          {item.group_name}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        {item.ver1 ? (
                          <CheckCircle2 className="mx-auto h-4 w-4 text-emerald-500" />
                        ) : (
                          <div className="mx-auto h-1.5 w-1.5 rounded-full bg-slate-200" />
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {item.ver2 ? (
                          <CheckCircle2 className="mx-auto h-4 w-4 text-emerald-500" />
                        ) : (
                          <div className="mx-auto h-1.5 w-1.5 rounded-full bg-slate-200" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="h-32 text-center text-slate-500"
                    >
                      {loading
                        ? "Memuat data..."
                        : "Tidak ada data laporan ditemukan."}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </>
        )}
      </div>

      {/* DIALOGS (HANYA JIKA ORG DIPILIH) */}
      {selectedOrgId && (
        <>
          <ReportDialog
            isOpen={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            editData={selectedReport}
            onDelete={() => {
              fetchReports();
              setIsDialogOpen(false);
            }}
            onEdit={(data) => {
              setIsDialogOpen(false);
              setSelectedReportForEdit(data);
              setIsEditFormOpen(true);
            }}
            userRole="member"
            orgStatus="industry"
            canDelete={true}
            locale={locale}
            orgGroups={metaData.groups}
          />
          <EditFormDialog
            isOpen={isEditFormOpen}
            onOpenChange={setIsEditFormOpen}
            editData={selectedReportForEdit}
            onSave={() => {
              fetchReports();
              setIsEditFormOpen(false);
            }}
            locale={locale}
            orgGroups={metaData.groups}
          />
        </>
      )}
    </div>
  );
}
