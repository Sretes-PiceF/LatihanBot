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

// Komponen Skeleton yang meniru layout form
const FormSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    {/* Row 1: Selects & Dates */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-1.5 w-full">
          <div className="h-3 w-16 bg-slate-200 rounded shadow-sm" />
          <div className="h-9 w-full bg-slate-100 rounded-md border border-slate-200" />
        </div>
      ))}
    </div>

    <div className="h-px bg-slate-100 w-full" />

    {/* Row 2: Rincian Tugas */}
    <div className="space-y-2">
      <div className="h-3 w-24 bg-slate-200 rounded shadow-sm" />
      <div className="h-[120px] w-full bg-slate-50 rounded-lg border border-slate-100" />
    </div>

    {/* Row 3: Deskripsi */}
    <div className="space-y-2">
      <div className="h-3 w-32 bg-slate-200 rounded shadow-sm" />
      <div className="h-[80px] w-full bg-slate-50 rounded-lg border border-slate-100" />
    </div>

    {/* Row 4: Lampiran */}
    <div className="space-y-2">
      <div className="h-3 w-20 bg-slate-200 rounded shadow-sm" />
      <div className="flex gap-2">
        <div className="h-10 w-32 bg-slate-100 rounded-lg border-2 border-dashed border-slate-200" />
      </div>
    </div>
  </div>
);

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
  const [isInitializing, setIsInitializing] = useState(true);

  const [dialogStatus, setDialogStatus] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  const getSessionUserId = () => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("session_user");
      return session ? JSON.parse(session).id : null;
    }
    return null;
  };

  const fetchOrgs = async (userId) => {
    const res = await fetch(`/${locale}/api/organization?userId=${userId}`);
    const data = await res.json();
    const orgs = Array.isArray(data) ? data : data.data || [];
    return orgs.filter((org) => {
      const s = String(org.status || "").toLowerCase();
      return s === "industry" || s === "industri";
    });
  };

  const fetchProjects = async (orgId, userId) => {
    const res = await fetch(
      `/${locale}/api/project?orgId=${orgId}&userId=${userId}`,
    );
    const data = await res.json();
    return Array.isArray(data) ? data : data.data || [];
  };

  const fetchTasks = async (projectId) => {
    const res = await fetch(`/${locale}/api/tasks?projectId=${projectId}`);
    const data = await res.json();
    return Array.isArray(data) ? data : data.data || [];
  };

  useEffect(() => {
    const init = async () => {
      if (!isOpen) {
        setIsInitializing(true);
        return;
      }

      const userId = getSessionUserId();
      try {
        const orgs = await fetchOrgs(userId);
        setUserOrganizations(orgs);

        if (editData) {
          // MODE EDIT
          const orgIdStr = String(
            editData.orgId || editData.organizationId || "",
          );
          const projIdStr = String(editData.projectId || "");

          if (orgIdStr) {
            const projs = await fetchProjects(orgIdStr, userId);
            setUserProjects(projs);
          }

          if (projIdStr) {
            const tasks = await fetchTasks(projIdStr);
            setProjectTasks(tasks);
          }

          setSelectedOrgId(orgIdStr);
          setEntry({
            startDate: editData.startDate
              ? new Date(editData.startDate)
              : new Date(),
            endDate: editData.endDate ? new Date(editData.endDate) : new Date(),
            projectId: projIdStr,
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
          // MODE TAMBAH BARU (Otomatis pilih data pertama)
          if (orgs.length > 0) {
            const firstOrgId = String(orgs[0].id);
            setSelectedOrgId(firstOrgId);

            const projs = await fetchProjects(firstOrgId, userId);
            setUserProjects(projs);

            let firstProjId = "";
            let initialTasks = [];

            if (projs.length > 0) {
              firstProjId = String(projs[0].id);
              initialTasks = await fetchTasks(firstProjId);
              setProjectTasks(initialTasks);
            }

            setEntry({
              startDate: new Date(),
              endDate: new Date(),
              projectId: firstProjId,
              description: "",
              tasks: initialTasks.map((t) => ({
                text: t.name || t.title || t.task_name,
                done: false,
              })),
              attachments: [],
            });
          }
        }
      } catch (err) {
        console.error("Gagal load data logbook:", err);
      } finally {
        // Simulasi delay sedikit agar skeleton terlihat halus (opsional)
        setTimeout(() => setIsInitializing(false), 300);
      }
    };

    init();
  }, [isOpen, editData, locale]);

  const handleUpdate = (field, value) =>
    setEntry((prev) => ({ ...prev, [field]: value }));

  const handleOrgChange = async (val) => {
    setSelectedOrgId(val);
    handleUpdate("projectId", "");
    const projs = await fetchProjects(val, getSessionUserId());
    setUserProjects(projs);
  };

  const handleProjectChange = async (val) => {
    handleUpdate("projectId", val);
    const tasks = await fetchTasks(val);
    setProjectTasks(tasks);
  };

  const handleSave = () =>
    onSave([{ ...entry, organizationId: selectedOrgId }]);

  const showSuccess = () => {
    setDialogStatus({
      isOpen: true,
      type: "success",
      title: "Berhasil!",
      message: "Data Logbook Anda telah berhasil disimpan ke sistem.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-[850px] p-0 overflow-hidden border-slate-200 shadow-2xl flex flex-col max-h-[90vh]">
        <DialogHeader className="p-4 bg-slate-50 border-b border-slate-200 text-left shrink-0">
          <DialogTitle className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            <span className="truncate">
              {editData ? "Edit" : "Tambah"}{" "}
              <span className="text-orange-600">Logbook</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 sm:p-6 overflow-y-auto text-left flex-1">
          {isInitializing ? (
            <FormSkeleton />
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                {/* SELECT ORGANISASI */}
                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Industri
                  </Label>
                  <Select value={selectedOrgId} onValueChange={handleOrgChange}>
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
                    key={`select-proj-${selectedOrgId}`}
                    value={entry.projectId}
                    onValueChange={handleProjectChange}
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
                        {format(entry.endDate, "dd MMM yyyy", {
                          locale: idLocale,
                        })}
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
                  className={`border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm transition-all ${entry.tasks.length === 0 ? "h-[80px]" : "max-h-[200px] overflow-y-auto"}`}
                >
                  {entry.tasks.length > 0 ? (
                    <div className="p-2 space-y-1">
                      {entry.tasks.map((task, tIdx) => (
                        <div
                          key={tIdx}
                          onClick={() => {
                            const newTasks = [...entry.tasks];
                            newTasks[tIdx].done = !newTasks[tIdx].done;
                            handleUpdate("tasks", newTasks);
                          }}
                          className="flex items-start gap-1 p-1 hover:bg-slate-50 rounded-md cursor-pointer group transition-colors"
                        >
                          {task.done ? (
                            <CheckSquare className="h-5 w-5 shrink-0 text-emerald-500" />
                          ) : (
                            <Square className="h-5 w-5 shrink-0 text-slate-300 group-hover:text-orange-400" />
                          )}
                          <span className="text-sm leading-tight font-medium text-slate-700">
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
                    <span className="text-xs font-bold uppercase">
                      Tambah File
                    </span>
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files).map(
                          (file) => ({
                            file,
                            name: file.name,
                            url: URL.createObjectURL(file),
                          }),
                        );
                        handleUpdate("attachments", [
                          ...entry.attachments,
                          ...files,
                        ]);
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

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
            disabled={isInitializing || !selectedOrgId || !entry.projectId}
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
      />
    </Dialog>
  );
}
