"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  FileText,
  Paperclip,
  Calendar as CalendarIcon,
  CheckSquare,
  Square,
  Building2,
  FolderKanban,
  PlusCircle,
} from "lucide-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

import { Button } from "@/components/ui/button";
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
import { Separator } from "@/components/ui/separator";

export default function EditFormDialog({
  isOpen,
  onOpenChange,
  editData,
  onSave,
  locale,
}) {
  const [entry, setEntry] = useState({
    startDate: new Date(),
    endDate: new Date(),
    projectId: "",
    description: "",
    tasks: [],
    attachments: [],
  });

  const [projectTasks, setProjectTasks] = useState([]);
  const [userOrganizations, setUserOrganizations] = useState([]);
  const [userProjects, setUserProjects] = useState([]);
  const [selectedOrgId, setSelectedOrgId] = useState("");

  const getSessionUserId = () => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("session_user");
      return session ? JSON.parse(session).id : null;
    }
    return null;
  };

  // Helper untuk fetch project (di-return agar bisa di-await jika perlu)
  const fetchProjectsForOrg = (orgId) => {
    if (!orgId) return Promise.resolve();
    const userId = getSessionUserId();
    return fetch(`/${locale}/api/project?orgId=${orgId}&userId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        const projects = Array.isArray(data) ? data : data.data || [];
        setUserProjects(projects);
        return projects;
      })
      .catch((err) => console.error("Error fetching projects:", err));
  };

  const fetchTasksForProject = (projectId) => {
    if (!projectId) return;
    fetch(`/${locale}/api/tasks?projectId=${projectId}`)
      .then((res) => res.json())
      .then((data) => {
        const tasks = Array.isArray(data) ? data : data.data || [];
        setProjectTasks(tasks);

        // Hanya isi otomatis jika ini data baru (Tambah Logbook)
        if (!editData) {
          const initialTasks = tasks.map((t) => ({
            text: t.name || t.text,
            done: false,
          }));
          setEntry((prev) => ({ ...prev, tasks: initialTasks }));
        }
      })
      .catch((err) => console.error("Error fetching tasks:", err));
  };

  useEffect(() => {
    if (isOpen) {
      const userId = getSessionUserId();

      // 1. Ambil data Organisasi
      fetch(`/${locale}/api/organization?userId=${userId}`)
        .then((res) => res.json())
        .then((data) => {
          const orgs = Array.isArray(data) ? data : data.data || [];

          // FILTER AMAN: Pastikan status dikonversi ke String sebelum toLowerCase
          const filteredOrgs = orgs.filter((org) => {
            if (!org || !org.status) return false;
            const statusStr = String(org.status).toLowerCase(); // Paksa jadi string
            return statusStr === "industry" || statusStr === "industri";
          });

          setUserOrganizations(filteredOrgs);

          // 2. LOGIKA AUTO-SELECT (MODE EDIT)
          if (editData) {
            const initialOrgId = String(
              editData.orgId || editData.organizationId || "",
            );
            const initialProjId = String(editData.projectId || "");

            // Set state organisasi yang terpilih
            setSelectedOrgId(initialOrgId);

            // Ambil daftar project untuk organisasi tersebut agar muncul di Select
            if (initialOrgId) {
              fetchProjectsForOrg(initialOrgId);
            }

            // Ambil daftar task untuk project tersebut
            if (initialProjId) {
              fetchTasksForProject(initialProjId);
            }

            // Isi data form lainnya
            setEntry({
              startDate: new Date(editData.startDate),
              endDate: new Date(editData.endDate),
              projectId: initialProjId,
              description: editData.description || "",
              tasks: Array.isArray(editData.tasks)
                ? editData.tasks.map((t) =>
                    typeof t === "string" ? { text: t, done: false } : t,
                  )
                : [],
              attachments: (editData.files || []).map((f) => ({
                url: f,
                name: f.split("/").pop(),
                isExisting: true,
              })),
            });
          } else {
            // MODE TAMBAH BARU (RESET)
            const today = new Date();
            setSelectedOrgId("");
            setUserProjects([]);
            setProjectTasks([]);
            setEntry({
              startDate: today,
              endDate: today,
              projectId: "",
              description: "",
              tasks: [],
              attachments: [],
            });
          }
        })
        .catch((err) => console.error("Error fetching data:", err));
    }
  }, [isOpen, editData]);

  const handleUpdate = (field, value) =>
    setEntry((prev) => ({ ...prev, [field]: value }));

  const handleToggleTask = (taskIndex) => {
    const newTasks = [...entry.tasks];
    newTasks[taskIndex].done = !newTasks[taskIndex].done;
    handleUpdate("tasks", newTasks);
  };

  const handleFileChange = (files) => {
    const newFiles = Array.from(files).map((file) => ({
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    handleUpdate("attachments", [...entry.attachments, ...newFiles]);
  };

  const handleSave = () =>
    onSave([{ ...entry, organizationId: selectedOrgId }]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[850px] p-0 overflow-hidden border-slate-200 shadow-2xl">
        <DialogHeader className="p-4 bg-slate-50 border-b border-slate-200 text-left">
          <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            {editData ? "Edit" : "Tambah"}{" "}
            <span className="text-orange-600">Logbook</span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-5 max-h-[75vh] overflow-y-auto space-y-5 text-left">
          <div className="flex flex-row items-end gap-2 flex-wrap">
            {/* SELECT ORGANISASI */}
            <div className="w-[160px] space-y-1">
              <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                Organisasi
              </Label>
              <Select
                value={selectedOrgId}
                onValueChange={(v) => {
                  setSelectedOrgId(v);
                  fetchProjectsForOrg(v);
                  handleUpdate("projectId", ""); // Reset project saat ganti org
                }}
              >
                <SelectTrigger className="h-8 bg-white border-slate-200 text-xs px-2">
                  <SelectValue placeholder="Pilih..." />
                </SelectTrigger>
                <SelectContent>
                  {userOrganizations.map((o) => (
                    <SelectItem key={o.id} value={String(o.id)}>
                      {o.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SELECT PROJECT */}
            <div className="w-[180px] space-y-1">
              <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                Project
              </Label>
              <Select
                value={entry.projectId}
                onValueChange={(v) => {
                  handleUpdate("projectId", v);
                  fetchTasksForProject(v);
                }}
                disabled={!selectedOrgId}
              >
                <SelectTrigger className="h-8 border-slate-200 text-xs px-2">
                  <SelectValue placeholder="Pilih..." />
                </SelectTrigger>
                <SelectContent>
                  {userProjects.map((p) => (
                    <SelectItem key={p.id} value={String(p.id)}>
                      {p.nama_project || p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-[140px] space-y-1">
              <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                Mulai
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-8 border-slate-200 px-2 text-xs"
                  >
                    <CalendarIcon className="mr-1 h-3 w-3 text-orange-500" />
                    {format(entry.startDate, "dd MMM yyyy", {
                      locale: idLocale,
                    })}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={entry.startDate}
                    onSelect={(d) => d && handleUpdate("startDate", d)}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="w-[140px] space-y-1">
              <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                Selesai
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-8 border-slate-200 px-2 text-xs"
                  >
                    <CalendarIcon className="mr-1 h-3 w-3 text-orange-500" />
                    {format(entry.endDate, "dd MMM yyyy", { locale: idLocale })}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={entry.endDate}
                    onSelect={(d) => d && handleUpdate("endDate", d)}
                    disabled={(date) => date < entry.startDate}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Separator className="bg-slate-100" />

          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
              Rincian Tugas
            </Label>
            <div
              className={`border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm transition-all ${entry.tasks.length === 0 ? "h-[60px]" : "max-h-[200px] overflow-y-auto"}`}
            >
              {entry.tasks.length > 0 ? (
                <div className="p-2 space-y-1">
                  {entry.tasks.map((task, tIdx) => (
                    <div
                      key={tIdx}
                      onClick={() => handleToggleTask(tIdx)}
                      className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-md cursor-pointer group transition-colors"
                    >
                      {task.done ? (
                        <CheckSquare className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Square className="h-4 w-4 text-slate-300 group-hover:text-orange-400" />
                      )}
                      <span
                        className={`text-sm ${task.done ? "text-slate-400 line-through" : "text-slate-700 font-medium"}`}
                      >
                        {task.text}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-[11px] text-slate-400 italic font-medium">
                  {entry.projectId
                    ? "Tidak ada tugas tersedia"
                    : "Pilih project terlebih dahulu"}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
              Deskripsi Aktivitas
            </Label>
            <Textarea
              placeholder="Tulis detail aktivitas..."
              className="border-slate-200 min-h-[120px] text-sm focus-visible:ring-orange-500 shadow-sm"
              value={entry.description}
              onChange={(e) => handleUpdate("description", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
              Lampiran
            </Label>
            <div className="flex flex-wrap gap-2 items-center">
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
                    onClick={() =>
                      handleUpdate(
                        "attachments",
                        entry.attachments.filter((_, i) => i !== attIdx),
                      )
                    }
                    className="text-slate-300 hover:text-red-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <label className="flex items-center gap-2 px-4 h-9 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-100 cursor-pointer text-slate-500 transition-all">
                <Paperclip className="h-4 w-4" />
                <span className="text-xs font-bold uppercase">Pilih File</span>
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFileChange(e.target.files)}
                />
              </label>
            </div>
          </div>
        </div>

        <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-slate-500 font-semibold text-xs uppercase tracking-wider"
          >
            Batal
          </Button>
          <Button
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 font-bold shadow-lg"
            onClick={handleSave}
            disabled={!selectedOrgId || !entry.projectId}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
