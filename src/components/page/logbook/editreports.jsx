"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Plus,
  Trash2,
  FileText,
  Paperclip,
  PlusCircle,
  Calendar as CalendarIcon,
  CheckSquare,
  Square,
  Building2, // Icon tambahan untuk Organisasi
} from "lucide-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function EditFormDialog({
  isOpen,
  onOpenChange,
  editData,
  onSave,
  locale,
  orgGroups, // Ini adalah grup yang dikirim jika mode organisasi
}) {
  const [entries, setEntries] = useState([]);
  const [apiTasks, setApiTasks] = useState({});

  // --- STATE TAMBAHAN UNTUK MODE PERSONAL ---
  const [viewMode, setViewMode] = useState("");
  const [userOrganizations, setUserOrganizations] = useState([]);
  const [personalGroups, setPersonalGroups] = useState([]);
  const [selectedOrgId, setSelectedOrgId] = useState("");

  const getSessionUserId = () => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("session_user");
      return session ? JSON.parse(session).id : null;
    }
    return null;
  };

  const parseTasks = (tasksData) => {
    if (Array.isArray(tasksData)) {
      if (tasksData.length > 0 && typeof tasksData[0] === "object")
        return tasksData;
      return tasksData.map((t) => ({ text: t, done: false }));
    }
    if (typeof tasksData === "string") {
      return tasksData
        .split("\n")
        .filter((t) => t.trim() !== "")
        .map((t) => ({ text: t.replace(/^- /, ""), done: false }));
    }
    return [];
  };

  // --- FUNGSI FETCH GRUP BERDASARKAN ORGANISASI (PERSONAL MODE) ---
  const fetchGroupsForOrg = (orgId) => {
    if (!orgId) return;
    fetch(`/${locale}/api/groups?organizationId=${orgId}`)
      .then((res) => res.json())
      .then((data) => {
        setPersonalGroups(Array.isArray(data) ? data : data.data || []);
      })
      .catch((err) => console.error("Error fetching groups:", err));
  };

  useEffect(() => {
    if (isOpen) {
      // 1. Cek Mode View
      const mode = localStorage.getItem("maganghub_view_mode") || "personal";
      setViewMode(mode);

      // 2. Jika Personal, ambil daftar organisasi user
      if (mode === "personal") {
        const userId = getSessionUserId();
        fetch(`/${locale}/api/organization?userId=${userId}`)
          .then((res) => res.json())
          .then((data) => {
            setUserOrganizations(Array.isArray(data) ? data : data.data || []);
          });
      }

      if (editData) {
        const initialGroupId = String(
          editData.group_id || editData.groupId || "",
        );
        const initialOrgId = String(
          editData.organization_id || editData.organizationId || "",
        );

        setSelectedOrgId(initialOrgId);
        if (mode === "personal" && initialOrgId) {
          fetchGroupsForOrg(initialOrgId);
        }

        setEntries([
          {
            id: editData.id,
            startDate: new Date(editData.startDate || editData.date),
            endDate: new Date(editData.endDate || editData.date),
            groupId: initialGroupId,
            description: editData.description || "",
            tasks: parseTasks(editData.tasks),
            tempTaskInput: "",
            attachments: (editData.files || []).map((f) => ({
              url: f,
              name: f.split("/").pop().split("?")[0] || "file_lampiran",
              isExisting: true,
            })),
          },
        ]);
        if (initialGroupId) fetchTasksForGroup(initialGroupId);
      } else {
        const today = new Date();
        setEntries([
          {
            id: Date.now(),
            startDate: today,
            endDate: today,
            groupId: "",
            description: "",
            tasks: [],
            tempTaskInput: "",
            attachments: [],
          },
        ]);
      }
    }
  }, [isOpen, editData]);

  const fetchTasksForGroup = (groupId) => {
    if (!groupId) return;
    const userId = getSessionUserId();
    let url = `/${locale}/api/tasks?groupId=${groupId}`;
    if (userId) url += `&userId=${userId}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setApiTasks((prev) => ({
          ...prev,
          [groupId]: Array.isArray(data) ? data : [],
        }));
      })
      .catch((err) => console.error("Error fetching tasks:", err));
  };

  const addEntry = () => {
    const today = new Date();
    setEntries([
      ...entries,
      {
        id: Date.now(),
        startDate: today,
        endDate: today,
        groupId: "",
        description: "",
        tasks: [],
        tempTaskInput: "",
        attachments: [],
      },
    ]);
  };

  const removeEntry = (index) => {
    if (entries.length > 1) {
      setEntries(entries.filter((_, i) => i !== index));
    }
  };

  const handleUpdate = (index, field, value) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    if (field === "startDate" && newEntries[index].endDate < value) {
      newEntries[index].endDate = value;
    }
    setEntries(newEntries);
  };

  const handleAddTask = (index, taskText = null, isDone = false) => {
    const textToAdd = taskText || entries[index].tempTaskInput;
    if (!textToAdd || !textToAdd.trim()) return;

    const isDuplicate = entries[index].tasks.some(
      (t) => t.text.toLowerCase() === textToAdd.trim().toLowerCase(),
    );

    if (isDuplicate) return;

    const newEntries = [...entries];
    newEntries[index].tasks = [
      ...newEntries[index].tasks,
      { text: textToAdd.trim(), done: isDone },
    ];
    newEntries[index].tempTaskInput = "";
    setEntries(newEntries);
  };

  const handleToggleTask = (entryIndex, taskIndex) => {
    const newEntries = [...entries];
    newEntries[entryIndex].tasks[taskIndex].done =
      !newEntries[entryIndex].tasks[taskIndex].done;
    setEntries(newEntries);
  };

  const handleDeleteTask = (entryIndex, taskIndex) => {
    const newEntries = [...entries];
    newEntries[entryIndex].tasks = newEntries[entryIndex].tasks.filter(
      (_, i) => i !== taskIndex,
    );
    setEntries(newEntries);
  };

  const handleFileChange = (index, files) => {
    const newFiles = Array.from(files).map((file) => ({
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    handleUpdate(index, "attachments", [
      ...entries[index].attachments,
      ...newFiles,
    ]);
  };

  const handleFinalSave = () => {
    // Masukkan info organisasi jika dalam mode personal
    const cleanEntries = entries.map((e) => ({
      ...e,
      tasks: e.tasks,
      organizationId:
        viewMode === "personal" ? selectedOrgId : e.organizationId,
    }));
    onSave(cleanEntries);
  };

  // Tentukan daftar grup yang akan ditampilkan di Select
  const currentGroups = viewMode === "personal" ? personalGroups : orgGroups;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[750px] p-0 overflow-hidden border-slate-200 shadow-2xl">
        <DialogHeader className="p-5 bg-slate-50/80 border-b border-slate-200 text-left">
          <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            {editData ? "Edit" : "Tambah"}{" "}
            <span className="text-orange-600">Logbook</span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-8 text-left">
          {/* --- SELECT ORGANISASI (MUNCUL HANYA DI MODE PERSONAL) --- */}
          {viewMode === "personal" && (
            <div className="space-y-2 p-4 bg-orange-50/50 rounded-xl border border-orange-100 mb-2">
              <Label className="text-[10px] font-bold uppercase text-orange-600 tracking-widest flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5" /> Pilih Organisasi
              </Label>
              <Select
                value={selectedOrgId}
                onValueChange={(val) => {
                  setSelectedOrgId(val);
                  fetchGroupsForOrg(val);
                }}
              >
                <SelectTrigger className="border-orange-200 h-10 bg-white">
                  <SelectValue placeholder="Pilih organisasi tujuan laporan..." />
                </SelectTrigger>
                <SelectContent>
                  {userOrganizations.map((org) => (
                    <SelectItem key={org.id} value={String(org.id)}>
                      {org.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {entries.map((entry, index) => (
            <div
              key={entry.id}
              className="relative p-4 rounded-xl bg-slate-50/30 border border-slate-100 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              {entries.length > 1 && !editData && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-7 w-7 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  onClick={() => removeEntry(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}

              <div className="flex flex-wrap gap-4 items-end">
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                    Mulai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-36 justify-start text-sm border-slate-200 h-10 px-3 bg-white hover:bg-slate-50 text-slate-700"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                        {entry.startDate
                          ? format(entry.startDate, "dd MMM yyyy", {
                              locale: idLocale,
                            })
                          : "Pilih"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={entry.startDate}
                        onSelect={(d) => handleUpdate(index, "startDate", d)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                    Selesai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-36 justify-start text-sm border-slate-200 h-10 px-3 bg-white hover:bg-slate-50 text-slate-700"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                        {entry.endDate
                          ? format(entry.endDate, "dd MMM yyyy", {
                              locale: idLocale,
                            })
                          : "Pilih"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={entry.endDate}
                        onSelect={(d) => handleUpdate(index, "endDate", d)}
                        initialFocus
                        disabled={(date) => date < entry.startDate}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-1.5 flex-1 min-w-[200px]">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                    Group
                  </Label>
                  <Select
                    value={entry.groupId}
                    onValueChange={(val) => {
                      handleUpdate(index, "groupId", val);
                      fetchTasksForGroup(val);
                    }}
                    // Disable jika dalam mode personal tapi belum pilih organisasi
                    disabled={viewMode === "personal" && !selectedOrgId}
                  >
                    <SelectTrigger className="border-slate-200 h-10 text-sm bg-white focus:ring-orange-500">
                      <SelectValue
                        placeholder={
                          viewMode === "personal" && !selectedOrgId
                            ? "Pilih organisasi dulu"
                            : "Pilih Group..."
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {currentGroups.map((g) => (
                        <SelectItem key={g.id} value={String(g.id)}>
                          {g.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Tugas
                </Label>

                <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  <div className="p-2 space-y-1 max-h-[200px] overflow-y-auto bg-slate-50/30">
                    {entry.tasks.length > 0 ? (
                      entry.tasks.map((task, tIdx) => (
                        <div
                          key={tIdx}
                          className="flex items-center gap-3 p-2 bg-white border border-slate-100 rounded-lg group transition-colors shadow-sm"
                        >
                          <button
                            onClick={() => handleToggleTask(index, tIdx)}
                            className={`flex-shrink-0 ${task.done ? "text-emerald-500" : "text-slate-300 hover:text-orange-500"}`}
                          >
                            {task.done ? (
                              <CheckSquare className="h-5 w-5" />
                            ) : (
                              <Square className="h-5 w-5" />
                            )}
                          </button>
                          <span
                            className={`text-sm flex-grow ${task.done ? "text-slate-400 line-through" : "text-slate-700 font-medium"}`}
                          >
                            {task.text}
                          </span>
                          <button
                            onClick={() => handleDeleteTask(index, tIdx)}
                            className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="py-6 text-center">
                        <p className="text-xs text-slate-400 italic">
                          Belum ada rincian tugas.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-3 border-t border-slate-100 space-y-3 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">
                          Pilih Tugas
                        </span>
                        <Select
                          onValueChange={(val) => {
                            const selectedTask = apiTasks[entry.groupId]?.find(
                              (t) => (t.name || t.text) === val,
                            );
                            const isCompleted =
                              selectedTask?.status === "completed";
                            handleAddTask(index, val, isCompleted);
                          }}
                        >
                          <SelectTrigger className="h-9 text-xs border-slate-200 bg-slate-50/50">
                            <SelectValue placeholder="Pilih tugas" />
                          </SelectTrigger>
                          <SelectContent>
                            {apiTasks[entry.groupId]?.length > 0 ? (
                              apiTasks[entry.groupId].map((t) => (
                                <SelectItem key={t.id} value={t.name || t.text}>
                                  {t.name || t.text}
                                </SelectItem>
                              ))
                            ) : (
                              <div className="p-2 text-center text-xs text-slate-400">
                                Tidak ada tugas
                              </div>
                            )}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">
                          Tambah Tugas
                        </span>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Tambah tugas..."
                            className="h-9 text-xs border-slate-200"
                            value={entry.tempTaskInput}
                            onChange={(e) =>
                              handleUpdate(
                                index,
                                "tempTaskInput",
                                e.target.value,
                              )
                            }
                            onKeyDown={(e) =>
                              e.key === "Enter" &&
                              (e.preventDefault(), handleAddTask(index))
                            }
                          />
                          <Button
                            size="sm"
                            className="h-9 px-3 bg-orange-600 hover:bg-orange-700 shadow-sm"
                            onClick={() => handleAddTask(index)}
                          >
                            <Plus className="h-4 w-4 text-white" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Deskripsi Aktivitas
                </Label>
                <Textarea
                  placeholder="Tulis detail aktivitas.........."
                  className="border-slate-200 min-h-[100px] max-h-[200px] text-sm bg-white focus-visible:ring-orange-500 shadow-sm"
                  value={entry.description}
                  onChange={(e) =>
                    handleUpdate(index, "description", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Lampiran
                </Label>
                <div className="flex flex-wrap gap-2.5 items-center">
                  {entry.attachments.map((att, attIdx) => (
                    <div
                      key={attIdx}
                      className="flex items-center gap-2 pl-3 pr-2 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                    >
                      <FileText className="h-4 w-4 text-orange-500" />
                      <span className="text-xs font-semibold text-slate-600 truncate max-w-[120px]">
                        {att.name}
                      </span>
                      <button
                        onClick={() => {
                          const a = [...entry.attachments];
                          a.splice(attIdx, 1);
                          handleUpdate(index, "attachments", a);
                        }}
                        className="p-1 hover:bg-red-50 rounded text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                  <label className="flex items-center gap-2 px-4 h-9 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-100 hover:border-slate-300 cursor-pointer transition-all text-slate-500">
                    <Paperclip className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-tight">
                      Pilih File
                    </span>
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      onChange={(e) => handleFileChange(index, e.target.files)}
                    />
                  </label>
                </div>
              </div>

              {index < entries.length - 1 && (
                <Separator className="bg-slate-100 my-4" />
              )}
            </div>
          ))}

          {!editData && (
            <Button
              variant="outline"
              size="sm"
              className="w-full border-dashed border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-orange-600 text-[11px] font-bold h-10 tracking-wide"
              onClick={addEntry}
            >
              <Plus className="mr-2 h-4 w-4" />
            </Button>
          )}
        </div>

        <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-sm font-semibold text-slate-500 hover:bg-slate-100 px-5"
          >
            Batal
          </Button>
          <Button
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 h-10 text-sm font-bold shadow-lg transition-transform active:scale-95"
            onClick={handleFinalSave}
            // Button simpan disable jika mode personal belum pilih org
            disabled={viewMode === "personal" && !selectedOrgId}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
