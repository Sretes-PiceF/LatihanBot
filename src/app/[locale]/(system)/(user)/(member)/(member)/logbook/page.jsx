"use client";

import React, { useState, useEffect, useCallback } from "react";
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

// Import Dialogs
import ReportDialog from "@/components/page/logbook/report-dialog";
import EditFormDialog from "@/components/page/logbook/editreports";

export default function MemberLogbookPage() {
  const { locale } = useLang();
  const today = startOfDay(new Date());

  // --- STATE UTAMA ---
  const [userId, setUserId] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [initLoading, setInitLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState([]);

  // --- STATE FILTER (Hanya berubah di UI, tidak memicu filter otomatis) ---
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  // --- STATE METADATA (Hanya untuk isi dropdown Group) ---
  const [groups, setGroups] = useState([]);
  const [usersMetadata, setUsersMetadata] = useState([]);

  // --- STATE DIALOG ---
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [selectedReportForEdit, setSelectedReportForEdit] = useState(null);

  // 1. AMBIL USER & DAFTAR ORGANISASI (HANYA SEKALI SAAT LOAD)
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
      } catch (err) {
        console.error("Init Error:", err);
      } finally {
        setInitLoading(false);
      }
    };
    fetchInitialData();
  }, [locale]);

  // 2. FETCH GRUP & USER METADATA (SAAT ORGANISASI DIPILIH)
  // Ini hanya untuk mengisi dropdown Group, tidak memicu fetch laporan
  useEffect(() => {
    const fetchMetadata = async () => {
      if (!selectedOrgId) return;
      try {
        const [resGroups, resUsers] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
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
      } catch (err) {
        console.error("Metadata fetch error:", err);
      }
    };
    fetchMetadata();
  }, [locale, selectedOrgId]);

  // 3. FUNGSI "TERAPKAN" (SATU-SATUNYA CARA UNTUK MENGAMBIL/FILTER DATA)
  const handleTerapkan = async () => {
    if (!selectedOrgId || !userId) {
      alert("Silakan pilih organisasi terlebih dahulu.");
      return;
    }

    setLoading(true);
    try {
      const startParam = startDate.toISOString();
      const endParam = endDate.toISOString();
      const groupQuery =
        selectedGroupId !== "all" ? `&groupId=${selectedGroupId}` : "";

      const res = await fetch(
        `/${locale}/api/reports?orgId=${selectedOrgId}&userId=${userId}&startDate=${startParam}&endDate=${endParam}${groupQuery}`,
      );
      const rawReports = await res.json();

      const normalized = Array.isArray(rawReports)
        ? rawReports.map((item, index) => {
            const user =
              usersMetadata.find(
                (u) => String(u.id) === String(item.created_by),
              ) || {};
            const group = groups.find(
              (g) => String(g.id) === String(item.groupId),
            );
            const org = organizations.find(
              (o) =>
                String(o.id) === String(item.organizationId || selectedOrgId),
            );
            return {
              ...item,
              id: item.id || `temp-${index}`,
              user_name:
                user.name || user.username || `User #${item.created_by}`,
              user_avatar: user.avatar || user.image || "",
              group_name: group ? group.title : `Group #${item.groupId}`,
              organization_name: org ? org.name || org.title : "N/A",
            };
          })
        : [];

      setReports(normalized);
    } catch (err) {
      console.error("Fetch reports error:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- HELPERS ---
  const formatDateRange = (startStr, endStr) => {
    if (!startStr) return "-";
    const start = new Date(startStr);
    const end = endStr ? new Date(endStr) : start;
    if (isSameDay(start, end))
      return format(start, "dd MMM yyyy", { locale: idLocale });
    return `${format(start, "dd")} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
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

        {/* --- FILTER BAR: SEMUA KONTROL MUNCUL DARI AWAL --- */}
        <div className="flex flex-wrap items-center gap-2">
          {/* 1. PILIH ORGANISASI */}
          <Select
            value={selectedOrgId}
            onValueChange={(val) => {
              setSelectedOrgId(val);
              setSelectedGroupId("all");
            }}
          >
            <SelectTrigger className="w-[200px] h-9 text-sm bg-white border-orange-200">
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

          {/* 2. TAMBAH LAPORAN */}
          <Button
            onClick={() => {
              setSelectedReportForEdit(null);
              setIsEditFormOpen(true);
            }}
            className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm"
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Laporan
          </Button>

          {/* 3. PILIH GROUP */}
          <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
            <SelectTrigger className="w-[160px] h-9 text-sm bg-white">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Group</SelectItem>
              {groups.map((g) => (
                <SelectItem key={g.id} value={String(g.id)}>
                  {g.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* 4. DATE RANGE PICKER */}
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
                  onSelect={(d) => d && setStartDate(d)}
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
                  onSelect={(d) => d && setEndDate(d)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* 5. TOMBOL TERAPKAN (INI PENGGANTI AUTO-FILTER) */}
          <Button
            onClick={handleTerapkan}
            size="sm"
            className="h-9 bg-orange-600 hover:bg-orange-700 text-white"
          >
            {loading ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : null}
            Terapkan
          </Button>

          {/* 6. RESET */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedOrgId("");
              setSelectedGroupId("all");
              setStartDate(today);
              setEndDate(today);
              setReports([]);
            }}
            className="h-9 w-9 p-0 text-slate-400 hover:text-red-600"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* --- TABLE SECTION --- */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm relative min-h-[300px]">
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
                  className="h-48 text-center text-slate-500"
                >
                  {selectedOrgId
                    ? "Klik 'Terapkan' untuk memuat data laporan."
                    : "Pilih Organisasi dan klik 'Terapkan' untuk memuat laporan."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* --- DIALOGS --- */}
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
