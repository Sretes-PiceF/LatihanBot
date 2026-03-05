"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  PlusCircle,
  User,
  Star,
  Award,
  FileText,
  MessageSquare,
  Loader2,
  Info,
  Calendar as CalendarIcon,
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
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { FormSkeleton } from "@/components/skeleton/addlogbook";

export default function EvaluationDetailDialog({
  isOpen,
  onOpenChange,
  data,
  users = [],
  onSave,
  getUser,
}) {
  const [isInitializing, setIsInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [canEdit, setCanEdit] = useState(false);

  const [formData, setFormData] = useState({
    user_id: "",
    category: "",
    value_number: "",
    value_alphabet: "",
    description: "",
    note: "",
    start_date: new Date(),
    end_date: new Date(),
  });

  // 1. Cek Session, Active Org Status & Inisialisasi Data
  useEffect(() => {
    if (data && isOpen) {
      setIsInitializing(true);

      const session = JSON.parse(localStorage.getItem("session_user") || "{}");
      const activeOrg = JSON.parse(
        localStorage.getItem("maganghub_active_org") || "{}",
      );

      // LOGIKA AKSES:
      // 1. Status Organisasi tidak boleh "pendidikan"
      // 2. User ID session harus sama dengan creator data
      const isEducation = activeOrg.status?.toLowerCase() === "pendidikan";
      const isCreator = String(data.created_by) === String(session.id);

      setCanEdit(!isEducation && isCreator);

      setFormData({
        user_id: String(data.user_id),
        category: data.category,
        value_number: String(data.value_number),
        value_alphabet: data.value_alphabet,
        description: data.description || "",
        note: data.note || "",
        start_date: data.start_date ? new Date(data.start_date) : new Date(),
        end_date: data.end_date ? new Date(data.end_date) : new Date(),
      });

      setTimeout(() => setIsInitializing(false), 400);
    }
  }, [data, isOpen]);

  // 2. Auto hitung Grade (Hanya jika canEdit true)
  useEffect(() => {
    if (!canEdit) return;

    const calculateGrade = (score) => {
      const num = parseFloat(score);
      if (isNaN(num)) return "-";
      if (num >= 85) return "A";
      if (num >= 75) return "B";
      if (num >= 65) return "C";
      if (num >= 50) return "D";
      return "E";
    };

    const newGrade = calculateGrade(formData.value_number);
    if (formData.value_alphabet !== newGrade) {
      setFormData((prev) => ({ ...prev, value_alphabet: newGrade }));
    }
  }, [formData.value_number, canEdit, formData.value_alphabet]);

  const handleUpdateField = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  // 3. Score Change Handler (Regex & Range 0-100)
  const handleScoreChange = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val === "") {
      handleUpdateField("value_number", "");
      return;
    }
    let num = parseInt(val, 10);
    if (num > 100) num = 100;
    handleUpdateField("value_number", num.toString());
  };

  const handleSaveUpdate = async () => {
    setLoading(true);
    try {
      await onSave({ ...data, ...formData });
      onOpenChange(false);
    } catch (error) {
      console.error("Gagal update:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!data) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-[850px] p-0 overflow-hidden border-slate-200 shadow-2xl flex flex-col max-h-[90vh]">
        {/* HEADER */}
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

        <div className="p-4 sm:p-6 overflow-y-auto text-left flex-1">
          {isInitializing ? (
            <FormSkeleton />
          ) : (
            <div className="space-y-6">
              {/* GRID ATAS: INFO PERIODE & PESERTA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Anggota Magang
                  </Label>
                  <Select
                    disabled={!canEdit}
                    value={formData.user_id}
                    onValueChange={(val) => handleUpdateField("user_id", val)}
                  >
                    <SelectTrigger
                      className={`h-9 w-full bg-white border-slate-200 text-sm px-3 ${!canEdit && "opacity-100"}`}
                    >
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

                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Periode Mulai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild disabled={!canEdit}>
                      <Button
                        variant="outline"
                        className={`w-full justify-start h-9 border-slate-200 px-3 text-sm font-normal ${!canEdit && "opacity-100 cursor-default bg-slate-50"}`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                        {format(formData.start_date, "dd MMM yyyy", {
                          locale: idLocale,
                        })}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.start_date}
                        onSelect={(d) =>
                          d && handleUpdateField("start_date", d)
                        }
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Periode Selesai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild disabled={!canEdit}>
                      <Button
                        variant="outline"
                        className={`w-full justify-start h-9 border-slate-200 px-3 text-sm font-normal ${!canEdit && "opacity-100 cursor-default bg-slate-50"}`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                        {format(formData.end_date, "dd MMM yyyy", {
                          locale: idLocale,
                        })}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.end_date}
                        onSelect={(d) => d && handleUpdateField("end_date", d)}
                        disabled={(date) => date < formData.start_date}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Kategori
                  </Label>
                  <Select
                    disabled={!canEdit}
                    value={formData.category}
                    onValueChange={(val) => handleUpdateField("category", val)}
                  >
                    <SelectTrigger
                      className={`h-9 bg-white border-slate-200 ${!canEdit && "opacity-100"}`}
                    >
                      <SelectValue placeholder="Pilih Kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Kinerja">Kinerja</SelectItem>
                      <SelectItem value="Kedisiplinan">Kedisiplinan</SelectItem>
                      <SelectItem value="Sikap">Sikap</SelectItem>
                      <SelectItem value="Teknis">Kemampuan Teknis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator className="bg-slate-100" />

              {/* GRID TENGAH: NILAI & TOOLTIP GRADE */}
              <div className="grid grid-cols-3 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-8 space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center gap-1">
                    <Award className="h-3 w-3" /> Skor Penilaian (0-100)
                  </Label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    readOnly={!canEdit}
                    className={`h-10 border-slate-200 text-sm focus-visible:ring-orange-500 font-bold ${!canEdit && "bg-slate-50 cursor-not-allowed"}`}
                    value={formData.value_number}
                    onChange={handleScoreChange}
                  />
                </div>

                <div className="sm:col-span-4 space-y-2 text-center">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center justify-center gap-1">
                    Grade <Info className="h-3 w-3 text-slate-400" />
                  </Label>
                  <TooltipProvider>
                    <Tooltip delayDuration={200}>
                      <TooltipTrigger asChild>
                        <div className="h-10 flex items-center justify-center bg-orange-50 border-2 border-orange-200 rounded-lg text-xl font-black text-orange-600 shadow-inner cursor-help">
                          {formData.value_alphabet}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="bg-white border-slate-200 p-3 shadow-xl"
                      >
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold text-slate-500 uppercase border-b pb-1 mb-2 text-left">
                            Rentang Nilai
                          </p>
                          <div className="grid grid-cols-2 gap-x-4 text-xs">
                            <span className="font-bold text-emerald-600 text-left">
                              85 - 100
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade A
                            </span>
                            <span className="font-bold text-blue-600 text-left">
                              75 - 84
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade B
                            </span>
                            <span className="font-bold text-orange-600 text-left">
                              65 - 74
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade C
                            </span>
                            <span className="font-bold text-amber-600 text-left">
                              50 - 64
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade D
                            </span>
                            <span className="font-bold text-red-600 text-left">
                              0 - 49
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade E
                            </span>
                          </div>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>

              {/* DESKRIPSI & CATATAN */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                    Deskripsi Hasil Kerja
                  </Label>
                  <Textarea
                    readOnly={!canEdit}
                    placeholder="Detail evaluasi..."
                    className={`border-slate-200 min-h-[100px] text-sm focus-visible:ring-orange-500 ${!canEdit && "bg-slate-50 cursor-not-allowed"}`}
                    value={formData.description}
                    onChange={(e) =>
                      handleUpdateField("description", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                    Catatan & Rekomendasi
                  </Label>
                  <Input
                    readOnly={!canEdit}
                    placeholder="Saran..."
                    className={`border-slate-200 h-10 text-sm focus-visible:ring-orange-500 ${!canEdit && "bg-slate-50 cursor-not-allowed"}`}
                    value={formData.note}
                    onChange={(e) => handleUpdateField("note", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <DialogFooter className="p-4 bg-slate-50 border-t border-slate-200 flex flex-row items-center justify-between shrink-0">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
              Diberikan Oleh
            </span>
            <span className="text-xs font-bold text-slate-700">
              {getUser(data.created_by).name}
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
                onClick={handleSaveUpdate}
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
