"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Building2,
  Briefcase,
  Paperclip,
  Trash2,
  Edit,
  CheckCircle2,
  Plus,
  Clock,
  User,
} from "lucide-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function ReportDialog({
  isOpen,
  onOpenChange,
  editData,
  onDelete,
  onSave,
  onVerify,
  canDelete,
  locale,
  orgGroups,
  userRole = "member",
  orgStatus = "industry",
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    if (isOpen && editData) {
      setIsEditing(false);
      const parsedTasks = Array.isArray(editData.tasks)
        ? editData.tasks.join("\n")
        : editData.tasks || "";

      setFormData({
        ...editData,
        // Fallback: Jika 'date' tidak ada, gunakan 'startDate' dari API
        date: editData.date || editData.startDate,
        groupId: String(editData.groupId || ""),
        tasks: parsedTasks,
      });

      if (editData.groupId) fetchTasksForGroup(editData.groupId);
    }
  }, [isOpen, editData]);

  const fetchTasksForGroup = (groupId) => {
    fetch(`/${locale}/api/tasks?groupId=${groupId}`)
      .then((res) => res.json())
      .then(setCompletedTasks)
      .catch(() => setCompletedTasks([]));
  };

  const handleUpdateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAutoFill = (taskName) => {
    const current = formData.tasks || "";
    if (!current.includes(taskName)) {
      const newVal = current ? `${current}\n- ${taskName}` : `- ${taskName}`;
      handleUpdateField("tasks", newVal);
    }
  };

  // PERBAIKAN: Hanya cek editData. formData.date mungkin belum terisi saat render pertama.
  if (!editData) return null;

  const isAdmin = userRole !== "member";
  const isIndustry = orgStatus === "industry" || orgStatus === "industri";
  const canModify =
    !formData.ver1 && !formData.ver2 && isIndustry && userRole === "member";

  // Helper untuk format tanggal aman
  const formatDateSafe = (dateStr, formatStr = "dd MMMM yyyy HH:mm") => {
    if (!dateStr) return "-";
    try {
      return format(new Date(dateStr), formatStr, { locale: idLocale });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden gap-0 border-orange-100 shadow-2xl">
        {/* HEADER */}
        <DialogHeader className="p-6 pb-4 bg-orange-50/50 border-b border-orange-100">
          <div className="flex justify-between items-start">
            <div className="text-left">
              <DialogTitle className="text-xl font-bold text-slate-900 uppercase">
                {isEditing ? "Edit" : "Detail"} LogBook
              </DialogTitle>
              <DialogDescription className="text-orange-700 font-medium mt-1">
                {formatDateSafe(formData.date || formData.startDate, "eeee, dd MMMM yyyy")}
              </DialogDescription>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <Badge
                variant={formData.ver1 ? "default" : "outline"}
                className={
                  formData.ver1
                    ? "bg-emerald-500 text-white border-none"
                    : "text-slate-400 border-slate-200"
                }
              >
                {formData.ver1 ? "Industri Verified" : "Industri Pending"}
              </Badge>
              <Badge
                variant={formData.ver2 ? "default" : "outline"}
                className={
                  formData.ver2
                    ? "bg-blue-500 text-white border-none"
                    : "text-slate-400 border-slate-200"
                }
              >
                {formData.ver2 ? "Sekolah Verified" : "Sekolah Pending"}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6 text-left transition-all">
          {/* GRID: TEMPAT MAGANG & PROJECT (POSISI TETAP) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
                Tempat Magang
              </Label>
              <div className="flex items-center gap-2 p-3 rounded-lg border border-orange-100 bg-slate-50/50">
                <Building2 className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-semibold text-slate-700">
                  {formData.org_name || "N/A"}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
                Group
              </Label>
              {isEditing ? (
                <Select
                  value={formData.groupId}
                  onValueChange={(val) => {
                    handleUpdateField("groupId", val);
                    fetchTasksForGroup(val);
                  }}
                >
                  <SelectTrigger className="bg-white border-orange-200 h-[46px]">
                    <SelectValue placeholder="Pilih Group..." />
                  </SelectTrigger>
                  <SelectContent>
                    {orgGroups?.map((g) => (
                      <SelectItem key={g.id} value={String(g.id)}>
                        {g.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="flex items-center gap-2 p-3 rounded-lg border border-orange-100 bg-white">
                  <Briefcase className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    {orgGroups?.find((g) => String(g.id) === formData.groupId)
                      ?.title ||
                      formData.group_name ||
                      "N/A"}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* DESKRIPSI (POSISI TETAP) */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
              Deskripsi Aktivitas
            </Label>
            {isEditing ? (
              <Textarea
                className="border-orange-200 focus:ring-orange-500 min-h-[80px]"
                value={formData.description}
                onChange={(e) =>
                  handleUpdateField("description", e.target.value)
                }
              />
            ) : (
              <div className="p-4 rounded-xl bg-orange-50/30 border border-orange-100 text-sm text-slate-700 leading-relaxed italic">
                "{formData.description || "Tidak ada rincian deskripsi."}"
              </div>
            )}
          </div>

          {/* LIST TUGAS (POSISI TETAP) */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
              Daftar Tugas / Hasil
            </Label>
            {isEditing ? (
              <div className="space-y-3">
                {completedTasks.length > 0 && (
                  <div className="flex flex-wrap gap-2 pb-1">
                    {completedTasks.map((t) => (
                      <Badge
                        key={t.id}
                        variant="secondary"
                        className="cursor-pointer font-normal bg-orange-50 text-orange-700 border-none"
                        onClick={() => handleAutoFill(t.name)}
                      >
                        + {t.name}
                      </Badge>
                    ))}
                  </div>
                )}
                <Textarea
                  className="min-h-[120px] border-orange-200 font-mono text-sm"
                  value={formData.tasks}
                  onChange={(e) => handleUpdateField("tasks", e.target.value)}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {formData.tasks ? (
                  formData.tasks.split("\n").map((task, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-2.5 rounded-lg border border-slate-100 bg-slate-50/50 text-sm text-slate-600"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      {task}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    Tidak ada daftar tugas.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* LAMPIRAN (POSISI TETAP) */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
              Lampiran (File/Foto)
            </Label>
            <div className="flex flex-wrap gap-3">
              {(formData.files || []).map((src, i) => (
                <div
                  key={i}
                  className="relative group w-20 h-20 rounded-lg overflow-hidden border-2 border-orange-50 shadow-sm"
                >
                  <img
                    src={src}
                    className="w-full h-full object-cover"
                    alt="prev"
                  />
                  {isEditing && (
                    <button
                      onClick={() =>
                        handleUpdateField(
                          "files",
                          formData.files.filter((_, idx) => idx !== i),
                        )
                      }
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4 text-white" />
                    </button>
                  )}
                </div>
              ))}
              {isEditing && (
                <label className="w-20 h-20 rounded-lg border-dashed border-2 border-orange-200 flex items-center justify-center cursor-pointer hover:bg-orange-50 text-orange-400">
                  <Plus className="h-5 w-5" />
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const newFiles = Array.from(e.target.files).map((f) =>
                        URL.createObjectURL(f),
                      );
                      handleUpdateField("files", [
                        ...(formData.files || []),
                        ...newFiles,
                      ]);
                    }}
                  />
                </label>
              )}
              {!isEditing && formData.files?.length === 0 && (
                <p className="text-xs text-slate-400 italic">
                  Tidak ada lampiran.
                </p>
              )}
            </div>
          </div>

          {/* METADATA / LOGS (READ-ONLY) */}
          {!isEditing && (
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6">
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <Clock className="h-3 w-3 text-orange-400" />
                <span>Dibuat: {formatDateSafe(formData.created_at)}</span>
              </div>
              {formData.ver1 && (
                <div className="flex items-center gap-2 text-[11px] text-emerald-600">
                  <User className="h-3 w-3" />
                  <span>
                    Verif Industri oleh ID:{formData.ver1_by} (
                    {formatDateSafe(formData.ver1_at)})
                  </span>
                </div>
              )}
              {formData.ver2 && (
                <div className="flex items-center gap-2 text-[11px] text-blue-600">
                  <User className="h-3 w-3" />
                  <span>
                    Verif Sekolah oleh ID:{formData.ver2_by} (
                    {formatDateSafe(formData.ver2_at)})
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <DialogFooter className="p-4 border-t bg-orange-50/20 flex flex-row items-center gap-2 sm:justify-between">
          <div className="flex gap-2">
            {!isEditing ? (
              <>
                {(isAdmin || (canModify && canDelete)) && (
                  <Button
                    variant="ghost"
                    className="text-red-500 hover:text-red-600 hover:bg-red-50 h-9 px-3"
                    onClick={() => onDelete(editData.id)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Hapus
                  </Button>
                )}
                {canModify && (
                  <Button
                    variant="outline"
                    className="border-orange-200 text-orange-700 hover:bg-orange-50 h-9 px-3"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                )}
              </>
            ) : (
              <Button
                variant="ghost"
                className="text-slate-500 hover:bg-slate-100 h-9 px-3"
                onClick={() => setIsEditing(false)}
              >
                Batal
              </Button>
            )}
          </div>

          <div className="flex gap-2">
            {isEditing ? (
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white h-9 px-6 shadow-md"
                onClick={() => {
                  onSave(formData);
                  setIsEditing(false);
                }}
              >
                <CheckCircle2 className="mr-2 h-4 w-4" /> Simpan Perubahan
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="h-9 px-3 text-slate-600"
                  onClick={() => onOpenChange(false)}
                >
                  Tutup
                </Button>
                {isAdmin && (
                  <Button
                    className="bg-orange-600 hover:bg-orange-700 text-white h-9 px-4 shadow-md"
                    onClick={() => onVerify(editData.id)}
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />{" "}
                    {isIndustry ? "Verifikasi Industri" : "Verifikasi Sekolah"}
                  </Button>
                )}
              </>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}