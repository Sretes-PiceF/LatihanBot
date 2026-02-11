"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import {
  RotateCcw,
  CheckCircle2,
  Filter,
  Loader2,
  Search,
  FolderKanban,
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

// Import Dialogs & Pagination
import EditFormDialog from "./editreports";
import ReportDialog from "./report-dialog";
import CustomPagination from "@/components/pagination";

export default function AdminIndustry({ locale, orgId, canDelete = false }) {
  const today = startOfDay(new Date());
  const isFirstLoad = useRef(true);

  // --- STATE FILTER ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [selectedProjectId, setSelectedProjectId] = useState("all");
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);

  // --- STATE PAGINATION ---
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit] = useState(10);

  // --- CACHE & REFS ---
  const dataCache = useRef({});
  const lastFilterKey = useRef("");

  // --- DATA STATES ---
  const [metaData, setMetaData] = useState({
    users: [],
    groups: [],
    roles: [],
    projects: [],
  });
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // --- DIALOG STATES ---
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // --- LOGIKA HANDLERS TANGGAL ---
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
    if (isSameMonth(start, end) && isSameYear(start, end)) {
      return `${format(start, "dd")} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
    }
    return `${format(start, "dd MMM yyyy", { locale: idLocale })} - ${format(end, "dd MMM yyyy", { locale: idLocale })}`;
  };

  // 1. Fetch Metadata (Groups, Users, Projects)
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [groupsRes, usersRes, rolesRes, projectsRes] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/users`),
          fetch(`/${locale}/api/roles`),
          fetch(`/${locale}/api/project?orgId=${orgId}`),
        ]);

        const groupsData = groupsRes.ok
          ? (await groupsRes.json()).data || []
          : [];
        const usersData = usersRes.ok ? (await usersRes.json()).data || [] : [];
        const rolesData = rolesRes.ok ? await rolesRes.json() : [];
        const projectsData = projectsRes.ok
          ? (await projectsRes.json()).data || []
          : [];

        const filteredGroups = groupsData.filter(
          (g) => String(g.organizationId) === String(orgId),
        );

        setMetaData({
          users: usersData,
          groups: filteredGroups,
          roles: rolesData,
          projects: projectsData,
        });

        // PINDAHKAN INI KE LUAR IF (agar selalu false setelah fetch selesai)
        isFirstLoad.current = false;

        if (filteredGroups.length > 0) {
          setSelectedGroupId("all"); // atau default lainnya
        }
      } catch (err) {
        console.error("Metadata error:", err);
        isFirstLoad.current = false; // Tetap set false agar tidak stuck
      }
    };
    if (orgId) fetchMetadata();
  }, [locale, orgId]);

  // 2. Main Fetch Function with Pagination & Cache
  const fetchReports = useCallback(
    async (targetPage = 1, isPaginationClick = false, currentLimit = limit) => {
      if (!orgId || metaData.users.length === 0) return;

      // Create unique key for caching based on filters
      const filterKey = JSON.stringify({
        orgId,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        projectId: selectedProjectId,
        groupId: selectedGroupId,
        limit: currentLimit,
      });

      // If filters change, clear cache and reset to page 1
      if (filterKey !== lastFilterKey.current) {
        if (!isPaginationClick) targetPage = 1;
        dataCache.current = {};
        lastFilterKey.current = filterKey;
      }

      // Check Cache
      if (dataCache.current[targetPage]) {
        const cached = dataCache.current[targetPage];
        setReports(cached.data);
        setTotalPages(cached.totalPages);
        setTotalItems(cached.totalItems);
        setCurrentPage(targetPage);
        return;
      }

      setLoading(true);
      setSelectedIds(new Set());

      try {
        const startParam = startDate.toISOString();
        const endParam = endDate.toISOString();
        const projectQuery =
          selectedProjectId !== "all" ? `&projectId=${selectedProjectId}` : "";
        const groupQuery =
          selectedGroupId !== "all" ? `&groupId=${selectedGroupId}` : "";

        const res = await fetch(
          `/${locale}/api/reports?orgId=${orgId}&startDate=${startParam}&endDate=${endParam}${projectQuery}${groupQuery}&page=${targetPage}&limit=${currentLimit}`,
        );

        const rawResponse = await res.json();

        let reportsData = [];
        let totalPagesData = 1;
        let totalItemsData = 0;

        // Handle both array and object response structures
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
            metaData.users.find(
              (u) => String(u.id) === String(item.created_by),
            ) || {};
          const group =
            metaData.groups.find(
              (g) => String(g.id) === String(item.groupId),
            ) || {};
          const project =
            metaData.projects.find(
              (p) => String(p.id) === String(item.projectId),
            ) || {};
          const userRoleData = metaData.roles.find(
            (r) =>
              String(r.userId) === String(item.created_by) &&
              String(r.organizationId) === String(orgId),
          );

          return {
            ...item,
            id: item.id || `temp-${index}`,
            user_name: user.name || user.username || `User #${item.created_by}`,
            user_avatar: user.avatar || user.image || "",
            user_role: userRoleData ? userRoleData.role : "Member",
            group_name: group.title || `Group #${item.groupId}`,
            group_id: item.groupId,
            project_name: project.nama_project || project.title || "N/A",
            project_id: item.projectId,
          };
        });

        // Save to cache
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
        console.error("Reports fetch error:", err);
      } finally {
        setLoading(false);
      }
    },
    [
      locale,
      orgId,
      startDate,
      endDate,
      selectedProjectId,
      selectedGroupId,
      metaData,
      limit,
    ],
  );

  // Initial Auto-Apply
  useEffect(() => {
    if (orgId && metaData.users.length > 0 && isFirstLoad.current === false) {
      fetchReports(1, false, limit);
    }
  }, [orgId, metaData.users.length, limit]);

  // Pagination Handlers
  const handlePageChange = (page) => {
    fetchReports(page, true, limit);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    fetchReports(1, false, newLimit);
  };

  // Client-side search filtering on current page data
  const filteredReports = useMemo(() => {
    if (!searchTerm) return reports;
    return reports.filter((item) =>
      (item.user_name || "").toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm, reports]);

  const pendingReports = useMemo(
    () => filteredReports.filter((r) => !r.ver1),
    [filteredReports],
  );

  const isAllSelected =
    pendingReports.length > 0 &&
    pendingReports.every((r) => selectedIds.has(r.id));

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(new Set(pendingReports.map((r) => r.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleBulkVerify = async () => {
    setIsVerifying(true);
    // Logic verifikasi di sini (misal hit API)
    await new Promise((r) => setTimeout(r, 800));
    setReports((prev) =>
      prev.map((r) => (selectedIds.has(r.id) ? { ...r, ver1: true } : r)),
    );
    // Bersihkan cache agar data terbaru ter-fetch nantinya
    dataCache.current = {};
    setSelectedIds(new Set());
    setIsVerifying(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 space-y-6 text-left">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-900">LogBook Admin</h2>

        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.size > 0 && (
            <Button
              onClick={handleBulkVerify}
              disabled={isVerifying}
              className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm"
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
            value={selectedProjectId}
            onValueChange={setSelectedProjectId}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm bg-white border-slate-200">
              <FolderKanban className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Semua Project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Project</SelectItem>
              {metaData.projects.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>
                  {p.nama_project || p.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
            <SelectTrigger className="w-[160px] h-9 text-sm bg-white border-slate-200">
              <Filter className="mr-2 h-3.5 w-3.5 text-slate-500" />
              <SelectValue placeholder="Pilih Group" />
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
            onClick={() => fetchReports(1, false, limit)}
            size="sm"
            className="h-9 bg-orange-600 hover:bg-orange-700 text-white"
          >
            Tampilkan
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
              <TableHead className="w-[160px]">Member</TableHead>
              <TableHead className="w-[160px]">Project</TableHead>
              <TableHead>Group</TableHead>
              <TableHead className="w-[100px] text-center">Industri</TableHead>
              <TableHead className="w-[100px] text-center">
                Pendidikan
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.length > 0 ? (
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
                      checked={item.ver1 || selectedIds.has(item.id)}
                      disabled={item.ver1}
                      onChange={(e) => {
                        const next = new Set(selectedIds);
                        if (e.target.checked) next.add(item.id);
                        else next.delete(item.id);
                        setSelectedIds(next);
                      }}
                      className={`h-4 w-4 rounded border-slate-300 ${
                        item.ver1
                          ? "accent-slate-400 cursor-not-allowed"
                          : "accent-orange-600 cursor-pointer"
                      }`}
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
                  <TableCell className="text-sm text-slate-900 font-medium">
                    {item.project_name}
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
                  {loading
                    ? "Memuat data..."
                    : "Tidak ada data laporan ditemukan."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION COMPONENT */}
      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        limit={limit}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange}
        loading={loading}
      />

      <ReportDialog
        isOpen={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        editData={selectedReport}
        onEdit={() => {
          setIsDetailOpen(false);
          setIsEditOpen(true);
        }}
        onVerify={() => {
          setIsDetailOpen(false);
          dataCache.current = {}; // Reset cache
          fetchReports(currentPage, true, limit);
        }}
      />
      <EditFormDialog
        isOpen={isEditOpen}
        onOpenChange={setIsEditOpen}
        editData={selectedReport}
        onSave={() => {
          setIsEditOpen(false);
          dataCache.current = {}; // Reset cache
          fetchReports(currentPage, true, limit);
        }}
        canDelete={canDelete}
        onDelete={() => {
          setIsEditOpen(false);
          dataCache.current = {}; // Reset cache
          fetchReports(currentPage, true, limit);
        }}
        locale={locale}
        orgGroups={metaData.groups}
      />
    </div>
  );
}
