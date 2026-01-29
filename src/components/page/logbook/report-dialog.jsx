"use client";

import React, { useState, useEffect } from "react";
import { X, Building2, Briefcase, ImageIcon, Trash2 } from "lucide-react";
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

// Gunakan export default agar sesuai dengan cara kamu meng-importnya
export default function ReportDialog({
  isOpen,
  onOpenChange,
  editData,
  onDelete,
  canDelete,
  locale,
  orgGroups,
}) {
  const [entries, setEntries] = useState([
    {
      id: Date.now(),
      groupId: "",
      tasks: [],
      description: "",
      previews: [],
      ver1: false,
      ver2: false,
    },
  ]);

  useEffect(() => {
    if (isOpen && editData) {
      // Logic parsing task list (string to array atau sebaliknya)
      let parsedTasks = [];
      if (Array.isArray(editData.tasks)) {
        parsedTasks = editData.tasks;
      } else if (typeof editData.tasks === "string") {
        parsedTasks = editData.tasks.split("\n").filter((t) => t.trim() !== "");
      }

      setEntries([
        {
          id: editData.id,
          date: editData.date,
          orgName: editData.org_name,
          groupId: editData.group_id || "",
          tasks: parsedTasks,
          description: editData.description || "",
          previews: editData.screenshots || editData.files || [],
          ver1: editData.ver1 || false,
          ver2: editData.ver2 || false,
        },
      ]);
    }
  }, [isOpen, editData]);

  if (!editData) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden gap-0 border-orange-100 shadow-2xl">
        {/* HEADER */}
        <DialogHeader className="p-6 pb-4 bg-orange-50/50 border-b border-orange-100">
          <div className="flex justify-between items-start">
            <div className="text-left">
              <DialogTitle className="text-xl font-bold text-slate-900">
                Detail <span className="text-orange-600">Laporan Harian</span>
              </DialogTitle>
              <DialogDescription className="text-orange-700 font-medium mt-1">
                {entries[0].date
                  ? format(new Date(entries[0].date), "eeee, dd MMMM yyyy", {
                      locale: idLocale,
                    })
                  : "-"}
              </DialogDescription>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <Badge
                variant={entries[0].ver1 ? "default" : "outline"}
                className={
                  entries[0].ver1
                    ? "bg-emerald-500 hover:bg-emerald-600 border-none text-white"
                    : "text-slate-400 border-slate-200"
                }
              >
                {entries[0].ver1 ? "Industri Verified" : "Industri Pending"}
              </Badge>
              <Badge
                variant={entries[0].ver2 ? "default" : "outline"}
                className={
                  entries[0].ver2
                    ? "bg-blue-500 hover:bg-blue-600 border-none text-white"
                    : "text-slate-400 border-slate-200"
                }
              >
                {entries[0].ver2 ? "Sekolah Verified" : "Sekolah Pending"}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {/* TEMPAT MAGANG & PROJECT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
                Tempat Magang
              </Label>
              <div className="flex items-center gap-2 p-3 rounded-lg border border-orange-100 bg-white">
                <Building2 className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-semibold text-slate-700">
                  {entries[0].orgName || "Tidak diketahui"}
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
                Project / Group
              </Label>
              <div className="flex items-center gap-2 p-3 rounded-lg border border-orange-100 bg-white">
                <Briefcase className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-semibold text-slate-700">
                  {orgGroups.find(
                    (g) => String(g.id) === String(entries[0].groupId),
                  )?.title || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* DESKRIPSI */}
          <div className="space-y-2 text-left">
            <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
              Deskripsi Aktivitas
            </Label>
            <div className="p-4 rounded-xl bg-orange-50/30 border border-orange-100 text-sm text-slate-700 leading-relaxed italic">
              "
              {entries[0].description ||
                "Tidak ada deskripsi detail pekerjaan."}
              "
            </div>
          </div>

          {/* LIST TUGAS */}
          <div className="space-y-2 text-left">
            <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
              Daftar Tugas / Hasil
            </Label>
            <div className="grid grid-cols-1 gap-2">
              {entries[0].tasks.length > 0 ? (
                entries[0].tasks.map((task, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50/50 text-sm text-slate-600"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                    {task}
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 italic">
                  Tidak ada daftar tugas.
                </p>
              )}
            </div>
          </div>

          {/* LAMPIRAN */}
          <div className="space-y-2 text-left">
            <Label className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">
              Lampiran / Bukti Foto
            </Label>
            <div className="flex flex-wrap gap-3 mt-1">
              {entries[0].previews.length > 0 ? (
                entries[0].previews.map((src, i) => (
                  <div
                    key={i}
                    className="relative group w-24 h-24 rounded-xl overflow-hidden border-2 border-orange-50 shadow-sm transition-transform hover:scale-105"
                  >
                    <img
                      src={src}
                      className="w-full h-full object-cover"
                      alt={`Lampiran ${i + 1}`}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ImageIcon className="text-white h-5 w-5" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="w-full p-4 rounded-lg border border-dashed border-orange-200 text-center text-xs text-slate-400">
                  Tidak ada lampiran foto.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <DialogFooter className="p-4 border-t bg-orange-50/20 flex sm:justify-between items-center gap-2">
          {canDelete && (
            <Button
              variant="ghost"
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={() => onDelete(editData.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" /> Hapus Laporan
            </Button>
          )}
          <Button
            variant="outline"
            className="border-orange-200 text-orange-700 hover:bg-orange-100 ml-auto"
            onClick={() => onOpenChange(false)}
          >
            Tutup
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
