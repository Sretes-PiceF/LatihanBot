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

export default function MemberIndustry({ locale, orgId, canDelete = false }) {
  // State Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // State Data
  const [reports, setReports] = useState([]);
  const [orgGroups, setOrgGroups] = useState([]);
  const [groupMembersMap, setGroupMembersMap] = useState({});

  // State Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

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

  const handleStartDateSelect = (date) => {
    setStartDate(date);
    if (date && !endDate) setEndDate(date);
  };

  const handleAddNew = () => {
    setSelectedReport(null); // Reset data untuk laporan baru
    setIsDialogOpen(true);
  };

  const handleSaveReport = async (entries) => {
    // Logic untuk integrasi API simpan data baru/edit bisa ditaruh di sini
    console.log("Saving...", entries);
    setIsDialogOpen(false);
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
          {/* TOMBOL TAMBAH LAPORAN */}
          <Button
            onClick={handleAddNew}
            className="bg-orange-600 hover:bg-orange-700 text-white h-9 shadow-sm mr-2"
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Laporan
          </Button>

          {/* Filter Group */}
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
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Reset Button */}
          {(selectedGroupId !== "all" || startDate || endDate) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedGroupId("all");
                setStartDate(null);
                setEndDate(null);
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
              <TableHead className="w-[160px] font-medium text-slate-500">
                Industri
              </TableHead>
              <TableHead className="font-medium text-slate-500">
                Project
              </TableHead>
              <TableHead className="w-[100px] text-center font-medium text-slate-500">
                Ver 1
              </TableHead>
              <TableHead className="w-[100px] text-center font-medium text-slate-500">
                Ver 2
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
                        <AvatarImage src={item.user_avatar} />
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
                        <span className="text-[10px] text-slate-500 uppercase tracking-tighter">
                          {item.user_role}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-slate-500 truncate max-w-[120px] block">
                      {item.org_name}
                    </span>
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
        onSave={handleSaveReport}
        canDelete={canDelete}
        onDelete={handleDeleteReport}
        locale={locale}
        orgGroups={orgGroups}
      />
    </div>
  );
}

// === DIALOG COMPONENT ===
function ReportDialog({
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
    { id: Date.now(), groupId: "", tasks: "", previews: [] },
  ]);
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    if (isOpen) {
      if (editData) {
        setEntries([
          {
            id: editData.id,
            groupId: editData.group_id || "",
            tasks: Array.isArray(editData.tasks)
              ? editData.tasks.join("\n")
              : editData.tasks || "",
            previews: editData.screenshots || [],
          },
        ]);
        if (editData.group_id) fetchTasksForGroup(editData.group_id);
      } else {
        // Mode Laporan Baru
        setEntries([{ id: Date.now(), groupId: "", tasks: "", previews: [] }]);
        setCompletedTasks([]);
      }
    }
  }, [isOpen, editData, locale]);

  const fetchTasksForGroup = (groupId) => {
    fetch(`/${locale}/api/tasks?groupId=${groupId}`)
      .then((res) => res.json())
      .then(setCompletedTasks)
      .catch(() => setCompletedTasks([]));
  };

  const handleUpdate = (index, field, value) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    setEntries(newEntries);
  };

  const handleAutoFill = (index, taskName) => {
    const newEntries = [...entries];
    const current = newEntries[index].tasks;
    if (!current.includes(taskName)) {
      newEntries[index].tasks = current
        ? `${current}\n- ${taskName}`
        : `- ${taskName}`;
      setEntries(newEntries);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden gap-0">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-xl font-semibold text-slate-900">
            {editData ? "Edit Laporan" : "Laporan Baru"}
          </DialogTitle>
          <DialogDescription>
            Isi detail laporan harian Anda di bawah ini.
          </DialogDescription>
        </DialogHeader>

        <Separator />

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-8 text-slate-900">
          {entries.map((entry, index) => (
            <div key={entry.id} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-slate-700">
                    Project / Group
                  </Label>
                  <Select
                    value={entry.groupId ? entry.groupId.toString() : ""}
                    onValueChange={(val) => {
                      handleUpdate(index, "groupId", val);
                      fetchTasksForGroup(val);
                    }}
                  >
                    <SelectTrigger className="w-full bg-white border-slate-200">
                      <SelectValue placeholder="Pilih Project..." />
                    </SelectTrigger>
                    <SelectContent>
                      {orgGroups.length > 0 ? (
                        orgGroups.map((g) => (
                          <SelectItem key={g.id} value={g.id.toString()}>
                            {g.title}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="disabled" disabled>
                          Tidak ada data project
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-slate-700">
                    Lampiran Foto
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {entry.previews.map((src, i) => (
                      <div
                        key={i}
                        className="relative group w-16 h-16 rounded-md overflow-hidden border border-slate-200"
                      >
                        <img
                          src={src}
                          className="w-full h-full object-cover"
                          alt="preview"
                        />
                        <button
                          className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const p = [...entry.previews];
                            p.splice(i, 1);
                            handleUpdate(index, "previews", p);
                          }}
                        >
                          <X className="h-4 w-4 text-white" />
                        </button>
                      </div>
                    ))}
                    <label className="w-16 h-16 rounded-md border border-dashed border-slate-300 flex items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors text-slate-400 hover:text-slate-600">
                      <Plus className="h-5 w-5" />
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          const files = Array.from(e.target.files).map((f) =>
                            URL.createObjectURL(f),
                          );
                          handleUpdate(index, "previews", [
                            ...entry.previews,
                            ...files,
                          ]);
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-slate-700">
                    Detail Pekerjaan
                  </Label>
                  <span className="text-xs text-slate-400 font-normal">
                    Gunakan (-) untuk list item
                  </span>
                </div>

                {completedTasks.length > 0 && (
                  <div className="flex flex-wrap gap-2 pb-1">
                    {completedTasks.map((t) => (
                      <Badge
                        key={t.id}
                        variant="secondary"
                        className="cursor-pointer font-normal bg-slate-100 text-slate-600 hover:bg-orange-100 hover:text-orange-700 transition-colors border-none"
                        onClick={() => handleAutoFill(index, t.name)}
                      >
                        + {t.name}
                      </Badge>
                    ))}
                  </div>
                )}

                <Textarea
                  placeholder="Deskripsikan pekerjaan yang dilakukan hari ini..."
                  className="min-h-[120px] bg-white border-slate-200 resize-none text-sm leading-relaxed"
                  value={entry.tasks}
                  onChange={(e) => handleUpdate(index, "tasks", e.target.value)}
                />
              </div>

              {index < entries.length - 1 && <Separator />}
            </div>
          ))}

          {!editData && (
            <Button
              variant="outline"
              size="sm"
              className="w-full border-dashed text-slate-500 hover:text-orange-600 hover:border-orange-200 hover:bg-orange-50/30"
              onClick={() =>
                setEntries([
                  ...entries,
                  { id: Date.now(), groupId: "", tasks: "", previews: [] },
                ])
              }
            >
              <Plus className="mr-2 h-4 w-4" /> Tambah Project Lain
            </Button>
          )}
        </div>

        <DialogFooter className="p-6 pt-2 border-t bg-slate-50/50 flex sm:justify-between items-center">
          {canDelete && editData ? (
            <Button
              variant="ghost"
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={() => onDelete(editData.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" /> Hapus
            </Button>
          ) : (
            <div></div>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="bg-white"
            >
              Batal
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white"
              onClick={() => onSave(entries)}
            >
              Simpan
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
