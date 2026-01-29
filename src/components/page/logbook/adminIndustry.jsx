"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  Search,
  RotateCcw,
  CheckCircle2,
  Trash2,
  X,
  Building2,
  Briefcase,
  Plus,
  Filter,
  Edit,
  Eye,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  format,
  startOfDay,
  endOfDay,
  isAfter,
  isBefore,
  isSameDay,
  differenceInDays,
} from "date-fns";
import { id as idLocale } from "date-fns/locale";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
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
import { Separator } from "@/components/ui/separator";

export default function AdminIndustry({ locale, orgId, canDelete = false }) {
  // State Filter (Input Sementara)
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // State Filter (Yang Diterapkan ke Tabel)
  const [appliedFilters, setAppliedFilters] = useState({
    searchTerm: "",
    selectedGroupId: "all",
    startDate: null,
    endDate: null,
  });

  // State Data
  const [reports, setReports] = useState([]);
  const [orgGroups, setOrgGroups] = useState([]);
  const [groupMembersMap, setGroupMembersMap] = useState({});

  // State Selection & Dialogs
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // LOGIKA SYNC TANGGAL (Pencegah Crash Mulai > Sampai)
  const handleStartDateChange = (date) => {
    setStartDate(date);
    // Jika tanggal MULAI yang baru melewati tanggal SAMPAI yang sudah ada
    if (date && endDate && isAfter(startOfDay(date), startOfDay(endDate))) {
      setEndDate(date);
    }
  };

  const handleEndDateChange = (date) => {
    setEndDate(date);
    // Jika tanggal SAMPAI yang baru mendahului tanggal MULAI yang sudah ada
    if (
      date &&
      startDate &&
      isBefore(startOfDay(date), startOfDay(startDate))
    ) {
      setStartDate(date);
    }
  };

  // Validasi Jarak Tanggal
  const dateDiff =
    startDate && endDate ? differenceInDays(endDate, startDate) : -1;
  const isFilterValid = startDate && endDate && dateDiff >= 0 && dateDiff <= 30;

  // FETCH DATA API
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [groupsRes, usersRes, orgsRes, rolesRes, joinedRes] =
          await Promise.all([
            fetch(`/${locale}/api/groups`),
            fetch(`/${locale}/api/users`),
            fetch(`/${locale}/api/organization`),
            fetch(`/${locale}/api/roles`),
            fetch(`/${locale}/api/groups/joined`),
          ]);

        const groupsData = groupsRes.ok ? await groupsRes.json() : [];
        const usersData = usersRes.ok ? (await usersRes.json()).data || [] : [];
        const orgsData = orgsRes.ok ? await orgsRes.json() : [];
        const rolesData = rolesRes.ok ? await rolesRes.json() : [];
        const joinedData = joinedRes.ok ? await joinedRes.json() : [];

        const orgMemberIds = Array.isArray(rolesData)
          ? rolesData
              .filter((r) => String(r.organizationId) === String(orgId))
              .map((r) => String(r.userId))
          : [];

        const membersMap = {};
        if (Array.isArray(joinedData)) {
          joinedData.forEach((relation) => {
            const gId = String(relation.groupId || relation.group_id);
            const uId = String(relation.userId || relation.user_id);
            if (!membersMap[gId]) membersMap[gId] = new Set();
            membersMap[gId].add(uId);
          });
        }
        setGroupMembersMap(membersMap);

        const reportsRes = await fetch(`/${locale}/api/reports?orgId=${orgId}`);
        const rawReports = await reportsRes.json();

        const filteredGroups = Array.isArray(groupsData)
          ? groupsData.filter((g) => String(g.organizationId) === String(orgId))
          : [];
        setOrgGroups(filteredGroups);

        const normalizedData = Array.isArray(rawReports)
          ? rawReports
              .filter((item) => orgMemberIds.includes(String(item.created_by)))
              .map((item, index) => {
                const user =
                  usersData.find(
                    (u) => String(u.id) === String(item.created_by),
                  ) || {};
                let orgDetail = {};
                if (Array.isArray(orgsData)) {
                  orgDetail =
                    orgsData.find((o) => String(o.id) === String(item.orgId)) ||
                    {};
                } else if (
                  orgsData.id &&
                  String(orgsData.id) === String(item.orgId)
                ) {
                  orgDetail = orgsData;
                }
                const group =
                  groupsData.find(
                    (g) => String(g.id) === String(item.groupId),
                  ) || {};
                const userRoleData = rolesData.find(
                  (r) =>
                    String(r.userId) === String(item.created_by) &&
                    String(r.organizationId) === String(item.orgId),
                );

                return {
                  ...item,
                  id: item.id || index,
                  date: item.date || new Date().toISOString(),
                  user_id: String(item.created_by),
                  user_name:
                    user.name || user.username || `User #${item.created_by}`,
                  user_avatar: user.avatar || user.image || "",
                  user_role: userRoleData ? userRoleData.role : "Member",
                  org_name: orgDetail.name || `Org #${item.orgId}`,
                  group_name: group.title || `Group #${item.groupId}`,
                  group_id: item.groupId,
                  tasks: Array.isArray(item.tasks) ? item.tasks : [],
                  description: item.description || "",
                  screenshots: item.files || [],
                  ver1: item.ver1 || false,
                  ver2: item.ver2 || false,
                };
              })
          : [];
        setReports(normalizedData);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    if (orgId) fetchAllData();
  }, [locale, orgId]);

  const handleApplyFilters = () => {
    if (!isFilterValid) return;
    setAppliedFilters({ searchTerm, selectedGroupId, startDate, endDate });
  };

  const filteredReports = useMemo(() => {
    if (!appliedFilters.startDate || !appliedFilters.endDate) return [];
    return reports.filter((item) => {
      const itemDate = new Date(item.date);
      const matchesSearch = (item.user_name || "")
        .toLowerCase()
        .includes(appliedFilters.searchTerm.toLowerCase());
      let matchesGroup =
        appliedFilters.selectedGroupId === "all" ||
        String(item.group_id) === String(appliedFilters.selectedGroupId);
      const matchesStartDate =
        isAfter(itemDate, startOfDay(appliedFilters.startDate)) ||
        isSameDay(itemDate, appliedFilters.startDate);
      const matchesEndDate =
        isBefore(itemDate, endOfDay(appliedFilters.endDate)) ||
        isSameDay(itemDate, appliedFilters.endDate);
      return (
        matchesSearch && matchesGroup && matchesStartDate && matchesEndDate
      );
    });
  }, [appliedFilters, reports]);

  const handleSelectAll = (checked) => {
    if (checked) setSelectedIds(new Set(filteredReports.map((r) => r.id)));
    else setSelectedIds(new Set());
  };

  const handleSelectOne = (id, checked) => {
    const newSelected = new Set(selectedIds);
    if (checked) newSelected.add(id);
    else newSelected.delete(id);
    setSelectedIds(newSelected);
  };

  const handleBulkVerify = async () => {
    setIsVerifying(true);
    setTimeout(() => {
      setReports((prev) =>
        prev.map((r) =>
          selectedIds.has(r.id) ? { ...r, ver1: true, ver2: true } : r,
        ),
      );
      setSelectedIds(new Set());
      setIsVerifying(false);
    }, 800);
  };

  const handleRowClick = (item) => {
    setSelectedReport(item);
    setIsDetailOpen(true);
  };

  const isAllSelected =
    filteredReports.length > 0 && selectedIds.size === filteredReports.length;

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6 relative text-slate-900">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 underline decoration-orange-500 decoration-2 underline-offset-4">
            LogBook Industri
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.size > 0 && (
            <Button
              onClick={handleBulkVerify}
              disabled={isVerifying}
              className="bg-orange-600 hover:bg-orange-700 text-white shadow-sm"
            >
              {isVerifying ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="mr-2 h-4 w-4" />
              )}
              Verifikasi ({selectedIds.size})
            </Button>
          )}

          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-orange-400" />
            <input
              type="text"
              placeholder="Cari user..."
              className="pl-9 h-9 w-52 rounded-md border border-orange-100 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
            <SelectTrigger className="w-52 h-9 text-sm border-orange-100 bg-white focus:ring-orange-500">
              <Filter className="mr-2 h-3.5 w-3.5 text-orange-500" />
              <SelectValue placeholder="Pilih Group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Group</SelectItem>
              {orgGroups.map((g) => (
                <SelectItem key={g.id} value={String(g.id)}>
                  {g.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center rounded-md border border-orange-200 bg-white shadow-sm h-9 overflow-hidden">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-4 text-xs font-semibold hover:bg-orange-50 text-slate-700 min-w-[110px]"
                >
                  <span
                    className={
                      !startDate
                        ? "text-slate-500"
                        : "text-orange-700 font-medium"
                    }
                  >
                    {startDate
                      ? format(startDate, "dd MMM yyyy", { locale: idLocale })
                      : "Mulai"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={handleStartDateChange} // Gunakan handler baru
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <div className="h-4 w-[1px] bg-orange-200"></div>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-4 text-xs font-semibold hover:bg-orange-50 text-slate-700 min-w-[110px]"
                >
                  <span
                    className={
                      !endDate
                        ? "text-slate-500"
                        : "text-orange-700 font-medium"
                    }
                  >
                    {endDate
                      ? format(endDate, "dd MMM yyyy", { locale: idLocale })
                      : "Sampai"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={handleEndDateChange} // Gunakan handler baru
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button
            onClick={handleApplyFilters}
            disabled={!isFilterValid}
            className={`h-9 px-5 text-sm font-bold shadow-sm transition-all ${
              isFilterValid
                ? "bg-orange-600 hover:bg-orange-700 text-white"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            Terapkan
          </Button>

          {(appliedFilters.startDate || selectedGroupId !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSelectedGroupId("all");
                setStartDate(null);
                setEndDate(null);
                setAppliedFilters({
                  searchTerm: "",
                  selectedGroupId: "all",
                  startDate: null,
                  endDate: null,
                });
              }}
              className="h-9 w-9 p-0 text-slate-400 hover:text-orange-600"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {startDate && endDate && dateDiff > 30 && (
        <div className="flex items-center gap-2 text-xs text-orange-700 bg-orange-50 p-2 rounded-md border border-orange-200">
          <AlertCircle className="h-3.5 w-3.5" /> Maksimal jarak tanggal adalah
          30 hari.
        </div>
      )}

      {/* TABLE */}
      <div className="rounded-xl border border-orange-200 bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-orange-50/50">
            <TableRow className="hover:bg-transparent border-orange-100 text-orange-950">
              <TableHead className="w-[50px] text-center pl-4">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="h-4 w-4 rounded border-orange-300 text-orange-600 accent-orange-600 cursor-pointer"
                />
              </TableHead>
              <TableHead className="w-[140px] font-semibold text-orange-900">
                Tanggal
              </TableHead>
              <TableHead className="w-[180px] font-semibold text-orange-900">
                User
              </TableHead>

              <TableHead className="font-semibold text-orange-900">
                Group
              </TableHead>
              <TableHead className="w-[120px] text-center font-semibold text-orange-900">
                Verifikasi Industri
              </TableHead>
              <TableHead className="w-[120px] text-center font-semibold text-orange-900">
                Verifikasi Sekolah
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appliedFilters.startDate && appliedFilters.endDate ? (
              filteredReports.length > 0 ? (
                filteredReports.map((item, index) => {
                  const isSelected = selectedIds.has(item.id);
                  return (
                    <TableRow
                      key={item.id || index}
                      className={`group transition-colors border-orange-50 cursor-pointer ${isSelected ? "bg-orange-50/40" : "hover:bg-orange-50/20"}`}
                      onClick={() => handleRowClick(item)}
                    >
                      <TableCell
                        className="text-center pl-4 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) =>
                            handleSelectOne(item.id, e.target.checked)
                          }
                          className="h-4 w-4 rounded border-orange-300 text-orange-600 accent-orange-600 cursor-pointer"
                        />
                      </TableCell>
                      <TableCell className="text-sm font-semibold text-slate-600">
                        {format(new Date(item.date), "dd MMM yyyy", {
                          locale: idLocale,
                        })}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 border border-orange-100 shadow-sm">
                            <AvatarImage
                              src={item.user_avatar}
                              className="object-cover"
                            />
                            <AvatarFallback className="text-[10px] bg-amber-50 text-orange-600 font-bold">
                              {item.user_name?.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm text-slate-900 leading-none mb-1">
                              {item.user_name}
                            </span>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm text-slate-800 font-medium">
                          {item.group_name}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {item.ver1 ? (
                          <CheckCircle2 className="mx-auto h-5 w-5 text-emerald-500 fill-emerald-50" />
                        ) : (
                          <div className="mx-auto h-2 w-2 rounded-full bg-slate-200" />
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {item.ver2 ? (
                          <CheckCircle2 className="mx-auto h-5 w-5 text-blue-500 fill-blue-50" />
                        ) : (
                          <div className="mx-auto h-2 w-2 rounded-full bg-slate-200" />
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-32 text-center text-sm text-slate-500 font-medium"
                  >
                    Tidak ada data ditemukan.
                  </TableCell>
                </TableRow>
              )
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-40 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-orange-300">
                    <CalendarIcon className="h-8 w-8 opacity-40" />
                    <p className="text-sm font-medium">
                      Pilih rentang tanggal dan klik "Terapkan" untuk melihat
                      data.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* DETAIL DIALOG */}
      <DetailDialog
        isOpen={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        data={selectedReport}
        onEdit={() => {
          setIsDetailOpen(false);
          setIsEditOpen(true);
        }}
        onVerify={() => {
          setReports((prev) =>
            prev.map((r) =>
              r.id === selectedReport.id ? { ...r, ver1: true, ver2: true } : r,
            ),
          );
          setIsDetailOpen(false);
        }}
      />

      {/* EDIT DIALOG */}
      <EditDialog
        isOpen={isEditOpen}
        onOpenChange={setIsEditOpen}
        editData={selectedReport}
        onSave={() => setIsEditOpen(false)}
        canDelete={canDelete}
        onDelete={(id) => {
          setReports((prev) => prev.filter((r) => r.id !== id));
          setIsEditOpen(false);
          setIsDetailOpen(false);
        }}
        locale={locale}
        orgGroups={orgGroups}
      />
    </div>
  );
}

// === DETAIL DIALOG COMPONENT ===
function DetailDialog({ isOpen, onOpenChange, data, onEdit, onVerify }) {
  if (!data) return null;
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-orange-100 shadow-2xl">
        <DialogHeader className="p-6 pb-4 border-b border-orange-50 bg-orange-50/30 text-left">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 text-left">
              <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                <AvatarImage src={data.user_avatar} />
                <AvatarFallback className="bg-amber-100 text-orange-700 font-bold">
                  {data.user_name.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <DialogTitle className="text-lg font-bold text-slate-900">
                  {data.user_name}
                </DialogTitle>
                <DialogDescription className="text-orange-600 font-bold uppercase text-[10px]">
                  {data.user_role} •{" "}
                  {format(new Date(data.date), "dd MMMM yyyy", {
                    locale: idLocale,
                  })}
                </DialogDescription>
              </div>
            </div>
            <Badge
              className={
                data.ver2
                  ? "bg-orange-500 text-white"
                  : "bg-slate-200 text-slate-600 border-none"
              }
            >
              {data.ver2 ? "VERIFIED" : "PENDING"}
            </Badge>
          </div>
        </DialogHeader>
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-100">
            <Label className="text-[10px] font-black uppercase tracking-widest text-orange-700">
              Project / Group
            </Label>
            <p className="font-bold text-slate-800 flex items-center gap-2 mt-1">
              <Briefcase className="h-4 w-4 text-orange-500" />{" "}
              {data.group_name}
            </p>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-black uppercase tracking-widest text-orange-700">
              Deskripsi Pekerjaan
            </Label>
            <p className="text-sm text-slate-700 bg-white p-4 rounded-xl border border-orange-100 italic shadow-sm">
              {data.description || "Tidak ada rincian deskripsi."}
            </p>
          </div>
          {data.tasks && data.tasks.length > 0 && (
            <div className="space-y-3">
              <Label className="text-[10px] font-black uppercase tracking-widest text-orange-700">
                Task List
              </Label>
              <div className="grid grid-cols-1 gap-2">
                {data.tasks.map((task, i) => (
                  <div
                    key={i}
                    className="text-sm text-slate-600 flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg"
                  >
                    <div className="h-1.5 w-1.5 bg-orange-500 rounded-full" />{" "}
                    {task}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <DialogFooter className="p-4 border-t bg-slate-50 flex flex-row justify-between items-center sm:justify-between gap-2">
          <Button
            variant="outline"
            onClick={onEdit}
            size="sm"
            className="border-orange-200 text-orange-700 hover:bg-orange-50"
          >
            <Edit className="h-3.5 w-3.5 mr-2" /> Edit Data
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              Tutup
            </Button>
            {!data.ver2 && (
              <Button
                onClick={onVerify}
                className="bg-orange-600 hover:bg-orange-700 text-white shadow-md"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" /> Verifikasi
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// === EDIT DIALOG COMPONENT ===
function EditDialog({
  isOpen,
  onOpenChange,
  editData,
  onSave,
  onDelete,
  canDelete,
  locale,
  orgGroups,
}) {
  const [entries, setEntries] = useState([
    { id: Date.now(), groupId: "", tasks: "", description: "", previews: [] },
  ]);
  useEffect(() => {
    if (isOpen && editData) {
      setEntries([
        {
          id: editData.id,
          groupId: editData.group_id || "",
          tasks: Array.isArray(editData.tasks)
            ? editData.tasks.join("\n")
            : editData.tasks || "",
          description: editData.description || "",
          previews: editData.screenshots || [],
        },
      ]);
    }
  }, [isOpen, editData]);
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden rounded-2xl border-orange-100 shadow-2xl">
        <DialogHeader className="p-6 bg-orange-50/50 border-b border-orange-100">
          <DialogTitle className="text-xl font-bold text-slate-900">
            Perbarui Laporan
          </DialogTitle>
        </DialogHeader>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <Label className="font-bold text-orange-900 text-xs uppercase tracking-widest">
              Project
            </Label>
            <Select
              value={String(entries[0].groupId)}
              onValueChange={(v) => setEntries([{ ...entries[0], groupId: v }])}
            >
              <SelectTrigger className="border-orange-100 bg-white">
                <SelectValue placeholder="Pilih..." />
              </SelectTrigger>
              <SelectContent>
                {orgGroups.map((g) => (
                  <SelectItem key={g.id} value={String(g.id)}>
                    {g.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="font-bold text-orange-900 text-xs uppercase tracking-widest">
              Aktivitas
            </Label>
            <Textarea
              className="border-orange-100 focus:ring-orange-500"
              value={entries[0].description}
              onChange={(e) =>
                setEntries([{ ...entries[0], description: e.target.value }])
              }
            />
          </div>
          <div className="space-y-2">
            <Label className="font-bold text-orange-900 text-xs uppercase tracking-widest">
              Tugas (Per baris)
            </Label>
            <Textarea
              className="min-h-[120px] border-orange-100 font-mono text-sm focus:ring-orange-500"
              value={entries[0].tasks}
              onChange={(e) =>
                setEntries([{ ...entries[0], tasks: e.target.value }])
              }
            />
          </div>
        </div>
        <DialogFooter className="p-6 border-t bg-slate-50 flex justify-between">
          {canDelete && editData && (
            <Button
              variant="ghost"
              className="text-red-500 hover:bg-red-50"
              onClick={() => onDelete(editData.id)}
            >
              Hapus
            </Button>
          )}
          <div className="flex gap-2 ml-auto">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white shadow-md"
              onClick={() => onSave(entries)}
            >
              Simpan Perubahan
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
