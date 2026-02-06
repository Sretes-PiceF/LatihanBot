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
  Calendar as CalendarIcon,
  CheckSquare,
  Square,
  FileText,
  PlusCircle,
  ExternalLink,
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
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ReportDialog({
  isOpen,
  onOpenChange,
  editData,
  onDelete,
  onVerify,
  canDelete,
  locale,
  orgGroups,
  userRole,
  orgStatus,
  onEdit, // Fungsi untuk pindah ke mode edit di komponen utama
}) {
  const [formData, setFormData] = useState({ tasks: [], files: [] });
  const [viewMode, setViewMode] = useState("");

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

  useEffect(() => {
    if (isOpen) {
      // Ambil view mode dari localStorage
      const mode = localStorage.getItem("maganghub_view_mode") || "";
      setViewMode(mode);

      if (editData) {
        setFormData({
          ...editData,
          startDate: editData.startDate || editData.date,
          endDate: editData.endDate || editData.date,
          groupId: String(editData.group_id || editData.groupId || ""),
          tasks: parseTasks(editData.tasks),
          files: editData.files || [],
        });
      }
    }
  }, [isOpen, editData]);

  if (!editData) return null;

  const isAdmin = userRole !== "member";
  const isIndustry = orgStatus === "industry" || orgStatus === "industri";
  const canModify = !formData.ver1 && !formData.ver2 && userRole === "member";

  const showDelete = canModify && canDelete;
  const showEdit = canModify;
  const showVerify = isAdmin && !formData.ver1 && isIndustry;

  const hasActions = showDelete || showEdit || showVerify;

  const formatDateSafe = (dateStr) => {
    if (!dateStr) return "Pilih Tanggal";
    try {
      return format(new Date(dateStr), "dd MMM yyyy", { locale: idLocale });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[750px] p-0 overflow-hidden border-slate-200 shadow-2xl">
        <DialogHeader className="p-5 bg-slate-50/80 border-b border-slate-200 text-left">
          <div className="text-left">
            <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
              <PlusCircle className="text-orange-600 h-5 w-5" />
              Detail <span className="text-orange-600">Logbook</span>
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-8 text-left">
          <div className="relative p-4 rounded-xl bg-slate-50/30 border border-slate-100 space-y-5">
            {/* BARIS 1: INSTANSI (HANYA TAMPIL JIKA MODE PERSONAL) */}
            {viewMode === "personal" && (
              <div className="space-y-1.5 animate-in fade-in duration-300">
                <Label className="text-[10px] font-bold uppercase text-orange-600 tracking-widest flex items-center gap-1.5">
                  <Building2 className="h-3 w-3" /> Instansi / Organisasi
                </Label>
                <div className="flex items-center gap-3 p-3 bg-orange-50/50 border border-orange-100 rounded-lg shadow-sm">
                  <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center border border-orange-200 shrink-0">
                    <Building2 className="h-4 w-4 text-orange-500" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900 leading-none">
                      {formData.organization_name || formData.org_name || "N/A"}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter mt-1">
                      Target Laporan Terdaftar
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* BARIS 2: TANGGAL, GROUP, & STATUS VERIFIKASI */}
            <div className="flex flex-wrap gap-4 items-end">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Mulai
                </Label>
                <div className="w-36 flex items-center gap-2 border-slate-200 h-10 px-3 bg-white rounded-md border text-sm text-slate-700 shadow-sm">
                  <CalendarIcon className="h-4 w-4 text-orange-500" />
                  {formatDateSafe(formData.startDate)}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Selesai
                </Label>
                <div className="w-36 flex items-center gap-2 border-slate-200 h-10 px-3 bg-white rounded-md border text-sm text-slate-700 shadow-sm">
                  <CalendarIcon className="h-4 w-4 text-orange-500" />
                  {formatDateSafe(formData.endDate)}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Group
                </Label>
                <div className="w-52 flex items-center gap-2 border-slate-200 h-10 px-3 bg-white rounded-md border text-sm text-slate-700 font-medium shadow-sm">
                  <Briefcase className="h-4 w-4 text-orange-500" />
                  <span className="truncate">
                    {orgGroups?.find((g) => String(g.id) === formData.groupId)
                      ?.title ||
                      formData.group_name ||
                      "N/A"}
                  </span>
                </div>
              </div>

              <div className="flex flex-row gap-2 mb-1.5">
                <Badge
                  variant={formData.ver1 ? "default" : "outline"}
                  className={
                    formData.ver1
                      ? "bg-emerald-500 text-white border-none h-7 px-2"
                      : "text-slate-400 border-slate-200 text-[10px] h-7 px-2"
                  }
                >
                  {formData.ver1 ? "Industri Verified" : "Industri Pending"}
                </Badge>
                <Badge
                  variant={formData.ver2 ? "default" : "outline"}
                  className={
                    formData.ver2
                      ? "bg-blue-500 text-white border-none h-7 px-2"
                      : "text-slate-400 border-slate-200 text-[10px] h-7 px-2"
                  }
                >
                  {formData.ver2 ? "Sekolah Verified" : "Sekolah Pending"}
                </Badge>
              </div>
            </div>

            {/* TUGAS */}
            <div className="space-y-3">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                Tugas
              </Label>
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                <div className="p-2 space-y-1 max-h-[200px] overflow-y-auto bg-slate-50/30">
                  {Array.isArray(formData.tasks) &&
                  formData.tasks.length > 0 ? (
                    formData.tasks.map((task, tIdx) => (
                      <div
                        key={tIdx}
                        className="flex items-center gap-3 p-2 bg-white border border-slate-100 rounded-lg shadow-sm"
                      >
                        {task.done ? (
                          <CheckSquare className="h-5 w-5 text-emerald-500 shrink-0" />
                        ) : (
                          <Square className="h-5 w-5 text-slate-300 shrink-0" />
                        )}
                        <span
                          className={`text-sm flex-grow ${task.done ? "text-slate-400 line-through" : "text-slate-700 font-medium"}`}
                        >
                          {task.text}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="py-6 text-center text-xs text-slate-400 italic">
                      Belum ada rincian tugas.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* DESKRIPSI */}
            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                Deskripsi Aktivitas
              </Label>
              <div className="border-slate-200 min-h-[100px] p-3 text-sm bg-white rounded-md border text-slate-700 shadow-sm leading-relaxed italic">
                "{formData.description || "Tidak ada rincian deskripsi."}"
              </div>
            </div>

            {/* LAMPIRAN */}
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                Lampiran
              </Label>
              <div className="flex flex-wrap gap-2.5 items-center">
                {Array.isArray(formData.files) && formData.files.length > 0 ? (
                  formData.files.map((src, i) => (
                    <a
                      key={i}
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 pl-3 pr-2 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-orange-300 hover:bg-orange-50/50 transition-all cursor-pointer group"
                    >
                      <FileText className="h-4 w-4 text-orange-500" />
                      <span className="text-xs font-semibold text-slate-600 truncate max-w-[150px] group-hover:text-orange-700">
                        Lampiran #{i + 1}
                      </span>
                      <ExternalLink className="h-3 w-3 text-slate-300 group-hover:text-orange-400" />
                    </a>
                  ))
                ) : (
                  <div className="flex items-center gap-2 text-slate-400 italic text-xs p-2 border border-dashed border-slate-200 rounded-lg w-full">
                    <Paperclip className="h-3.5 w-3.5" /> Tidak ada file
                    dilampirkan.
                  </div>
                )}
              </div>
            </div>
          </div>

          <Separator className="bg-slate-100" />

          {/* METADATA LOGS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 px-1">
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
              <Clock className="h-3.5 w-3.5 text-orange-400" />
              <span>
                DIBUAT:{" "}
                {formData.created_at
                  ? format(new Date(formData.created_at), "dd/MM/yyyy HH:mm")
                  : "-"}
              </span>
            </div>
            {formData.ver1 && (
              <div className="flex items-center gap-2 text-[10px] text-emerald-600 font-bold uppercase tracking-tight">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  Verified Industri: {formatDateSafe(formData.ver1_at)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        {hasActions && (
          <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex flex-row items-center justify-between gap-2">
            <div className="flex gap-2">
              {showDelete && (
                <Button
                  variant="ghost"
                  className="text-red-500 hover:text-red-600 hover:bg-red-50 h-9 px-3 text-xs font-bold"
                  onClick={() => onDelete(editData.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" /> Hapus
                </Button>
              )}
            </div>

            <div className="flex gap-2">
              {showEdit && (
                <Button
                  variant="outline"
                  className="border-slate-200 text-orange-700 hover:bg-orange-50 h-9 px-3 text-xs font-bold"
                  onClick={() => onEdit(editData)}
                >
                  <Edit className="mr-2 h-4 w-4" /> Edit
                </Button>
              )}

              {showVerify && (
                <Button
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8 h-10 text-sm font-bold shadow-lg transition-transform active:scale-95"
                  onClick={() => onVerify(editData.id)}
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Verifikasi
                </Button>
              )}

              <Button
                variant="ghost"
                onClick={() => onOpenChange(false)}
                className="text-sm font-semibold text-slate-500 hover:bg-slate-100 px-5 h-9"
              >
                Tutup
              </Button>
            </div>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
