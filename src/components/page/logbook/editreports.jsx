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
import StatusDialog from "@/components/status-dialog";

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
  // fungsi untuk alert dialog
  const [dialogStatus, setDialogStatus] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  const showSuccess = () => {
    setDialogStatus({
      isOpen: true,
      type: "success",
      title: "Berhasil!",
      message: "Data Logbook Anda telah berhasil disimpan ke sistem.",
    });
  };

  const showError = () => {
    setDialogStatus({
      isOpen: true,
      type: "error",
      title: "Gagal!",
      message:
        "Terjadi kesalahan koneksi. Silahkan coba lampirkan file kembali.",
    });
  };

  const showConfirmDelete = () => {
    setDialogStatus({
      isOpen: true,
      type: "confirm",
      title: "Hapus Data?",
      message:
        "Apakah Anda yakin ingin menghapus proyek ini? Tindakan ini tidak bisa dibatalkan.",
      showSecondaryButton: true,
      onPrimaryAction: () => console.log("Data dihapus!"),
    });
  };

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
      <DialogContent className="w-[95vw] sm:max-w-[850px] p-0 overflow-hidden border-slate-200 shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <DialogHeader className="p-4 bg-slate-50 border-b border-slate-200 text-left shrink-0">
          <DialogTitle className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            <span className="truncate">
              {editData ? "Edit" : "Tambah"}{" "}
              <span className="text-orange-600">Logbook</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable Content Container */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-left flex-1">
          {/* Grid Layout untuk Input Utama */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            {/* SELECT ORGANISASI */}
            <div className="space-y-1.5 w-full">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                Industri
              </Label>
              <Select
                value={selectedOrgId}
                onValueChange={(v) => {
                  setSelectedOrgId(v);
                  fetchProjectsForOrg(v);
                  handleUpdate("projectId", "");
                }}
              >
                <SelectTrigger className="h-9 w-full bg-white border-slate-200 text-sm px-3">
                  <SelectValue placeholder="Pilih Industri" />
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
            <div className="space-y-1.5 w-full">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                Proyek
              </Label>
              <Select
                value={entry.projectId}
                onValueChange={(v) => {
                  handleUpdate("projectId", v);
                  fetchTasksForProject(v);
                }}
                disabled={!selectedOrgId}
              >
                <SelectTrigger className="h-9 w-full border-slate-200 text-sm px-3">
                  <SelectValue placeholder="Pilih Proyek" />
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

            {/* DATE START */}
            <div className="space-y-1.5 w-full">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                Mulai
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-9 border-slate-200 px-3 text-sm font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                    {format(entry.startDate, "dd MMM yyyy", {
                      locale: idLocale,
                    })}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={entry.startDate}
                    onSelect={(d) => d && handleUpdate("startDate", d)}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* DATE END */}
            <div className="space-y-1.5 w-full">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                Selesai
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-9 border-slate-200 px-3 text-sm font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                    {format(entry.endDate, "dd MMM yyyy", { locale: idLocale })}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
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

          {/* Rincian Tugas */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
              Rincian Tugas
            </Label>
            <div
              className={`border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm transition-all ${
                entry.tasks.length === 0
                  ? "h-[80px]"
                  : "max-h-[200px] overflow-y-auto"
              }`}
            >
              {entry.tasks.length > 0 ? (
                <div className="p-2 space-y-1">
                  {entry.tasks.map((task, tIdx) => (
                    <div
                      key={tIdx}
                      onClick={() => handleToggleTask(tIdx)}
                      className="flex items-start gap-1 p-1 hover:bg-slate-50 rounded-md cursor-pointer group transition-colors"
                    >
                      {task.done ? (
                        <CheckSquare className="h-5 w-5 shrink-0 text-emerald-500" />
                      ) : (
                        <Square className="h-5 w-5 shrink-0 text-slate-300 group-hover:text-orange-400" />
                      )}
                      <span
                        className={`text-sm leading-tight font-medium text-slate-700`}
                      >
                        {task.text}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-[12px] text-slate-400 italic font-medium p-4 text-center">
                  {entry.projectId
                    ? "Tidak ada tugas tersedia"
                    : "Pilih project terlebih dahulu"}
                </div>
              )}
            </div>
          </div>

          {/* Deskripsi Aktivitas */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
              Deskripsi Aktivitas
            </Label>
            <Textarea
              placeholder="Tulis detail aktivitas..."
              className="border-slate-200 min-h-[30px] max-h-[200px] text-sm focus-visible:ring-orange-500 shadow-sm"
              value={entry.description}
              onChange={(e) => handleUpdate("description", e.target.value)}
            />
          </div>

          {/* Lampiran */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
              Lampiran
            </Label>
            <div className="flex flex-wrap gap-2 items-center">
              {entry.attachments.map((att, attIdx) => (
                <div
                  key={attIdx}
                  className="flex items-center gap-2 pl-3 pr-2 py-2 bg-white border border-slate-200 rounded-lg shadow-sm w-full sm:w-auto"
                >
                  <FileText className="h-4 w-4 text-orange-500 shrink-0" />
                  <span className="text-xs font-semibold text-slate-600 truncate flex-1 sm:max-w-[150px]">
                    {att.name}
                  </span>
                  <button
                    onClick={() =>
                      handleUpdate(
                        "attachments",
                        entry.attachments.filter((_, i) => i !== attIdx),
                      )
                    }
                    className="text-slate-300 hover:text-red-500 p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <label className="flex items-center justify-center gap-2 px-4 h-10 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-100 cursor-pointer text-slate-500 transition-all w-full sm:w-auto">
                <Paperclip className="h-4 w-4" />
                <span className="text-xs font-bold uppercase">Tambah File</span>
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

        {/* Footer */}
        <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex flex-row items-center justify-end gap-3 shrink-0">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-slate-500 font-semibold text-xs uppercase tracking-wider flex-1 sm:flex-none"
          >
            Batal
          </Button>
          <Button
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 font-bold shadow-lg flex-1 sm:flex-none"
            onClick={() => {
              handleSave();
              showSuccess();
            }}
            disabled={!selectedOrgId || !entry.projectId}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
      <StatusDialog
        isOpen={dialogStatus.isOpen}
        onOpenChange={(open) =>
          setDialogStatus((prev) => ({ ...prev, isOpen: open }))
        }
        type={dialogStatus.type}
        title={dialogStatus.title}
        message={dialogStatus.message}
        showSecondaryButton={dialogStatus.showSecondaryButton}
        onPrimaryAction={dialogStatus.onPrimaryAction}
      />
    </Dialog>
  );
}
