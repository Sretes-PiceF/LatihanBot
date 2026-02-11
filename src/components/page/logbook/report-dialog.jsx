"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Building2,
  Trash2,
  Edit,
  Clock,
  Calendar as CalendarIcon,
  CheckSquare,
  Square,
  FileText,
  PlusCircle,
  ExternalLink,
  FolderKanban,
  CheckCircle2,
} from "lucide-react";
import { format, isSameDay, isSameMonth, isSameYear } from "date-fns";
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
import { useDateFormatter } from "@/utils/formatDate";

export default function ReportDialog({
  isOpen,
  onOpenChange,
  editData,
  onDelete,
  onVerify,
  canDelete,
  locale,
  userOrganizations = [], // Default empty array to prevent crash
  userRole,
  orgStatus,
  onEdit,
}) {
  const [formData, setFormData] = useState({ tasks: [], files: [] });
  const [activeOrgStatus, setActiveOrgStatus] = useState(null);
  const { formatDate } = useDateFormatter();

  // Helper: Parse Task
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
      // Cek LocalStorage untuk status organisasi aktif
      if (typeof window !== "undefined") {
        const activeOrg = localStorage.getItem("maganghub_active_org");
        if (activeOrg) {
          try {
            const parsed = JSON.parse(activeOrg);
            // Pastikan lowercase agar konsisten
            setActiveOrgStatus(String(parsed.status || "").toLowerCase());
          } catch (e) {
            setActiveOrgStatus(null);
          }
        } else {
          setActiveOrgStatus(null);
        }
      }

      if (editData) {
        setFormData({
          ...editData,
          startDate: editData.startDate || editData.date,
          endDate: editData.endDate || editData.date,
          tasks: parseTasks(editData.tasks),
          files: editData.files || [],
          // Pastikan nama project/org tersimpan di state form agar tidak hilang
          project_name: editData.project_name,
          organization_name: editData.organization_name,
        });
      }
      console.log("Loaded Report Data:", editData);
    }
  }, [isOpen, editData]);

  // Logic: Nama Organisasi (Prioritas: Data Langsung > Cari ID > Default)
  const organizationName = useMemo(() => {
    return formData.organization_name || formData.name || "N/A";
  }, [formData.organization_name, formData.name]);

  // Logic: Nama Project (Prioritas: Data Langsung > Default)
  const projectName = useMemo(() => {
    return formData.project_name || formData.title || "N/A";
  }, [formData.project_name, formData.title]);

  if (!editData) return null;

  const isAdmin = userRole !== "member";
  // Cek status organisasi untuk tombol verify (fallback ke props jika localStorage gagal)
  const effectiveOrgStatus = activeOrgStatus || String(orgStatus).toLowerCase();
  const isIndustryContext = effectiveOrgStatus.includes("indust");

  const canModify = !formData.ver1 && !formData.ver2 && userRole === "member";
  const showDelete = canModify && canDelete;
  const showEdit = canModify;
  const showVerify = isAdmin && !formData.ver1 && isIndustryContext;

  // Logic Tampilan Header Berdasarkan Status LocalStorage
  const isPendidikanMode = activeOrgStatus === "pendidikan";
  const isIndustryMode =
    activeOrgStatus === "industry" || activeOrgStatus === "industri";
  const isGeneralMode = !activeOrgStatus; // Jika tidak ada di localstorage

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-[850px] p-0 overflow-hidden border-slate-200 shadow-2xl flex flex-col max-h-[90vh]">
        <DialogHeader className="p-4 bg-slate-50 border-b border-slate-200 text-left shrink-0">
          <DialogTitle className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            <span className="truncate">
              Detail <span className="text-orange-600">Logbook</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-5 max-h-[75vh] overflow-y-auto space-y-5 text-left">
          <div className="relative p-5 rounded-xl bg-slate-50/30 border border-slate-100 space-y-6">
            {/* HEADER BAR: TAMPILAN DINAMIS BERDASARKAN STATUS */}
            <div className="flex flex-row items-end gap-3 flex-wrap">
              {/* 1. ORGANISASI (Tampil jika Pendidikan atau General) */}
              {(isPendidikanMode || isGeneralMode) && (
                <div className="w-[200px] space-y-1">
                  <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                    Industri
                  </Label>
                  <div className="h-8 flex items-center border border-slate-200 bg-slate-50/50 rounded-md px-2 text-xs font-semibold text-slate-700 truncate">
                    <Building2 className="mr-1.5 h-3.5 w-3.5 text-orange-500 shrink-0" />
                    <span className="truncate">{organizationName}</span>
                  </div>
                </div>
              )}

              {/* 2. PROJECT (Tampil jika Industry atau General) */}
              {(isIndustryMode || isGeneralMode) && (
                <div className="w-[200px] space-y-1">
                  <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                    Proyek
                  </Label>
                  <div className="h-8 flex items-center border border-slate-200 bg-slate-50/50 rounded-md px-2 text-xs font-semibold text-slate-900 truncate">
                    <FolderKanban className="mr-1.5 h-3.5 w-3.5 text-orange-500 shrink-0" />
                    <span className="truncate">{projectName}</span>
                  </div>
                </div>
              )}

              {/* 3. TANGGAL / PERIODE (Selalu Tampil) */}
              <div className="w-fit space-y-1">
                <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                  Periode
                </Label>
                <div className="h-8 flex items-center border border-slate-200 bg-white rounded-md px-3 text-xs text-slate-700 font-medium shadow-sm">
                  <CalendarIcon className="mr-2 h-3.5 w-3.5 text-orange-500 shrink-0" />
                  <span>
                    {formatDate(formData.startDate, formData.endDate)}
                  </span>
                </div>
              </div>

              {/* 4. STATUS VERIFIKASI */}
            </div>
            <div className="space-y-1">
              <Label className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                Verifikasi
              </Label>
              <div className="flex items-end gap-3 ml-auto mb-0.5">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    className={`h-4 w-4 ${formData.ver1 ? "text-emerald-500" : "text-slate-300"}`}
                  />
                  <span className="text-[10px] font-bold uppercase text-slate-700 tracking-tight">
                    Industri
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    className={`h-4 w-4 ${formData.ver2 ? "text-emerald-500" : "text-slate-300"}`}
                  />
                  <span className="text-[10px] font-bold uppercase text-slate-700 tracking-tight">
                    Pendidikan
                  </span>
                </div>
              </div>
            </div>

            <Separator className="bg-slate-200/50" />

            {/* RINCIAN TUGAS */}
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                Rincian Tugas
              </Label>
              <div
                className={`border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm transition-all ${formData.tasks.length === 0 ? "h-[60px]" : "max-h-[180px] overflow-y-auto"}`}
              >
                {formData.tasks.length > 0 ? (
                  <div className="p-2 space-y-1">
                    {formData.tasks.map((task, tIdx) => (
                      <div
                        key={tIdx}
                        className="flex items-center gap-1 p-1 bg-slate-50/30 group rounded-md"
                      >
                        <span className="text-sm font-medium"> - </span>
                        <span className={`text-sm font-medium text-slate-700`}>
                          {task.text}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-[11px] text-slate-400 italic font-medium">
                    Belum ada tugas.
                  </div>
                )}
              </div>
            </div>

            {/* AKTIVITAS */}
            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                Deskripsi Aktivitas
              </Label>
              <div className="border border-slate-200 min-h-[30px] max-h-[120px] px-4 py-2 text-[13px] bg-white rounded-xl text-slate-700 shadow-sm leading-relaxed whitespace-pre-wrap">
                {formData.description || "Tidak ada deskripsi."}
              </div>
            </div>

            {/* LAMPIRAN */}
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                Lampiran
              </Label>
              <div className="flex flex-wrap gap-2">
                {formData.files.length > 0 ? (
                  formData.files.map((src, i) => (
                    <a
                      key={i}
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 pl-3 pr-2 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-orange-300 transition-all group"
                    >
                      <FileText className="h-4 w-4 text-orange-500" />
                      <span className="text-[11px] font-semibold text-slate-600 truncate max-w-[100px]">
                        File {i + 1}
                      </span>
                      <ExternalLink className="h-3 w-3 text-slate-300" />
                    </a>
                  ))
                ) : (
                  <p className="text-[11px] text-slate-400 italic">
                    Tidak ada lampiran.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[9px] text-slate-400 font-medium px-1 uppercase tracking-tighter">
            <Clock className="h-3 w-3 text-orange-400" />
            <span>Tgl Lapor : {formatDate(formData.created_at)}</span>
          </div>
        </div>

        <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex flex-row items-center justify-between gap-2">
          <div>
            {showDelete && (
              <Button
                variant="ghost"
                className="text-red-500 hover:text-red-600 h-9 px-3 text-xs font-bold"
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
                className="border-slate-200 text-orange-700 h-9 px-3 text-xs font-bold"
                onClick={() => onEdit(editData)}
              >
                <Edit className="mr-2 h-4 w-4" /> Edit
              </Button>
            )}
            {showVerify && (
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white h-9 text-xs font-bold shadow-lg px-5"
                onClick={() => onVerify(editData.id)}
              >
                Verifikasi
              </Button>
            )}
            <Button
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="text-xs font-semibold text-slate-500 h-9 px-4"
            >
              Tutup
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
