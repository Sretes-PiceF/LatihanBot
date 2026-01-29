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
import ReportDialog from "@/components/page/logbook/report-dialog";

export default function MemberEducation({ locale, orgId, canDelete = false }) {
  // State Filter (Input Sementara)
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrgId, setSelectedOrgId] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // State Filter (Yang Diterapkan)
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    orgId: "all",
    start: null,
    end: null,
  });

  // State Data
  const [reports, setReports] = useState([]);
  const [orgGroups, setOrgGroups] = useState([]);
  const [allOrgs, setAllOrgs] = useState([]);
  const [groupMembersMap, setGroupMembersMap] = useState({});

  // State Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  // Validasi: Jarak tanggal maksimal 30 hari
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

        setOrgGroups(groupsData);

        // Ambil session user dari localStorage
        const sessionUserStr = localStorage.getItem("session_user");
        const sessionUser = sessionUserStr ? JSON.parse(sessionUserStr) : null;
        const currentUserId = sessionUser?.id;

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
                  id: item.id || `temp-${index}`,
                  date: item.date || new Date().toISOString(),
                  user_id: String(item.created_by),
                  user_name:
                    user.name || user.username || `User #${item.created_by}`,
                  user_avatar: user.avatar || user.image || "",
                  user_role: userRoleData ? userRoleData.role : "Member",
                  org_name: orgDetail.name || `Org #${item.orgId}`,
                  org_id: item.orgId,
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

        // Filter Dropdown Organisasi berdasarkan reports & session user
        const userOrgIds = Array.isArray(rolesData)
          ? rolesData
              .filter((r) => String(r.userId) === String(currentUserId))
              .map((r) => String(r.organizationId))
          : [];
        const orgIdsInReports = new Set(
          normalizedData.map((item) => String(item.org_id)),
        );

        const dropdownOrgs = (
          Array.isArray(orgsData) ? orgsData : [orgsData]
        ).filter(
          (o) =>
            userOrgIds.includes(String(o.id)) &&
            orgIdsInReports.has(String(o.id)),
        );

        setAllOrgs(dropdownOrgs);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    if (orgId) fetchAllData();
  }, [locale, orgId]);

  const handleApplyFilters = () => {
    if (!isFilterValid) return;
    setAppliedFilters({
      search: searchTerm,
      orgId: selectedOrgId,
      start: startDate,
      end: endDate,
    });
  };

  const filteredReports = useMemo(() => {
    if (!appliedFilters.start || !appliedFilters.end) return [];
    return reports.filter((item) => {
      const itemDate = new Date(item.date);
      const matchesSearch =
        (item.user_name || "")
          .toLowerCase()
          .includes(appliedFilters.search.toLowerCase()) ||
        (item.org_name || "")
          .toLowerCase()
          .includes(appliedFilters.search.toLowerCase());
      const matchesOrg =
        appliedFilters.orgId === "all" ||
        String(item.org_id) === String(appliedFilters.orgId);
      const matchesStartDate =
        isAfter(itemDate, startOfDay(appliedFilters.start)) ||
        isSameDay(itemDate, appliedFilters.start);
      const matchesEndDate =
        isBefore(itemDate, endOfDay(appliedFilters.end)) ||
        isSameDay(itemDate, appliedFilters.end);
      return matchesSearch && matchesOrg && matchesStartDate && matchesEndDate;
    });
  }, [reports, appliedFilters]);

  const handleStartDateSelect = (date) => {
    setStartDate(date);
    if (date && !endDate) setEndDate(date);
  };

  const handleDeleteReport = async (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    setIsDialogOpen(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6 text-slate-900">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 underline decoration-orange-500 decoration-2 underline-offset-4">
            LogBook
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Organisasi Filter - Diperlebar w-[200px] agar tidak kepotong */}
          <Select value={selectedOrgId} onValueChange={setSelectedOrgId}>
            <SelectTrigger className="w-[200px] h-9 text-sm bg-white border-orange-200 focus:ring-orange-500">
              <Building2 className="mr-2 h-3.5 w-3.5 text-orange-500" />
              <SelectValue placeholder="Pilih Industri" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Industri</SelectItem>
              {allOrgs.map((o) => (
                <SelectItem key={o.id} value={String(o.id)}>
                  {o.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Date Picker - Diperlebar agar teks tanggal tidak kepotong */}
          <div className="flex items-center rounded-md border border-orange-200 bg-white shadow-sm h-9">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-sm font-normal hover:bg-orange-50 min-w-[110px]"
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
                  onSelect={handleStartDateSelect}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <div className="h-4 w-[1px] bg-orange-200"></div>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-sm font-normal hover:bg-orange-50 min-w-[110px]"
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
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button
            onClick={handleApplyFilters}
            disabled={!isFilterValid}
            className="h-9 px-4 text-sm bg-orange-600 text-white hover:bg-orange-700 disabled:opacity-50 shadow-sm"
          >
            Terapkan
          </Button>

          {(appliedFilters.start || selectedOrgId !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedOrgId("all");
                setSearchTerm("");
                setStartDate(null);
                setEndDate(null);
                setAppliedFilters({
                  search: "",
                  orgId: "all",
                  start: null,
                  end: null,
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
          <AlertCircle className="h-3.5 w-3.5" />
          Maksimal jarak tanggal adalah 30 hari.
        </div>
      )}

      {/* TABLE */}
      <div className="rounded-xl border border-orange-200 bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-orange-50/50">
            <TableRow className="hover:bg-transparent border-orange-100 text-orange-950">
              <TableHead className="w-[140px] font-semibold text-orange-900">
                Tanggal
              </TableHead>
              <TableHead className="w-[180px] font-semibold text-orange-900">
                User
              </TableHead>
              <TableHead className="w-[160px] font-semibold text-orange-900">
                Industri
              </TableHead>
              <TableHead className="font-semibold text-orange-900">
                Project
              </TableHead>
              <TableHead className="w-[100px] text-center font-semibold text-orange-900">
                Verify Industri
              </TableHead>
              <TableHead className="w-[100px] text-center font-semibold text-orange-900">
                Verify Pendidikan
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appliedFilters.start && appliedFilters.end ? (
              filteredReports.length > 0 ? (
                filteredReports.map((item, index) => (
                  <TableRow
                    key={item.id || index}
                    onClick={() => {
                      setSelectedReport(item);
                      setIsDialogOpen(true);
                    }}
                    className="cursor-pointer hover:bg-orange-50/30 transition-colors border-orange-50"
                  >
                    <TableCell>
                      <span className="text-sm text-slate-600 font-medium whitespace-nowrap">
                        {format(new Date(item.date), "dd MMM yyyy", {
                          locale: idLocale,
                        })}
                      </span>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 border border-orange-100 shadow-sm">
                          <AvatarImage
                            src={item.user_avatar}
                            className="object-cover"
                          />
                          <AvatarFallback className="text-[10px] bg-orange-50 text-orange-600 font-bold">
                            {item.user_name
                              ? item.user_name.substring(0, 2).toUpperCase()
                              : "UN"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium text-sm text-slate-900 leading-tight">
                            {item.user_name}
                          </span>
                          <span className="text-[10px] text-orange-500 font-medium">
                            {item.user_role}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-500">
                        {item.org_name}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-black font-medium">
                        {item.group_name}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      {item.ver1 ? (
                        <CheckCircle2 className="mx-auto h-4 w-4 text-emerald-500" />
                      ) : (
                        <div className="mx-auto h-1.5 w-1.5 rounded-full bg-orange-100" />
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {item.ver2 ? (
                        <CheckCircle2 className="mx-auto h-4 w-4 text-blue-500" />
                      ) : (
                        <div className="mx-auto h-1.5 w-1.5 rounded-full bg-orange-100" />
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-sm text-slate-500 italic"
                  >
                    Tidak ada data ditemukan.
                  </TableCell>
                </TableRow>
              )
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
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

      <ReportDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editData={selectedReport}
        canDelete={canDelete}
        onDelete={handleDeleteReport}
        locale={locale}
        orgGroups={orgGroups}
      />
    </div>
  );
}

// === DIALOG COMPONENT ===
