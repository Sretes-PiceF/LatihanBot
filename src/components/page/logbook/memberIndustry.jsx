"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  RotateCcw,
  CheckCircle2,
  Plus,
  Filter,
  Loader2,
  Play,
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
import ReportDialog from "./report-dialog";
import EditFormDialog from "./editreports";

export default function MemberIndustry({
  locale,
  orgId,
  userId,
  canDelete = false,
}) {
  const today = startOfDay(new Date());

  // State Filter (Search Term dihapus)
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  // State Data Metadata
  const [metaData, setMetaData] = useState({
    users: [],
    groups: [], // Hanya akan berisi grup milik organisasi ini
    orgs: [],
    roles: [],
    orgMemberIds: [],
  });

  // State Reports & Loading
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  // State Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [selectedReportForEdit, setSelectedReportForEdit] = useState(null);

  // --- FUNGSI LOGIKA TANGGAL ---
  const formatDateRange = (startStr, endStr) => {
    if (!startStr) return "-";
    const start = new Date(startStr);
    const end = endStr ? new Date(endStr) : start;

    if (isSameDay(start, end)) {
      return format(start, "dd MMM yyyy", { locale: idLocale });
    }
    if (isSameMonth(start, end) && isSameYear(start, end)) {
      return `${format(start, "dd")} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
    }
    if (isSameYear(start, end)) {
      return `${format(start, "dd MMM", { locale: idLocale })} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
    }
    return `${format(start, "dd MMM yyyy", { locale: idLocale })} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
  };

  // 1. FETCH METADATA
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [groupsRes, usersRes, orgsRes, rolesRes] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/organization`),
          fetch(`/${locale}/api/roles`),
        ]);

        let groupsData = [];
        if (groupsRes.ok) {
          const json = await groupsRes.json();
          groupsData = Array.isArray(json) ? json : json.data || [];
        }
        const usersData = usersRes.ok ? (await usersRes.json()).data || [] : [];
        const orgsData = orgsRes.ok ? await orgsRes.json() : [];
        const rolesData = rolesRes.ok ? await rolesRes.json() : [];

        // FILTER: Hanya ambil grup yang organizationId-nya cocok dengan orgId halaman ini
        const filteredGroups = groupsData.filter(
          (g) => String(g.organizationId) === String(orgId),
        );

        setMetaData({
          users: usersData,
          groups: filteredGroups, // Disimpan sudah terfilter
          orgs: orgsData,
          roles: rolesData,
          orgMemberIds: [],
        });
      } catch (err) {
        console.error("Metadata fetch error:", err);
      }
    };
    if (orgId) fetchMetadata();
  }, [locale, orgId]);

  // 2. FETCH REPORTS
  const fetchReports = useCallback(async () => {
    if (!orgId) return;

    setLoading(true);
    try {
      const startParam = startDate.toISOString();
      const endParam = endDate.toISOString();
      const userQuery = userId ? `&userId=${userId}` : "";

      const res = await fetch(
        `/${locale}/api/reports?orgId=${orgId}&startDate=${startParam}&endDate=${endParam}${userQuery}`,
      );
      const rawReports = await res.json();

      const normalized = Array.isArray(rawReports)
        ? rawReports.map((item, index) => {
            const user =
              metaData.users.find(
                (u) => String(u.id) === String(item.created_by),
              ) || {};

            // Mencari info grup dari metadata yang sudah difilter
            const group = metaData.groups.find(
              (g) => String(g.id) === String(item.groupId),
            );

            // Fallback nama jika grup tidak ditemukan di list (misal grup lama dihapus atau beda org)
            const groupName = group ? group.title : `Group #${item.groupId}`;

            const userRoleData = metaData.roles.find(
              (r) =>
                String(r.userId) === String(item.created_by) &&
                String(r.organizationId) === String(orgId),
            );

            return {
              ...item,
              id: item.id || `temp-${index}`,
              user_name:
                user.name || user.username || `User #${item.created_by}`,
              user_avatar: user.avatar || user.image || "",
              user_role: userRoleData ? userRoleData.role : "Ex-Member",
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
    orgId,
    startDate,
    endDate,
    userId,
    metaData.users,
    metaData.groups,
    metaData.roles,
  ]);

  // 3. INITIAL LOAD
  useEffect(() => {
    if (orgId && metaData.users.length > 0) {
      fetchReports();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orgId, metaData.users.length]);

  // 4. FILTER LOCAL (Hanya filter Group)
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      // Logic search user dihapus
      const matchesGroup =
        selectedGroupId === "all" ||
        String(item.groupId) === String(selectedGroupId);

      return matchesGroup;
    });
  }, [selectedGroupId, reports]);

  // HANDLERS
  const handleStartDateSelect = (date) => {
    if (!date) return;
    setStartDate(date);
    if (differenceInDays(endDate, date) < 0) setEndDate(date);
    if (differenceInDays(endDate, date) > 30) setEndDate(addDays(date, 30));
  };

  const handleEndDateSelect = (date) => {
    if (!date) return;
    setEndDate(date);
  };

  const handleAddNew = () => {
    setSelectedReportForEdit(null);
    setIsEditFormOpen(true);
  };

  const handleSaveReportAction = async (entries) => {
    fetchReports();
    setIsEditFormOpen(false);
  };

  const handleDeleteReport = async (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    setIsDialogOpen(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            LogBook
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={handleAddNew}
            className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm mr-2"
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Laporan
          </Button>

          {/* Input Search Dihapus */}

          {/* Select Group: Sekarang otomatis hanya menampilkan grup milik Org ini */}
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
                  onSelect={handleEndDateSelect}
                  initialFocus
                  disabled={[
                    { before: startDate },
                    { after: addDays(startDate, 30) },
                  ]}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* TOMBOL TERAPKAN */}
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
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm relative">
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
                    : "Tidak ada data laporan ditemukan. Klik 'Terapkan' untuk memuat."}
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
        onDelete={handleDeleteReport}
        onEdit={(data) => {
          setIsDialogOpen(false);
          setSelectedReportForEdit(data);
          setIsEditFormOpen(true);
        }}
        userRole="member"
        orgStatus="industry"
        canDelete={canDelete}
        locale={locale}
        orgGroups={metaData.groups}
      />
      <EditFormDialog
        isOpen={isEditFormOpen}
        onOpenChange={setIsEditFormOpen}
        editData={selectedReportForEdit}
        onSave={handleSaveReportAction}
        locale={locale}
        orgGroups={metaData.groups}
      />
    </div>
  );
}
