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
  SlidersHorizontal,
} from "lucide-react";
import {
  format,
  startOfDay,
  addDays,
  subDays,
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Import Dialogs & Pagination
import EditFormDialog from "./editreports";
import ReportDialog from "./report-dialog";
import CustomPagination from "@/components/pagination";
import { useDateFormatter } from "@/utils/formatDate";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AdminEducation({ locale, orgId, canDelete = false }) {
  const today = startOfDay(new Date());
  const isFirstLoad = useRef(true);
  const { formatDateRange } = useDateFormatter();

  // --- STATE FILTER ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [selectedIndustryId, setSelectedIndustryId] = useState("all");
  const [startDate, setStartDate] = useState(subDays(today, 30));
  const [endDate, setEndDate] = useState(today);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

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
    groups: [], // Grup milik orgId ini
    allGroups: [],
    roles: [],
    joinedGroups: [], // Data relasi User <-> Group
    orgs: [],
  });
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [hasFetched, setHasFetched] = useState(false);

  // --- DIALOG STATES ---
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  // --- HANDLERS TANGGAL ---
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

  // 1. FETCH METADATA
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [groupsRes, usersRes, orgsRes, rolesRes, joinedRes] =
          await Promise.all([
            fetch(`/${locale}/api/groups?orgId=${orgId}`),
            fetch(`/${locale}/api/users`),
            fetch(`/${locale}/api/organization`),
            fetch(`/${locale}/api/roles`),
            fetch(`/${locale}/api/groups/joined`),
          ]);

        const getJsonData = async (res) => {
          if (!res.ok) return [];
          const json = await res.json();
          return Array.isArray(json) ? json : json.data || [];
        };

        const groupsData = await getJsonData(groupsRes);
        const usersData = await getJsonData(usersRes);
        const orgsData = await getJsonData(orgsRes);
        const rolesData = await getJsonData(rolesRes);
        const joinedData = await getJsonData(joinedRes);

        setMetaData({
          users: usersData,
          groups: groupsData,
          allGroups: groupsData,
          orgs: orgsData,
          roles: rolesData,
          joinedGroups: joinedData,
        });

        console.log(groupsData);

        isFirstLoad.current = false;
      } catch (err) {
        console.error("Metadata fetch error:", err);
      }
    };
    if (orgId) fetchMetadata();
  }, [locale, orgId]);

  // LOGIKA 1: Ambil semua member sekolah (Base Population)
  const schoolMemberIds = useMemo(() => {
    return metaData.roles
      .filter((r) => String(r.organizationId) === String(orgId))
      .map((r) => String(r.userId));
  }, [metaData.roles, orgId]);

  // 2. MAIN FETCH FUNCTION
  const fetchReports = useCallback(
    async (
      targetPage = 1,
      isPaginationClick = false,
      currentLimit = limit,
      forceRefresh = false,
    ) => {
      if (!orgId || schoolMemberIds.length === 0) return;

      // --- LOGIKA FILTER GROUP YANG DIPERBAIKI ---
      // Daripada mengirim param group ke API reports, kita filter User ID nya
      let targetUserIds = schoolMemberIds;

      if (selectedGroupId !== "all") {
        // 1. Cari user ID yang join ke group yang dipilih
        const usersInSelectedGroup = metaData.joinedGroups
          .filter(
            (jg) =>
              String(jg.groupId || jg.group_id) === String(selectedGroupId),
          )
          .map((jg) => String(jg.userId || jg.user_id));

        // 2. Irisan: Hanya ambil user yang ada di Group TERPILIH DAN merupakan member sekolah
        targetUserIds = schoolMemberIds.filter((id) =>
          usersInSelectedGroup.includes(id),
        );
      }

      // Jika setelah difilter tidak ada user (misal group kosong), jangan fetch
      if (targetUserIds.length === 0 && selectedGroupId !== "all") {
        setReports([]);
        setTotalItems(0);
        setTotalPages(0);
        setHasFetched(true);
        return;
      }

      const filterKey = JSON.stringify({
        orgId,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        industryId: selectedIndustryId,
        targetUserCount: targetUserIds.length, // Key cache berdasarkan jumlah user target
        selectedGroupId, // dan group yang dipilih
        limit: currentLimit,
      });

      if (filterKey !== lastFilterKey.current) {
        if (!isPaginationClick) targetPage = 1;
        dataCache.current = {};
        lastFilterKey.current = filterKey;
      }

      if (dataCache.current[targetPage] && !forceRefresh) {
        const cached = dataCache.current[targetPage];
        setReports(cached.data);
        setTotalPages(cached.totalPages);
        setTotalItems(cached.totalItems);
        setCurrentPage(targetPage);
        return;
      }

      setLoading(true);
      setHasFetched(true);
      setSelectedIds(new Set());

      try {
        const startParam = startDate.toISOString();
        const endParam = endDate.toISOString();

        // Filter API
        const industryQuery =
          selectedIndustryId !== "all" ? `&orgId=${selectedIndustryId}` : "";
        // Kita TIDAK mengirim &groupId=... ke API report, karena kita sudah memfilter userIds nya di atas
        const userFilterQuery = `&userIds=${targetUserIds.join(",")}`;

        const res = await fetch(
          `/${locale}/api/reports?startDate=${startParam}&endDate=${endParam}${industryQuery}${userFilterQuery}&page=${targetPage}&limit=${currentLimit}`,
        );

        const rawResponse = await res.json();
        const rawReports =
          rawResponse.data || (Array.isArray(rawResponse) ? rawResponse : []);
        const meta = rawResponse.meta || {};

        const normalized = rawReports.map((item, index) => {
          const user =
            metaData.users.find(
              (u) => String(u.id) === String(item.created_by),
            ) || {};

          const industryDetail =
            (metaData.orgs || []).find(
              (o) => String(o.id) === String(item.orgId),
            ) || {};

          // --- DEBUGGING BLOCK (Cek Console Browser) ---
          // Kita cek 1 sample saja agar console tidak penuh (index 0)
          if (index === 0) {
            console.log("=== DEBUG REPORT MAPPING ===");
            console.log("Report Creator ID:", item.created_by);
            console.log(
              "Total Joined Groups Data:",
              metaData.joinedGroups.length,
            );
            console.log("Total School Groups Data:", metaData.groups.length);

            // Cek struktur data joinedGroups yang pertama (untuk memastikan nama key)
            if (metaData.joinedGroups.length > 0) {
              console.log(
                "Sample Joined Group Data:",
                metaData.joinedGroups[0],
              );
            }
          }

          // --- LOGIKA TAMPILAN MULTI-GROUP YANG DIPERBAIKI ---

          // 1. Filter Joined Groups
          // Pastikan properti key sesuai (userId / user_id) dan konversi ke String
          const userJoinedData = metaData.joinedGroups.filter((jg) => {
            const jgUserId = String(jg.userId || jg.user_id || "");
            const reportCreatorId = String(item.created_by || "");
            return jgUserId === reportCreatorId;
          });

          // 2. Ambil ID Grupnya
          const userJoinedGroupIds = userJoinedData.map((jg) =>
            String(jg.groupId || jg.group_id || ""),
          );

          if (index === 0) {
            console.log("User Joined Group IDs:", userJoinedGroupIds);
          }

          // 3. Filter agar HANYA grup milik sekolah ini (orgId) yang tampil
          const validGroupsForThisOrg = metaData.groups.filter(
            (schoolGroup) => {
              const schoolGroupId = String(schoolGroup.id);
              return userJoinedGroupIds.includes(schoolGroupId);
            },
          );

          if (index === 0) {
            console.log("Valid Groups (Result):", validGroupsForThisOrg);
            console.log("============================");
          }

          // 4. Ambil Judul
          const groupTitles = validGroupsForThisOrg.map((g) => g.title);

          return {
            ...item,
            id: item.id || `temp-${index}`,
            user_name: user.name || user.username || `User #${item.created_by}`,
            user_avatar: user.avatar || user.image || "",
            group_name: groupTitles.length > 0 ? groupTitles.join(", ") : "N/A",
            group_list: groupTitles,
            org_name: industryDetail.name || `Industri #${item.orgId}`,
            org_id: item.orgId,
          };
        });

        dataCache.current[targetPage] = {
          data: normalized,
          totalPages: meta.totalPage || meta.totalPages || 1,
          totalItems: meta.totalItems || normalized.length,
        };

        setReports(normalized);
        setTotalPages(meta.totalPage || meta.totalPages || 1);
        setTotalItems(meta.totalItems || normalized.length);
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
      selectedIndustryId,
      selectedGroupId,
      schoolMemberIds,
      metaData, // Penting! metaData harus ada di dependency
      limit,
    ],
  );

  useEffect(() => {
    if (orgId && schoolMemberIds.length > 0 && isFirstLoad.current === false) {
      fetchReports(1, false, limit);
    }
  }, [orgId, schoolMemberIds.length, limit, fetchReports]);

  const handlePageChange = (page) => fetchReports(page, true, limit);
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    fetchReports(1, false, newLimit);
  };

  const filteredReports = useMemo(() => {
    if (!searchTerm) return reports;
    return reports.filter((item) =>
      (item.user_name || "").toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm, reports]);

  const industryListForFilter = useMemo(() => {
    const validStatuses = ["industry", "industri"];
    return (metaData.orgs || []).filter((org) =>
      validStatuses.includes(String(org.status || "").toLowerCase()),
    );
  }, [metaData.orgs]);

  const pendingReports = useMemo(
    () => filteredReports.filter((r) => !r.ver2),
    [filteredReports],
  );
  const isAllSelected =
    pendingReports.length > 0 &&
    pendingReports.every((r) => selectedIds.has(r.id));

  const handleSelectAll = (checked) => {
    if (checked) setSelectedIds(new Set(pendingReports.map((r) => r.id)));
    else setSelectedIds(new Set());
  };

  const handleBulkVerify = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setReports((prev) =>
      prev.map((r) => (selectedIds.has(r.id) ? { ...r, ver2: true } : r)),
    );
    dataCache.current = {};
    setSelectedIds(new Set());
    setLoading(false);
  };

  const FilterItems = () => (
    <>
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari anggota..."
          className="pl-9 h-8 lg:h-8 w-full lg:w-[160px] rounded-md border border-slate-200 bg-white text-sm outline-none focus:ring-1 focus:ring-orange-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Select value={selectedIndustryId} onValueChange={setSelectedIndustryId}>
        <SelectTrigger className="w-full lg:w-[160px] h-8 text-sm bg-white border-slate-200">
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
        <SelectTrigger className="w-full lg:w-[160px] h-8 text-sm bg-white border-slate-200">
          <Users className="mr-2 h-3.5 w-3.5 text-slate-500" />
          <SelectValue placeholder="Semua Group" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua Grup</SelectItem>
          {metaData.groups.map((g) => (
            <SelectItem key={g.id} value={String(g.id)}>
              {g.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center rounded-md border border-slate-200 bg-white shadow-sm h-8 overflow-hidden w-full lg:w-auto">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="h-full px-3 text-sm font-normal flex-1 lg:flex-none"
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
              className="h-full px-3 text-sm font-normal flex-1 lg:flex-none"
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
        onClick={() => {
          fetchReports(1, false, limit, true);
          setIsFilterSheetOpen(false);
        }}
        size="sm"
        disabled={loading}
        className="h-8 bg-orange-600 hover:bg-orange-700 text-white w-full lg:w-auto"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Memuat...
          </>
        ) : (
          "Tampilkan"
        )}
      </Button>
    </>
  );

  return (
    <div className="w-full mx-auto py-8 px-4 space-y-6 text-left">
      <div className="flex flex-row items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-900">LogBook</h2>

        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <Button
              onClick={handleBulkVerify}
              disabled={loading}
              className="bg-orange-600 hover:bg-orange-700 text-white h-8 shadow-sm"
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="mr-2 h-4 w-4" />
              )}
              Verifikasi ({selectedIds.size})
            </Button>
          )}

          <div className="hidden lg:flex items-center gap-2">
            <FilterItems />
          </div>

          <div className="lg:hidden">
            <Sheet open={isFilterSheetOpen} onOpenChange={setIsFilterSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="h-8">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] flex flex-col gap-4 pt-10"
              >
                <SheetHeader className="text-left">
                  <SheetTitle className="text-orange-600 text-sm font-bold uppercase tracking-wider">
                    Filter Laporan
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-4">
                  <FilterItems />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <div className="rounded-none border border-slate-200 bg-white overflow-hidden shadow-sm relative">
        {loading && (
          <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        )}

        <div className="overflow-x-auto">
          <Table className="w-full min-w-[800px] table-fixed">
            <colgroup>
              <col style={{ width: "30px" }} />
              <col style={{ width: "100px" }} />
              <col style={{ width: "170px" }} />
              <col style={{ width: "125px" }} />
              <col style={{ width: "140px" }} />
              <col style={{ width: "120px" }} />
              <col style={{ width: "auto" }} />
              <col style={{ width: "100px" }} />
              <col style={{ width: "100px" }} />
            </colgroup>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="text-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="accent-orange-600 h-4 w-4 rounded border-slate-300 cursor-pointer"
                  />
                </TableHead>
                <TableHead>Tgl Lapor</TableHead>
                <TableHead>Anggota</TableHead>
                <TableHead>Periode</TableHead>
                <TableHead>Industri</TableHead>
                <TableHead>Grup</TableHead>
                <TableHead>Uraian</TableHead>
                <TableHead className="text-center">Industri</TableHead>
                <TableHead className="text-center">Pendidikan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!hasFetched ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="h-32 text-center text-slate-500"
                  >
                    {/* Menggunakan colSpan 9 sesuai jumlah TableHead */}
                  </TableCell>
                </TableRow>
              ) : filteredReports.length > 0 ? (
                filteredReports.map((item) => {
                  // --- LOGIKA PENCARIAN INFORMASI VERIFIKATOR ---
                  const getVerifierInfo = (verifierId, verifiedAt) => {
                    if (!verifiedAt || !verifierId) return null;
                    // Cari user di metadata berdasarkan ID
                    const user = metaData.users.find(
                      (u) => String(u.id) === String(verifierId),
                    );
                    return {
                      name: user
                        ? user.name || user.username
                        : `User #${verifierId}`,
                      // Format tanggal: 24 Feb 2026, 14:30
                      date: format(new Date(verifiedAt), "dd MMM yyyy, HH:mm"),
                    };
                  };

                  const infoIndustri = getVerifierInfo(
                    item.ver1_by,
                    item.ver1_at,
                  );
                  const infoPendidikan = getVerifierInfo(
                    item.ver2_by,
                    item.ver2_at,
                  );

                  return (
                    <TableRow
                      key={item.id}
                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                      onClick={() => {
                        setSelectedReport(item);
                        setIsDetailOpen(true);
                      }}
                    >
                      {/* 1. Checkbox Select */}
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
                          className={`h-4 w-4 rounded border-slate-300 ${
                            item.ver2
                              ? "accent-slate-400 cursor-not-allowed"
                              : "accent-orange-600 cursor-pointer"
                          }`}
                        />
                      </TableCell>

                      {/* 2. Tanggal Lapor */}
                      <TableCell className="text-sm text-slate-600 font-medium whitespace-nowrap">
                        {format(new Date(item.created_at), "dd MMM yyyy")}
                      </TableCell>

                      {/* 3. Anggota (Avatar & Nama) */}
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 text-[10px]">
                            <AvatarImage
                              src={item.user_avatar}
                              className="object-cover"
                            />
                            <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                              {item.user_name?.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm text-slate-900 truncate max-w-[100px]">
                            {item.user_name}
                          </span>
                        </div>
                      </TableCell>

                      {/* 4. Periode Logbook */}
                      <TableCell className="text-sm text-slate-600 font-medium whitespace-nowrap">
                        {formatDateRange(item.startDate, item.endDate)}
                      </TableCell>

                      {/* 5. Nama Industri */}
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm text-slate-600">
                          <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[120px]">
                            {item.org_name}
                          </span>
                        </div>
                      </TableCell>

                      {/* 6. Daftar Grup */}
                      <TableCell className="text-sm text-slate-600 font-medium">
                        <div className="flex flex-wrap gap-1">
                          {item.group_list && item.group_list.length > 0 ? (
                            item.group_list.map((group, idx) => (
                              <span
                                key={idx}
                                className="bg-slate-100 px-1.5 py-0.5 rounded text-[11px]"
                              >
                                {group}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400">N/A</span>
                          )}
                        </div>
                      </TableCell>

                      {/* 7. Uraian Singkat */}
                      <TableCell className="text-sm text-slate-900 truncate overflow-hidden whitespace-nowrap max-w-[200px]">
                        {item.description}
                      </TableCell>

                      {/* 8. Kolom Verifikasi Industri (Hover Tooltip) */}
                      <TableCell className="text-center">
                        <TooltipProvider>
                          <Tooltip delayDuration={200}>
                            <TooltipTrigger asChild>
                              <div className="flex justify-center cursor-help">
                                <CheckCircle2
                                  className={`h-5 w-5 ${
                                    item.ver1
                                      ? "text-emerald-500"
                                      : "text-slate-200"
                                  }`}
                                />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="bg-white p-3 shadow-lg border border-slate-200 z-[100]"
                            >
                              {item.ver1 ? (
                                <div className="space-y-1">
                                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                    Verifikasi Industri
                                  </p>
                                  <p className="text-sm font-semibold text-slate-900">
                                    {infoIndustri?.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">
                                    {infoIndustri?.date}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-sm text-slate-500">
                                  Belum diverifikasi Industri
                                </p>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>

                      {/* 9. Kolom Verifikasi Pendidikan (Hover Tooltip) */}
                      <TableCell className="text-center">
                        <TooltipProvider>
                          <Tooltip delayDuration={200}>
                            <TooltipTrigger asChild>
                              <div className="flex justify-center cursor-help">
                                <CheckCircle2
                                  className={`h-5 w-5 ${
                                    item.ver2
                                      ? "text-emerald-500"
                                      : "text-slate-200"
                                  }`}
                                />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="bg-white p-3 shadow-lg border border-slate-200 z-[100]"
                            >
                              {item.ver2 ? (
                                <div className="space-y-1">
                                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                    Verifikasi Pendidikan
                                  </p>
                                  <p className="text-sm font-semibold text-slate-900">
                                    {infoPendidikan?.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">
                                    {infoPendidikan?.date}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-sm text-slate-500">
                                  Belum diverifikasi Pendidikan
                                </p>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="h-48 text-center text-slate-500"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" /> Memuat
                        data...
                      </div>
                    ) : (
                      "Tidak ada laporan ditemukan dalam rentang ini."
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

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
        userRole="admin"
        orgStatus="education"
        onEdit={() => {
          setIsDetailOpen(false);
          setIsEditOpen(true);
        }}
        onVerify={() => {
          setIsDetailOpen(false);
          dataCache.current = {};
          fetchReports(currentPage, true, limit);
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
          dataCache.current = {};
          fetchReports(currentPage, true, limit);
        }}
        canDelete={canDelete}
        locale={locale}
        orgGroups={metaData.allGroups}
      />
    </div>
  );
}
