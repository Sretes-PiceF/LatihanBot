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
  ImageIcon,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import {
  format,
  startOfDay,
  endOfDay,
  isAfter,
  isBefore,
  isSameDay,
  addDays,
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
import ReportDialog from "./report-dialog";
import EditFormDialog from "./editreports";

export default function MemberIndustry({ locale, orgId, canDelete = false }) {
  // State Filter - Default ke hari ini
  const today = startOfDay(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  // State Data
  const [reports, setReports] = useState([]);
  const [orgGroups, setOrgGroups] = useState([]);
  const [groupMembersMap, setGroupMembersMap] = useState({});

  // State Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [selectedReportForEdit, setSelectedReportForEdit] = useState(null);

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
              .filter(
                (item) =>
                  String(item.orgId) === String(orgId) &&
                  orgMemberIds.includes(String(item.created_by)),
              )
              .map((item, index) => {
                const user =
                  usersData.find(
                    (u) => String(u.id) === String(item.created_by),
                  ) || {};
                let org = {};
                if (Array.isArray(orgsData)) {
                  org =
                    orgsData.find((o) => String(o.id) === String(item.orgId)) ||
                    {};
                } else if (
                  orgsData.id &&
                  String(orgsData.id) === String(item.orgId)
                ) {
                  org = orgsData;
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
                  id: item.id || `temp-${index}`,
                  date: item.date || new Date().toISOString(),
                  user_id: String(item.created_by),
                  user_name:
                    user.name || user.username || `User #${item.created_by}`,
                  user_avatar: user.avatar || user.image || "",
                  user_role: userRoleData ? userRoleData.role : "Member",
                  org_name: org.name || `Org #${item.orgId}`,
                  group_name: group.title || `Group #${item.groupId}`,
                  group_id: item.groupId,
                  tasks: item.tasks || [],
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

  // LOGIKA FILTER
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const itemDate = new Date(item.date);
      const matchesSearch =
        (item.user_name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (item.group_name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      let matchesGroup = true;
      if (selectedGroupId !== "all") {
        const membersInSelectedGroup = groupMembersMap[selectedGroupId];
        if (membersInSelectedGroup) {
          matchesGroup = membersInSelectedGroup.has(item.user_id);
        } else {
          matchesGroup = false;
        }
      }

      const matchesStartDate =
        !startDate ||
        isAfter(itemDate, startOfDay(startDate)) ||
        isSameDay(itemDate, startDate);
      const matchesEndDate =
        !endDate ||
        isBefore(itemDate, endOfDay(endDate)) ||
        isSameDay(itemDate, endDate);

      return (
        matchesSearch && matchesGroup && matchesStartDate && matchesEndDate
      );
    });
  }, [
    searchTerm,
    selectedGroupId,
    startDate,
    endDate,
    reports,
    groupMembersMap,
  ]);

  // LOGIKA SYNC TANGGAL
  const handleStartDateSelect = (date) => {
    if (!date) return;
    setStartDate(date);
    // Jika tanggal selesai lebih kecil dari tanggal mulai baru, samakan
    if (isBefore(endDate, date)) {
      setEndDate(date);
    }
    // Jika jaraknya lebih dari 30 hari, paksa tanggal selesai ke max 30 hari
    if (differenceInDays(endDate, date) > 30) {
      setEndDate(addDays(date, 30));
    }
  };

  const handleEndDateSelect = (date) => {
    if (!date) return;
    setEndDate(date);
  };

  const handleAddNew = () => {
    setSelectedReportForEdit(null); // Mode Tambah
    setIsEditFormOpen(true);
  };

  const handleSaveReportAction = async (entries) => {
    console.log("Saving...", entries);
    setIsEditFormOpen(false);
  };

  const handleDeleteReport = async (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    setIsDialogOpen(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6">
      {/* HEADER & FILTERS */}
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

          <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
            <SelectTrigger className="w-[180px] h-9 text-sm bg-white">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Group" />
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

          {/* Date Picker */}
          <div className="flex items-center rounded-md border border-slate-200 bg-white shadow-sm h-9">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-sm font-normal hover:bg-transparent"
                >
                  <span className={!startDate ? "text-slate-500" : ""}>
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
                  className="h-9 px-3 text-sm font-normal hover:bg-transparent"
                >
                  <span className={!endDate ? "text-slate-500" : ""}>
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
                  onSelect={handleEndDateSelect}
                  initialFocus
                  // Nonaktifkan tanggal sebelum StartDate dan setelah 30 hari dari StartDate
                  disabled={[
                    { before: startDate },
                    { after: addDays(startDate, 30) },
                  ]}
                />
              </PopoverContent>
            </Popover>
          </div>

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

      {/* TABLE */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[140px] font-medium text-slate-500">
                Tanggal
              </TableHead>
              <TableHead className="w-[180px] font-medium text-slate-500">
                User
              </TableHead>

              <TableHead className="font-medium text-slate-500">
                Group
              </TableHead>
              <TableHead className="w-[100px] text-center font-medium text-slate-500">
                Verify Industri
              </TableHead>
              <TableHead className="w-[100px] text-center font-medium text-slate-500">
                Ver Pendidikan
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.length > 0 ? (
              filteredReports.map((item, index) => (
                <TableRow
                  key={item.id || index}
                  onClick={() => {
                    setSelectedReport(item);
                    setIsDialogOpen(true);
                  }}
                  className="cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <TableCell>
                    <span className="text-sm text-slate-600 font-medium">
                      {format(new Date(item.date), "dd MMM yyyy", {
                        locale: idLocale,
                      })}
                    </span>
                  </TableCell>
                  <TableCell className="py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 border border-slate-200">
                        <AvatarImage
                          src={item.user_avatar}
                          className="object-cover"
                        />
                        <AvatarFallback className="text-[10px] bg-slate-100 text-slate-600">
                          {item.user_name
                            ? item.user_name.substring(0, 2).toUpperCase()
                            : "UN"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm text-slate-900 leading-none mb-1">
                          {item.user_name}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="text-sm text-slate-900 font-medium truncate max-w-[150px] block">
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
                      <CheckCircle2 className="mx-auto h-4 w-4 text-blue-500" />
                    ) : (
                      <div className="mx-auto h-1.5 w-1.5 rounded-full bg-slate-200" />
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <p className="text-sm text-slate-500">
                    Tidak ada data laporan ditemukan.
                  </p>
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
          setIsDialogOpen(false); // Tutup Detail
          setIsEditFormOpen(true); // Buka Form Edit
        }}
        onVerify={(id) => {
          // Logic verifikasi untuk admin jika diperlukan
          console.log("Verifying ID:", id);
        }}
        userRole="member" // Kirim role
        orgStatus="industry" // Kirim status
        canDelete={canDelete}
        locale={locale}
        orgGroups={orgGroups}
      />
      <EditFormDialog
        isOpen={isEditFormOpen}
        onOpenChange={setIsEditFormOpen}
        editData={selectedReportForEdit}
        onSave={handleSaveReportAction}
        locale={locale}
        orgGroups={orgGroups}
      />
    </div>
  );
}
