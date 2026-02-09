"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import {
  CheckCircle2,
  Filter,
  Loader2,
  Search,
  Building2,
  Users,
} from "lucide-react";
import {
  format,
  startOfDay,
  addDays,
  subDays,
  isSameDay,
  isSameMonth,
  isSameYear,
  differenceInDays,
} from "date-fns";
import { id as idLocale } from "date-fns/locale";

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
import EditFormDialog from "./editreports";
import ReportDialog from "./report-dialog";

export default function AdminEducation({ locale, orgId, canDelete = false }) {
  const today = startOfDay(new Date());
  const isFirstLoad = useRef(true);

  // --- STATE FILTER (UI ONLY) ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [selectedIndustryId, setSelectedIndustryId] = useState("all");
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);

  // --- STATE DATA ---
  const [metaData, setMetaData] = useState({
    users: [],
    groups: [],
    allGroups: [],
    roles: [],
    joinedGroups: [],
    orgs: [],
  });
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [hasFetched, setHasFetched] = useState(false);

  // --- STATE DIALOG ---
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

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

  // --- 1. FETCH METADATA ---
  useEffect(() => {
    const fetchMetadata = async () => {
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

        const filteredGroups = groupsData.filter(
          (g) => String(g.organizationId) === String(orgId),
        );

        setMetaData({
          users: usersData,
          groups: filteredGroups,
          allGroups: groupsData,
          orgs: orgsData,
          roles: rolesData,
          joinedGroups: joinedData,
        });

        if (isFirstLoad.current && filteredGroups.length > 0) {
          setSelectedGroupId(String(filteredGroups[0].id));
        }
      } catch (err) {
        console.error("Metadata fetch error:", err);
      }
    };
    if (orgId) fetchMetadata();
  }, [locale, orgId]);

  // --- 2. LOGIKA MEMBER SEKOLAH ---
  const schoolMemberIds = useMemo(() => {
    const schoolGroupIds = metaData.groups.map((g) => String(g.id));
    return metaData.joinedGroups
      .filter((jg) =>
        schoolGroupIds.includes(String(jg.groupId || jg.group_id)),
      )
      .map((jg) => String(jg.userId || jg.user_id));
  }, [metaData.groups, metaData.joinedGroups]);

  // --- 3. FETCH REPORTS (UTAMA - REQUEST DATA) ---
  const fetchReports = useCallback(async () => {
    if (!orgId) return;
    if (schoolMemberIds.length === 0) return;

    setLoading(true);
    setHasFetched(true);
    setSelectedIds(new Set());
    try {
      const startParam = startDate.toISOString();
      const endParam = endDate.toISOString();

      const res = await fetch(
        `/${locale}/api/reports?startDate=${startParam}&endDate=${endParam}`,
      );
      const rawReports = await res.json();

      const normalized = Array.isArray(rawReports)
        ? rawReports
            .filter((item) => schoolMemberIds.includes(String(item.created_by)))
            .map((item, index) => {
              const user =
                metaData.users.find(
                  (u) => String(u.id) === String(item.created_by),
                ) || {};
              const orgDetail =
                (Array.isArray(metaData.orgs)
                  ? metaData.orgs
                  : [metaData.orgs]
                ).find((o) => String(o.id) === String(item.orgId)) || {};

              const schoolGroupIds = metaData.groups.map((g) => String(g.id));
              const userSchoolGroupLink = metaData.joinedGroups.find(
                (jg) =>
                  String(jg.userId || jg.user_id) === String(item.created_by) &&
                  schoolGroupIds.includes(String(jg.groupId || jg.group_id)),
              );

              const studentGroupInSchool = metaData.groups.find(
                (g) =>
                  String(g.id) ===
                  String(
                    userSchoolGroupLink?.groupId ||
                      userSchoolGroupLink?.group_id,
                  ),
              );

              return {
                ...item,
                id: item.id || `temp-${index}`,
                user_name:
                  user.name || user.username || `User #${item.created_by}`,
                user_avatar: user.avatar || user.image || "",
                group_name: studentGroupInSchool?.title || "N/A",
                group_id: studentGroupInSchool?.id || null,
                org_name: orgDetail.name || `Industri #${item.orgId}`,
                org_id: item.orgId,
              };
            })
        : [];
      setReports(normalized);
    } catch (err) {
      console.error("Reports fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate, locale, orgId, schoolMemberIds, metaData]);

  // --- AUTO-FETCH SAAT HALAMAN DIBUKA ---
  useEffect(() => {
    if (orgId && schoolMemberIds.length > 0 && isFirstLoad.current) {
      fetchReports();
      isFirstLoad.current = false;
    }
  }, [orgId, schoolMemberIds.length, fetchReports]);

  // --- 4. DATA INDUSTRI UNTUK DROPDOWN ---
  const industryListForFilter = useMemo(() => {
    const validStatuses = ["industry", "industri"];
    return (metaData.orgs || []).filter((org) =>
      validStatuses.includes(String(org.status || "").toLowerCase()),
    );
  }, [metaData.orgs]);

  // --- 5. FILTER LOCAL (Hanya Search, Group, dan Industry) ---
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const matchesSearch = (item.user_name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesGroup =
        selectedGroupId === "all" ||
        String(item.group_id) === String(selectedGroupId);
      const matchesIndustry =
        selectedIndustryId === "all" ||
        String(item.org_id) === String(selectedIndustryId);
      return matchesSearch && matchesGroup && matchesIndustry;
    });
  }, [searchTerm, selectedGroupId, selectedIndustryId, reports]);

  const handleSelectAll = (checked) => {
    if (checked) {
      const pending = filteredReports.filter((r) => !r.ver2);
      setSelectedIds(new Set(pending.map((r) => r.id)));
    } else setSelectedIds(new Set());
  };

  const isAllSelected = useMemo(() => {
    const pending = filteredReports.filter((r) => !r.ver2);
    return pending.length > 0 && pending.every((r) => selectedIds.has(r.id));
  }, [filteredReports, selectedIds]);

  const handleBulkVerify = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setReports((prev) =>
      prev.map((r) => (selectedIds.has(r.id) ? { ...r, ver2: true } : r)),
    );
    setSelectedIds(new Set());
    setLoading(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6 text-left">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-900">LogBook Pendidikan</h2>
        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.size > 0 && (
            <Button
              onClick={handleBulkVerify}
              disabled={loading}
              className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm"
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="mr-2 h-4 w-4" />
              )}
              Verifikasi ({selectedIds.size})
            </Button>
          )}
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari member..."
              className="pl-9 h-9 w-[160px] rounded-md border border-slate-200 bg-white text-sm outline-none focus:ring-1 focus:ring-orange-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Select
            value={selectedIndustryId}
            onValueChange={setSelectedIndustryId}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm bg-white border-slate-200">
              <Building2 className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Industri" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Industri</SelectItem>
              {industryListForFilter.map((ind) => (
                <SelectItem key={ind.id} value={String(ind.id)}>
                  {ind.name || ind.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
            <SelectTrigger className="w-[160px] h-9 text-sm bg-white border-slate-200">
              <Users className="mr-2 h-3.5 w-3.5 text-slate-500" />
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

          <div className="flex items-center rounded-md border border-slate-200 bg-white shadow-sm h-9 overflow-hidden">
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
                  onSelect={handleStartDateSelect}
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
                  onSelect={handleEndDateSelect}
                  disabled={[
                    { before: startDate },
                    { after: addDays(startDate, 30) },
                  ]}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button
            onClick={fetchReports}
            size="sm"
            className="h-9 bg-orange-600 hover:bg-orange-700 text-white shadow-sm"
          >
            Terapkan
          </Button>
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
              <TableHead className="w-[50px] text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="accent-orange-600 h-4 w-4 rounded border-slate-300 cursor-pointer"
                />
              </TableHead>
              <TableHead className="w-[180px]">Tanggal</TableHead>
              <TableHead className="w-[180px]">Member</TableHead>
              <TableHead className="w-[180px]">Industri</TableHead>
              <TableHead>Group</TableHead>
              <TableHead className="w-[100px] text-center">Industri</TableHead>
              <TableHead className="w-[100px] text-center">
                Pendidikan
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!hasFetched ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-slate-500"
                >
                  Klik <strong>Terapkan</strong> untuk memuat data laporan.
                </TableCell>
              </TableRow>
            ) : filteredReports.length > 0 ? (
              filteredReports.map((item) => (
                <TableRow
                  key={item.id}
                  className="cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => {
                    setSelectedReport(item);
                    setIsDetailOpen(true);
                  }}
                >
                  <TableCell
                    className="text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={item.ver2 || selectedIds.has(item.id)}
                      disabled={item.ver2}
                      onChange={(e) => {
                        const next = new Set(selectedIds);
                        if (e.target.checked) next.add(item.id);
                        else next.delete(item.id);
                        setSelectedIds(next);
                      }}
                      className={`h-4 w-4 rounded border-slate-300 ${item.ver2 ? "accent-slate-400 cursor-not-allowed" : "accent-orange-600 cursor-pointer"}`}
                    />
                  </TableCell>
                  <TableCell className="text-sm text-slate-600 font-medium whitespace-nowrap">
                    {formatDateRange(item.startDate, item.endDate)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 text-[10px]">
                        <AvatarImage
                          src={item.user_avatar}
                          className="object-cover"
                        />
                        <AvatarFallback>
                          {item.user_name.substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm text-slate-900 truncate max-w-[100px]">
                        {item.user_name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      <span className="truncate max-w-[120px]">
                        {item.org_name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600 font-medium">
                    {item.group_name}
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
                  colSpan={7}
                  className="h-32 text-center text-slate-500"
                >
                  Tidak ada data laporan ditemukan.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ReportDialog
        isOpen={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        editData={selectedReport}
        userRole="admin"
        orgStatus="education"
        onEdit={() => {
          setIsDetailOpen(false);
          setIsEditOpen(true);
        }}
        onVerify={() => {
          setIsDetailOpen(false);
          fetchReports();
        }}
        locale={locale}
        orgGroups={metaData.allGroups}
      />
      <EditFormDialog
        isOpen={isEditOpen}
        onOpenChange={setIsEditOpen}
        editData={selectedReport}
        onSave={() => {
          setIsEditOpen(false);
          fetchReports();
        }}
        canDelete={canDelete}
        locale={locale}
        orgGroups={metaData.allGroups}
      />
    </div>
  );
}
