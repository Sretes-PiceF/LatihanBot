"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  Calendar as CalendarIcon,
  Search,
  RotateCcw,
  CheckCircle2,
  Plus,
  Filter,
  Loader2,
  Play,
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
import ReportDialog from "@/components/page/logbook/report-dialog";

export default function MemberEducation({
  locale,
  orgId,
  userId,
  canDelete = false,
}) {
  const today = startOfDay(new Date());

  const [selectedOrgId, setSelectedOrgId] = useState("all");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  const [appliedFilters, setAppliedFilters] = useState({
    orgId: "all",
    startDate: today,
    endDate: today,
  });

  const [metaData, setMetaData] = useState({
    users: [],
    groups: [],
    orgs: [],
    roles: [],
  });

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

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
    return `${format(start, "dd MMM yyyy", { locale: idLocale })} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
  };

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [groupsRes, usersRes, orgsRes, rolesRes] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/organization`),
          fetch(`/${locale}/api/roles`),
        ]);

        const groupsData = groupsRes.ok ? await groupsRes.json() : [];
        const usersData = usersRes.ok ? (await usersRes.json()).data || [] : [];
        const orgsData = orgsRes.ok ? await orgsRes.json() : [];
        const rolesData = rolesRes.ok ? await rolesRes.json() : [];

        setMetaData({
          users: usersData,
          groups: groupsData,
          orgs: orgsData,
          roles: rolesData,
        });
      } catch (err) {
        console.error("Metadata fetch error:", err);
      }
    };
    if (orgId) fetchMetadata();
  }, [locale, orgId]);

  const fetchReports = useCallback(async () => {
    if (!orgId) return;
    setLoading(true);
    try {
      const startParam = appliedFilters.startDate.toISOString();
      const endParam = appliedFilters.endDate.toISOString();

      const res = await fetch(
        `/${locale}/api/reports?userId=${userId}&startDate=${startParam}&endDate=${endParam}`,
      );
      const rawReports = await res.json();

      const normalized = Array.isArray(rawReports)
        ? rawReports.map((item, index) => {
            const user =
              metaData.users.find(
                (u) => String(u.id) === String(item.created_by),
              ) || {};
            const group =
              metaData.groups.find(
                (g) => String(g.id) === String(item.groupId),
              ) || {};
            const orgDetail =
              (Array.isArray(metaData.orgs)
                ? metaData.orgs
                : [metaData.orgs]
              ).find((o) => String(o.id) === String(item.orgId)) || {};

            return {
              ...item,
              id: item.id || `temp-${index}`,
              user_name:
                user.name || user.username || `User #${item.created_by}`,
              user_avatar: user.avatar || user.image || "",
              group_name: group.title || `Group #${item.groupId}`,
              org_name: orgDetail.name || `Industri #${item.orgId}`,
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
    userId,
    appliedFilters,
    metaData.users,
    metaData.groups,
    metaData.orgs,
  ]);

  useEffect(() => {
    if (orgId && metaData.users.length > 0) {
      fetchReports();
    }
  }, [fetchReports, orgId, metaData.users.length]);

  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      return (
        appliedFilters.orgId === "all" ||
        String(item.orgId) === String(appliedFilters.orgId)
      );
    });
  }, [appliedFilters.orgId, reports]);

  const handleStartDateSelect = (date) => {
    if (!date) return;
    setStartDate(date);
    if (differenceInDays(endDate, date) < 0) setEndDate(date);
    if (differenceInDays(endDate, date) > 30) setEndDate(addDays(date, 30));
  };

  const handleApply = () => {
    setAppliedFilters({
      orgId: selectedOrgId,
      startDate: startDate,
      endDate: endDate,
    });
  };

  const handleDeleteReport = async (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    setIsDialogOpen(false);
  };

  const uniqueOrgs = useMemo(() => {
    const ids = [...new Set(reports.map((r) => String(r.orgId)))];
    return metaData.orgs.filter((o) => ids.includes(String(o.id)));
  }, [reports, metaData.orgs]);

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            LogBook Pendidikan
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select value={selectedOrgId} onValueChange={setSelectedOrgId}>
            <SelectTrigger className="w-[180px] h-9 text-sm bg-white border-slate-200">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Industri" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Industri</SelectItem>
              {uniqueOrgs.map((o) => (
                <SelectItem key={o.id} value={String(o.id)}>
                  {o.name}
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
            <div className="h-4 w-[1px] bg-slate-200"></div>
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
                  onSelect={setEndDate}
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
            onClick={handleApply}
            size="sm"
            className="h-9 bg-orange-600 hover:bg-orange-700 text-white shadow-sm"
          >
            Terapkan
          </Button>

          {(appliedFilters.orgId !== "all" ||
            !isSameDay(appliedFilters.startDate, today)) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedOrgId("all");
                setStartDate(today);
                setEndDate(today);
                setAppliedFilters({
                  orgId: "all",
                  startDate: today,
                  endDate: today,
                });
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
              <TableHead className="w-[180px]">Tanggal</TableHead>
              <TableHead className="w-[180px]">Member</TableHead>
              <TableHead className="w-[180px]">Industri</TableHead>
              <TableHead>Group</TableHead>
              <TableHead className="w-[100px] text-center">
                Verify Industri
              </TableHead>
              <TableHead className="w-[100px] text-center">
                Verify Pendidikan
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
                    <span className="text-sm text-slate-600">
                      {item.org_name}
                    </span>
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
                  colSpan={6}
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
        userRole="member"
        orgStatus="education"
        locale={locale}
        orgGroups={metaData.groups}
      />
    </div>
  );
}
