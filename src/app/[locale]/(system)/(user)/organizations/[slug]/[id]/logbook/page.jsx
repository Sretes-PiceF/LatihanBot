"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Plus,
  Calendar as CalendarIcon,
  Search,
  Trash2,
  X,
  RotateCcw,
  CheckCircle2,
  ImageIcon,
} from "lucide-react";
import {
  format,
  startOfDay,
  endOfDay,
  isAfter,
  isBefore,
  isSameDay,
} from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  DialogTrigger,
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
import { useLang } from "@/components/LanguageProvider";

export default function DailyReportPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // State data laporan
  const [reports, setReports] = useState([]);

  // State untuk kontrol Dialog (Add/Edit)
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const { locale } = useLang();

  // Fetch Reports awal dari API
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch(`/${locale}/api/reports`);
        if (res.ok) {
          const data = await res.json();
          setReports(data);
        }
      } catch (err) {
        console.error("Gagal mengambil data laporan:", err);
      }
    };
    fetchReports();
  }, [locale]);

  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const itemDate = new Date(item.date);
      const matchesSearch =
        item.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tasks.some((t) =>
          t.toLowerCase().includes(searchTerm.toLowerCase()),
        );
      const matchesProject =
        selectedProject === "all" || item.project === selectedProject;
      const matchesStartDate =
        !startDate ||
        isAfter(itemDate, startOfDay(startDate)) ||
        isSameDay(itemDate, startDate);
      const matchesEndDate =
        !endDate ||
        isBefore(itemDate, endOfDay(endDate)) ||
        isSameDay(itemDate, endDate);
      return (
        matchesSearch && matchesProject && matchesStartDate && matchesEndDate
      );
    });
  }, [searchTerm, selectedProject, startDate, endDate, reports]);

  const handleEditClick = (report) => {
    setSelectedReport(report);
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setSelectedReport(null);
    setIsDialogOpen(true);
  };

  const handleSaveReport = async (data) => {
    const method = selectedReport ? "PUT" : "POST";
    const url = selectedReport
      ? `/${locale}/api/reports/${selectedReport.id}`
      : `/${locale}/api/reports`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        // Refresh data dari server
        const updatedRes = await fetch(`/${locale}/api/reports`);
        const updatedData = await updatedRes.json();
        setReports(updatedData);
        setIsDialogOpen(false);
      } else {
        alert("Gagal menyimpan laporan.");
      }
    } catch (e) {
      console.error("Gagal simpan laporan:", e);
    }
  };

  const handleDeleteReport = async (id) => {
    try {
      const res = await fetch(`/${locale}/api/reports/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setReports((prev) => prev.filter((r) => r.id !== id));
        setIsDialogOpen(false);
      } else {
        alert("Gagal menghapus laporan.");
      }
    } catch (e) {
      console.error("Gagal hapus laporan:", e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-900 font-sans text-sm">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* TOOLBAR */}
        <div className="flex items-end justify-between gap-3 overflow-x-auto ">
          <div className="flex items-end gap-3 flex-1 min-w-0">
            <div className="flex-1 min-w-[200px]">
              <Input
                placeholder="Cari laporan..."
                className="h-9 border-slate-200 focus-visible:ring-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-[160px]">
              <Select
                value={selectedProject}
                onValueChange={setSelectedProject}
              >
                <SelectTrigger className="h-9 focus:ring-orange-500">
                  <SelectValue placeholder="Project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Project</SelectItem>
                  {[...new Set(reports.map((r) => r.project))].map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* Filter Date Picker Skip... (tetap ada di UI) */}
            {(searchTerm ||
              selectedProject !== "all" ||
              startDate ||
              endDate) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedProject("all");
                  setStartDate(null);
                  setEndDate(null);
                }}
                className="h-9 text-slate-400 hover:text-orange-500 px-2"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Button
            onClick={handleAddNew}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-9 px-6 shadow-md transition-transform active:scale-95"
          >
            <Plus className="mr-2 h-4 w-4" /> Buat Laporan
          </Button>
        </div>

        {/* TABLE */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden text-slate-800">
          <Table>
            <TableHeader className="bg-slate-50 text-slate-500">
              <TableRow>
                <TableHead className="w-[140px]">Foto</TableHead>
                <TableHead className="w-[150px]">Tanggal</TableHead>
                <TableHead className="w-[200px]">Project</TableHead>
                <TableHead>Laporan Pekerjaan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length > 0 ? (
                filteredReports.map((item) => (
                  <TableRow
                    key={item.id}
                    onClick={() => handleEditClick(item)}
                    className="cursor-pointer hover:bg-orange-50/40 border-b border-slate-100 transition-colors"
                  >
                    <TableCell>
                      <div className="flex gap-1">
                        {item.screenshots.map((ss, i) => (
                          <div
                            key={i}
                            className="w-9 h-9 rounded border bg-slate-100 overflow-hidden shrink-0 shadow-sm"
                          >
                            <img
                              src={ss}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 font-medium">
                      {format(new Date(item.date), "dd MMM yyyy")}
                    </TableCell>
                    <TableCell className="font-bold text-slate-900 tracking-tight">
                      {item.project}
                    </TableCell>
                    <TableCell>
                      <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                        {item.tasks.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-32 text-center text-slate-400"
                  >
                    Tidak ada laporan ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <ReportDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editData={selectedReport}
        onSave={handleSaveReport}
        onDelete={handleDeleteReport}
      />
    </div>
  );
}

function ReportDialog({ isOpen, onOpenChange, editData, onSave, onDelete }) {
  const [entries, setEntries] = useState([
    { id: Date.now(), groupId: "", tasks: "", previews: [] },
  ]);
  const [groups, setGroups] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const { locale } = useLang();

  // Logic Fetch Group & Filter berdasarkan relasi Joined + Session User
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resGroups, resJoined] = await Promise.all([
          fetch(`/${locale}/api/groups`),
          fetch(`/${locale}/api/groups/joined`),
        ]);

        if (!resGroups.ok || !resJoined.ok) throw new Error("Gagal fetch data");

        const allGroups = await resGroups.json();
        const joinedData = await resJoined.json();

        // Ambil ID User dari session localstorage
        const session = localStorage.getItem("session_user");
        const user = session ? JSON.parse(session) : null;

        if (user) {
          // Filter: Ambil groupID yang dimiliki oleh user ini di tabel joined
          const userJoinedIds = joinedData
            .filter((j) => j.userId === user.id)
            .map((j) => j.groupId);

          // Tampilkan hanya group yang datanya ada di daftar joined user
          const filteredGroups = allGroups.filter((g) =>
            userJoinedIds.includes(g.id),
          );
          setGroups(filteredGroups);
        }
      } catch (error) {
        console.error("Fetch Data Error:", error);
      }
    };

    if (isOpen) fetchData();
  }, [locale, isOpen]);

  // Sinkronisasi input saat edit atau reset saat tambah baru
  useEffect(() => {
    if (isOpen && editData) {
      setEntries([
        {
          id: editData.id,
          groupId: editData.projectId || "",
          tasks: editData.tasks.join("\n"),
          previews: editData.screenshots,
          projectName: editData.project,
        },
      ]);
      if (editData.projectId) fetchTasksForGroup(editData.projectId);
    } else if (isOpen) {
      setEntries([{ id: Date.now(), groupId: "", tasks: "", previews: [] }]);
      setCompletedTasks([]);
    }
  }, [isOpen, editData]);

  const fetchTasksForGroup = async (groupId) => {
    try {
      const res = await fetch(`/${locale}/api/tasks?groupId=${groupId}`);
      if (!res.ok) return;
      const data = await res.json();
      setCompletedTasks(data);
    } catch (e) {
      console.error("Gagal fetch tasks:", e);
    }
  };

  const handleUpdate = (index, field, value) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    if (field === "groupId") {
      const g = groups.find((x) => x.id.toString() === value);
      newEntries[index]["projectName"] = g ? g.title : "";
      fetchTasksForGroup(value);
    }
    setEntries(newEntries);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border-t-8 border-orange-500 p-0">
        <div className="p-6">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-orange-500 font-bold text-xl uppercase tracking-tight">
              {editData ? "Edit Laporan" : "Buat Laporan Baru"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                className="p-5 border border-slate-200 rounded-xl bg-slate-50/50 space-y-6 relative shadow-sm"
              >
                {/* Hapus entry jika multi (Hanya muncul saat Add New) */}
                {entries.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-2 -right-2 bg-white text-red-500 border rounded-full h-7 w-7 shadow-sm"
                    onClick={() =>
                      setEntries(entries.filter((e) => e.id !== entry.id))
                    }
                  >
                    <Trash2 size={14} />
                  </Button>
                )}

                <div className="space-y-3">
                  <Label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest italic">
                    Lampiran Progres
                  </Label>
                  <div className="flex flex-wrap gap-3">
                    {entry.previews.map((src, i) => (
                      <div
                        key={i}
                        className="w-20 h-20 rounded-lg border-2 border-white overflow-hidden shadow-md relative group ring-1 ring-slate-200"
                      >
                        <img src={src} className="w-full h-full object-cover" />
                        <X
                          className="absolute top-1 right-1 text-white bg-black/50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100"
                          size={14}
                          onClick={() => {
                            const p = [...entry.previews];
                            p.splice(i, 1);
                            handleUpdate(index, "previews", p);
                          }}
                        />
                      </div>
                    ))}
                    <label className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center bg-white cursor-pointer hover:bg-orange-50 transition-colors">
                      <Plus className="text-slate-400" />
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

                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-500">
                    Project
                  </Label>
                  <Select
                    value={entry.groupId}
                    onValueChange={(val) => handleUpdate(index, "groupId", val)}
                  >
                    <SelectTrigger className="bg-white border-slate-200 h-10">
                      <SelectValue placeholder="Pilih Project..." />
                    </SelectTrigger>
                    <SelectContent>
                      {groups.map((g) => (
                        <SelectItem key={g.id} value={g.id.toString()}>
                          {g.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label className="text-xs font-bold text-slate-500 flex justify-between items-center">
                    Laporan Pekerjaan
                    <span className="text-[10px] text-orange-400 italic font-normal">
                      Klik badge tugas untuk menambahkan
                    </span>
                  </Label>
                  <div className="flex flex-wrap gap-2 p-3 bg-white border border-slate-200 rounded-lg min-h-[50px] shadow-inner">
                    {completedTasks.length > 0 ? (
                      completedTasks.map((t) => (
                        <Badge
                          key={t.id}
                          variant="outline"
                          className="cursor-pointer hover:bg-orange-500 hover:text-white transition-colors py-1 px-3"
                          onClick={() => {
                            // Logika agar tugas tidak ditambah duplikat ke textarea
                            const currentTasks = entry.tasks
                              .split("\n")
                              .map((task) => task.trim());
                            if (!currentTasks.includes(t.name.trim())) {
                              handleUpdate(
                                index,
                                "tasks",
                                entry.tasks
                                  ? `${entry.tasks}\n${t.name}`
                                  : t.name,
                              );
                            }
                          }}
                        >
                          + {t.name}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-[10px] text-slate-400 italic">
                        Pilih project untuk melihat tugas yang tersedia...
                      </span>
                    )}
                  </div>
                  <Textarea
                    placeholder="Detail tugas (Pisahkan per baris)..."
                    className="bg-white min-h-[120px] resize-none border-slate-200 focus-visible:ring-orange-500"
                    value={entry.tasks}
                    onChange={(e) =>
                      handleUpdate(index, "tasks", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

            {/* Tombol Tambah Project Lain (Hanya muncul saat buat laporan baru) */}
            {!editData && (
              <Button
                variant="outline"
                className="w-full border-dashed border-2 border-slate-200 text-slate-500 font-bold h-12 hover:bg-orange-50 hover:text-orange-500 transition-all"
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
        </div>

        <DialogFooter className="bg-slate-50 p-6 border-t flex flex-row items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="text-slate-500 font-semibold px-4"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            {editData && (
              <Button
                variant="destructive"
                className="bg-red-50 text-red-600 hover:bg-red-100 border-red-200 font-bold px-6"
                onClick={() => onDelete(editData.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Hapus
              </Button>
            )}
          </div>
          <Button
            onClick={() => onSave(entries)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 font-bold h-11 shadow-lg shadow-orange-200 uppercase tracking-wider text-xs transition-transform active:scale-95"
          >
            {editData ? "Simpan Perubahan" : "Simpan Laporan Sekarang"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
