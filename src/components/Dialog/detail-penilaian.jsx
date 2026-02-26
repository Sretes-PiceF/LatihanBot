"use client";

import React, { useState, useEffect } from "react";
import {
  PlusCircle,
  User,
  Star,
  Award,
  FileText,
  MessageSquare,
  Loader2,
  Info,
  UserCheck,
} from "lucide-react";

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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function EvaluationDetailDialog({
  isOpen,
  onOpenChange,
  data,
  users = [],
  onSave,
  getUser,
}) {
  const [loading, setLoading] = useState(false);
  const [canEdit, setCanEdit] = useState(false);
  const [formData, setFormData] = useState({
    user_id: "",
    category: "",
    value_number: "",
    value_alphabet: "",
    description: "",
    note: "",
  });

  // 1. Cek Session & Inisialisasi Data
  useEffect(() => {
    if (data && isOpen) {
      // Ambil session user dari localStorage
      const sessionData = localStorage.getItem("session_user");
      if (sessionData) {
        const session = JSON.parse(sessionData);
        // Jika ID pembuat penilaian sama dengan ID session, maka boleh edit
        setCanEdit(String(data.created_by) === String(session.id));
      }

      setFormData({
        user_id: String(data.user_id),
        category: data.category,
        value_number: data.value_number,
        value_alphabet: data.value_alphabet,
        description: data.description || "",
        note: data.note || "",
      });
    }
  }, [data, isOpen]);

  // 2. Auto hitung Grade
  const calculateGrade = (score) => {
    const num = parseFloat(score);
    if (isNaN(num)) return "-";
    if (num >= 85) return "A";
    if (num >= 75) return "B";
    if (num >= 65) return "C";
    if (num >= 50) return "D";
    return "E";
  };

  useEffect(() => {
    if (canEdit) {
      setFormData((prev) => ({
        ...prev,
        value_alphabet: calculateGrade(prev.value_number),
      }));
    }
  }, [formData.value_number, canEdit]);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await onSave({ ...data, ...formData });
      onOpenChange(false);
    } catch (error) {
      console.error("Gagal update penilaian:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!data) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-[650px] p-0 overflow-hidden border-slate-200 shadow-2xl flex flex-col max-h-[90vh]">
        {/* HEADER - Identik dengan Add Dialog */}
        <DialogHeader className="p-4 bg-slate-50 border-b border-slate-200 text-left shrink-0">
          <DialogTitle className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            {canEdit ? (
              <PlusCircle className="text-orange-600 h-5 w-5" />
            ) : (
              <Info className="text-blue-600 h-5 w-5" />
            )}
            <span>
              {canEdit ? "Edit" : "Detail"}{" "}
              <span className="text-orange-600">Penilaian</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* CONTENT - Identik dengan Add Dialog */}
        <div className="p-4 sm:p-6 overflow-y-auto text-left flex-1 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* SELECT ANGGOTA */}
            <div className="space-y-1.5 w-full">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1">
                <User className="h-3 w-3" /> Anggota
              </Label>
              <Select
                disabled={!canEdit} // Kunci jika bukan penilai asli
                value={formData.user_id}
                onValueChange={(val) =>
                  setFormData({ ...formData, user_id: val })
                }
              >
                <SelectTrigger className="h-9 w-full bg-white border-slate-200 text-sm px-3">
                  <SelectValue placeholder="Pilih Anggota" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((u) => (
                    <SelectItem key={u.id} value={String(u.id)}>
                      {u.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SELECT KATEGORI */}
            <div className="space-y-1.5 w-full">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1">
                <Star className="h-3 w-3" /> Kategori
              </Label>
              <Select
                disabled={!canEdit}
                value={formData.category}
                onValueChange={(val) =>
                  setFormData({ ...formData, category: val })
                }
              >
                <SelectTrigger className="h-9 w-full border-slate-200 text-sm px-3">
                  <SelectValue placeholder="Pilih Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Kinerja">Kinerja</SelectItem>
                  <SelectItem value="Kedisiplinan">Kedisiplinan</SelectItem>
                  <SelectItem value="Sikap">Sikap</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator className="bg-slate-100" />

          {/* INPUT NILAI */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
            <div className="sm:col-span-2 space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1">
                <Award className="h-3 w-3" /> Nilai Angka (0-100)
              </Label>
              <Input
                readOnly={!canEdit}
                type="number"
                className={`h-10 border-slate-200 text-sm focus-visible:ring-orange-500 font-semibold ${!canEdit && "bg-slate-50 cursor-not-allowed"}`}
                value={formData.value_number}
                onChange={(e) =>
                  setFormData({ ...formData, value_number: e.target.value })
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider text-center block">
                Grade
              </Label>
              <div className="h-10 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-md text-xl font-black text-orange-600">
                {formData.value_alphabet}
              </div>
            </div>
          </div>

          {/* DESKRIPSI */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center gap-1">
              <FileText className="h-3 w-3" /> Deskripsi Evaluasi
            </Label>
            <Textarea
              readOnly={!canEdit}
              placeholder="Detail evaluasi..."
              className={`border-slate-200 min-h-[80px] text-sm focus-visible:ring-orange-500 shadow-sm ${!canEdit && "bg-slate-50 cursor-not-allowed"}`}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          {/* CATATAN */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center gap-1">
              <MessageSquare className="h-3 w-3" /> Catatan Rekomendasi
            </Label>
            <Input
              readOnly={!canEdit}
              placeholder="Saran..."
              className={`border-slate-200 h-9 text-sm focus-visible:ring-orange-500 shadow-sm ${!canEdit && "bg-slate-50 cursor-not-allowed"}`}
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
            />
          </div>
        </div>

        {/* FOOTER - Identik dengan Add Dialog & Logbook */}
        <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex flex-row items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-tight">
              Penilai:{" "}
              <span className="text-slate-900">
                {getUser(data.created_by).name}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="text-slate-500 font-semibold text-xs uppercase tracking-wider"
            >
              {canEdit ? "Batal" : "Tutup"}
            </Button>

            {canEdit && (
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 font-bold shadow-lg"
                onClick={handleUpdate}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Simpan Perubahan"
                )}
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
