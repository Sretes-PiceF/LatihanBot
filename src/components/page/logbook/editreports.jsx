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
  Briefcase,
  File,
  Image as ImageIcon,
} from "lucide-react";
import { format, startOfDay } from "date-fns";
import { id as idLocale } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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

  // 1. Ambil Session User untuk Filter
  const getSessionUserId = () => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("session_user");
      return session ? JSON.parse(session).id : null;
    }
    return null;
  };

  // 2. Inisialisasi Data
  useEffect(() => {
    if (isOpen) {
      if (editData) {
        setEntries([
          {
            id: editData.id,
            date: new Date(editData.date),
            groupId: String(editData.group_id || editData.groupId || ""),
            description: editData.description || "",
            tasks: Array.isArray(editData.tasks)
              ? editData.tasks.join("\n")
              : editData.tasks || "",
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
        setEntries([
          {
            id: Date.now(),
            date: new Date(),
            groupId: "",
            description: "",
            tasks: "",
            attachments: [],
          },
        ]);
      }
    }
  }, [isOpen, editData]);

  // 3. Fetch & Filter Tasks by User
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

  // 4. Handlers (addEntry sudah didefinisikan sekarang)
  const addEntry = () => {
    setEntries([
      ...entries,
      {
        id: Date.now(),
        date: new Date(),
        groupId: "",
        description: "",
        tasks: "",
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

  const handleAutoFill = (index, taskName) => {
    const current = entries[index].tasks;
    const taskLine = `- ${taskName}`;
    if (!current.includes(taskName)) {
      handleUpdate(
        index,
        "tasks",
        current ? `${current}\n${taskLine}` : taskLine,
      );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-orange-100 shadow-2xl">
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
              {/* Tombol Hapus Baris (Hanya mode tambah banyak) */}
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Tanggal
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-xs border-orange-100 h-9 px-2 bg-white"
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5 text-orange-500" />
                        {entry.date
                          ? format(entry.date, "dd/MM/yyyy")
                          : "Pilih"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={entry.date}
                        onSelect={(d) => handleUpdate(index, "date", d)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Project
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

              <div className="space-y-1">
                <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                  Aktivitas Utama
                </Label>
                <Input
                  placeholder="Garis besar pekerjaan..."
                  className="border-orange-100 h-9 text-xs bg-white"
                  value={entry.description}
                  onChange={(e) =>
                    handleUpdate(index, "description", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] font-bold uppercase text-orange-800 tracking-wider">
                    Rincian Tugas
                  </Label>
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
                <Textarea
                  placeholder="Detail list tugas..."
                  className="min-h-[80px] text-xs border-orange-100 focus:ring-orange-500 bg-white"
                  value={entry.tasks}
                  onChange={(e) => handleUpdate(index, "tasks", e.target.value)}
                />
              </div>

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
            onClick={() => onSave(entries)}
          >
            {editData ? "Simpan Perubahan" : "Kirim Laporan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
