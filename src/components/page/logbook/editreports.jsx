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
} from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  orgGroups,
}) {
  const [entries, setEntries] = useState([]);
  const [completedTasks, setCompletedTasks] = useState({});

  const getSessionUserId = () => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("session_user");
      return session ? JSON.parse(session).id : null;
    }
    return null;
  };

  // Helper: Convert string/array tasks to Object Array for UI
  const parseTasks = (tasksData) => {
    if (Array.isArray(tasksData)) {
      // Asumsi jika data sudah object {text, done}
      if (typeof tasksData[0] === "object") return tasksData;
      // Jika array string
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

  useEffect(() => {
    if (isOpen) {
      if (editData) {
        setEntries([
          {
            id: editData.id,
            startDate: new Date(editData.startDate || editData.date),
            endDate: new Date(editData.endDate || editData.date),
            groupId: String(editData.group_id || editData.groupId || ""),
            description: editData.description || "",
            // Ubah format tasks jadi array object
            tasks: parseTasks(editData.tasks),
            tempTaskInput: "", // State temporary untuk input task baru
            attachments: (editData.files || []).map((f) => ({
              url: f,
              name: f.split("/").pop().split("?")[0] || "file_lampiran",
              isExisting: true,
            })),
          },
        ]);
        if (editData.group_id || editData.groupId)
          fetchTasksForGroup(editData.group_id || editData.groupId);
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
    const currentUserId = getSessionUserId();
    fetch(`/${locale}/api/tasks?groupId=${groupId}`)
      .then((res) => res.json())
      .then((data) => {
        const userTasks = Array.isArray(data)
          ? data.filter(
              (t) => String(t.created_by || t.userId) === String(currentUserId),
            )
          : [];
        setCompletedTasks((prev) => ({ ...prev, [groupId]: userTasks }));
      })
      .catch(() => {});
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

  // --- LOGIC TASK LIST ---
  const handleAddTask = (index) => {
    const currentEntry = entries[index];
    if (!currentEntry.tempTaskInput.trim()) return;

    const newTask = {
      text: currentEntry.tempTaskInput,
      done: false,
    };

    const newEntries = [...entries];
    newEntries[index].tasks = [...newEntries[index].tasks, newTask];
    newEntries[index].tempTaskInput = ""; // Reset input
    setEntries(newEntries);
  };

  const handleToggleTask = (entryIndex, taskIndex) => {
    const newEntries = [...entries];
    const task = newEntries[entryIndex].tasks[taskIndex];
    task.done = !task.done;
    setEntries(newEntries);
  };

  const handleDeleteTask = (entryIndex, taskIndex) => {
    const newEntries = [...entries];
    newEntries[entryIndex].tasks = newEntries[entryIndex].tasks.filter(
      (_, i) => i !== taskIndex,
    );
    setEntries(newEntries);
  };

  const handleAutoFill = (index, taskName) => {
    const newEntries = [...entries];
    // Cek duplikasi
    const exists = newEntries[index].tasks.some((t) => t.text === taskName);
    if (!exists) {
      newEntries[index].tasks.push({ text: taskName, done: false });
      setEntries(newEntries);
    }
  };
  // -----------------------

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
    // Bersihkan data sebelum dikirim (hapus tempTaskInput)
    // Dan pastikan tasks dikirim dalam format yang diinginkan backend
    // Disini saya mengirim array object tasks apa adanya
    const cleanEntries = entries.map((e) => ({
      ...e,
      // Opsional: Jika backend butuh string gabungan:
      // tasks: e.tasks.map(t => t.text).join("\n"),
      // Jika backend terima array object:
      tasks: e.tasks,
    }));
    onSave(cleanEntries);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[750px] p-0 overflow-hidden border-orange-100 shadow-2xl">
        <DialogHeader className="p-4 bg-orange-50/50 border-b border-orange-100 text-left">
          <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            {editData ? "Edit" : "Tambah"}{" "}
            <span className="text-orange-600">Logbook</span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6 text-left">
          {entries.map((entry, index) => (
            <div
              key={entry.id}
              className="relative space-y-4 animate-in fade-in duration-300"
            >
              {entries.length > 1 && !editData && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute -right-2 -top-2 h-6 w-6 text-red-400 hover:text-red-600"
                  onClick={() => removeEntry(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}

              {/* Tanggal & Project */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Mulai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-xs border-orange-100 h-9 px-2 bg-white"
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5 text-orange-500" />
                        {entry.startDate
                          ? format(entry.startDate, "dd/MM/yyyy")
                          : "Pilih"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={entry.startDate}
                        onSelect={(d) => handleUpdate(index, "startDate", d)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-1">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Selesai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-xs border-orange-100 h-9 px-2 bg-white"
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5 text-orange-500" />
                        {entry.endDate
                          ? format(entry.endDate, "dd/MM/yyyy")
                          : "Pilih"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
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

                <div className="space-y-1">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Group
                  </Label>
                  <Select
                    value={entry.groupId}
                    onValueChange={(val) => {
                      handleUpdate(index, "groupId", val);
                      fetchTasksForGroup(val);
                    }}
                  >
                    <SelectTrigger className="border-orange-100 h-9 text-xs bg-white">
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
              </div>

              {/* Deskripsi (Dulunya Aktivitas Utama) */}
              <div className="space-y-1">
                <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                  Deskripsi
                </Label>
                <Input
                  placeholder="Deskripsi singkat pekerjaan..."
                  className="border-orange-100 h-9 text-xs bg-white"
                  value={entry.description}
                  onChange={(e) =>
                    handleUpdate(index, "description", e.target.value)
                  }
                />
              </div>

              {/* Task List (Checklist) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Rincian Tugas
                  </Label>
                  {/* Badge Suggestions */}
                  <div className="flex flex-wrap gap-1">
                    {completedTasks[entry.groupId]?.slice(0, 4).map((t) => (
                      <Badge
                        key={t.id}
                        variant="secondary"
                        className="cursor-pointer text-[9px] py-0 px-1.5 bg-orange-100 text-orange-700 hover:bg-orange-600 hover:text-white border-none"
                        onClick={() => handleAutoFill(index, t.name)}
                      >
                        + {t.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="border border-orange-100 rounded-md p-2 bg-white space-y-2">
                  {/* List Item Tugas */}
                  {entry.tasks.length > 0 ? (
                    <ul className="space-y-1">
                      {entry.tasks.map((task, tIdx) => (
                        <li
                          key={tIdx}
                          className="flex items-center gap-2 group p-1 hover:bg-slate-50 rounded"
                        >
                          <button
                            onClick={() => handleToggleTask(index, tIdx)}
                            className={`flex-shrink-0 transition-colors ${
                              task.done
                                ? "text-emerald-500"
                                : "text-slate-300 hover:text-orange-500"
                            }`}
                          >
                            {task.done ? (
                              <CheckSquare className="h-4 w-4" />
                            ) : (
                              <Square className="h-4 w-4" />
                            )}
                          </button>
                          <span
                            className={`text-xs flex-grow ${
                              task.done
                                ? "text-slate-400 line-through"
                                : "text-slate-700"
                            }`}
                          >
                            {task.text}
                          </span>
                          <button
                            onClick={() => handleDeleteTask(index, tIdx)}
                            className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-400 italic text-center py-2">
                      Belum ada tugas. Tambahkan dibawah.
                    </p>
                  )}

                  <Separator className="bg-slate-100" />

                  {/* Input Tambah Tugas */}
                  <div className="flex items-center gap-2 pt-1">
                    <Plus className="h-4 w-4 text-orange-400" />
                    <Input
                      placeholder="Ketik tugas lalu Enter..."
                      className="border-none shadow-none focus-visible:ring-0 h-8 text-xs p-0 placeholder:text-slate-400"
                      value={entry.tempTaskInput}
                      onChange={(e) =>
                        handleUpdate(index, "tempTaskInput", e.target.value)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddTask(index);
                        }
                      }}
                    />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 px-2 text-xs text-orange-600 hover:bg-orange-50"
                      onClick={() => handleAddTask(index)}
                    >
                      Tambah
                    </Button>
                  </div>
                </div>
              </div>

              {/* Lampiran */}
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                  Lampiran
                </Label>
                <div className="flex flex-wrap gap-2 items-center">
                  {entry.attachments.map((att, attIdx) => (
                    <div
                      key={attIdx}
                      className="flex items-center gap-1.5 pl-2 pr-1 py-1 bg-slate-50 border border-slate-200 rounded-md"
                    >
                      <FileText className="h-3 w-3 text-orange-500" />
                      <span className="text-[10px] font-medium text-slate-600 truncate max-w-[80px]">
                        {att.name}
                      </span>
                      <button
                        onClick={() => {
                          const a = [...entry.attachments];
                          a.splice(attIdx, 1);
                          handleUpdate(index, "attachments", a);
                        }}
                        className="p-0.5 hover:bg-red-100 rounded text-red-400"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <label className="flex items-center gap-1 px-3 h-7 rounded-md border border-dashed border-orange-300 bg-orange-50/50 hover:bg-orange-100 cursor-pointer transition-all text-orange-600">
                    <Paperclip className="h-3 w-3" />
                    <span className="text-[10px] font-bold uppercase">
                      Tambah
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
                <Separator className="bg-orange-100/50" />
              )}
            </div>
          ))}

          {!editData && (
            <Button
              variant="outline"
              size="sm"
              className="w-full border-dashed border-orange-200 text-orange-600 hover:bg-orange-50 text-[10px] h-8"
              onClick={addEntry}
            >
              <Plus className="mr-1 h-3 w-3" /> Tambah Project Lain
            </Button>
          )}
        </div>

        <DialogFooter className="p-3 bg-slate-50 border-t flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-xs text-slate-500 h-8"
          >
            Batal
          </Button>
          <Button
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 h-8 text-xs font-bold shadow-md"
            onClick={handleFinalSave}
          >
            {editData ? "Simpan Perubahan" : "Kirim Laporan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
