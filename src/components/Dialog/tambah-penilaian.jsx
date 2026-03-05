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
  Users,
  Calendar as CalendarIcon,
  CheckCircle2,
  Info,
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import StatusDialog from "@/components/status-dialog";
import { FormSkeleton } from "@/components/skeleton/addlogbook";

export default function EvaluationAddDialog({
  isOpen,
  onOpenChange,
  users = [],
  groups = [],
  joinedGroups = [],
  onSave,
}) {
  const [isInitializing, setIsInitializing] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    user_id: "",
    groupId: "",
    category: "Kinerja",
    value_number: "",
    value_alphabet: "-",
    description: "",
    note: "",
    start_date: new Date(),
    end_date: new Date(),
  });

  const [dialogStatus, setDialogStatus] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  useEffect(() => {
    const init = async () => {
      if (!isOpen) {
        setIsInitializing(true);
        return;
      }
      const firstGroupId = groups.length > 0 ? String(groups[0].id) : "";
      setFormData({
        user_id: "",
        groupId: firstGroupId,
        category: "Kinerja",
        value_number: "",
        value_alphabet: "-",
        description: "",
        note: "",
        start_date: new Date(),
        end_date: new Date(),
      });
      setTimeout(() => setIsInitializing(false), 400);
    };
    init();
  }, [isOpen, groups]);

  const filteredUsers = useMemo(() => {
    if (!formData.groupId || formData.groupId === "all") return users;
    const memberIds = joinedGroups
      .filter((jg) => String(jg.groupId) === String(formData.groupId))
      .map((jg) => String(jg.userId));
    return users.filter((u) => memberIds.includes(String(u.id)));
  }, [formData.groupId, users, joinedGroups]);

  useEffect(() => {
    const calculateGrade = (score) => {
      const num = parseFloat(score);
      if (isNaN(num)) return "-";
      if (num >= 85) return "A";
      if (num >= 75) return "B";
      if (num >= 65) return "C";
      if (num >= 50) return "D";
      return "E";
    };
    setFormData((prev) => ({
      ...prev,
      value_alphabet: calculateGrade(prev.value_number),
    }));
  }, [formData.value_number]);

  const handleUpdate = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  // --- LOGIC PERBAIKAN INPUT ---
  const handleScoreChange = (e) => {
    let val = e.target.value;

    // 1. Hanya izinkan angka (Hapus semua yang bukan digit 0-9)
    // Ini mencegah tanda minus (-), plus (+), titik (.), dan huruf
    let cleanVal = val.replace(/\D/g, "");

    if (cleanVal === "") {
      handleUpdate("value_number", "");
      return;
    }

    // 2. Ubah ke integer untuk pengecekan range
    let num = parseInt(cleanVal, 10);

    // 3. Batasi maksimal 100
    if (num > 100) num = 100;

    handleUpdate("value_number", num.toString());
  };

  const handleSubmit = async () => {
    if (!formData.user_id || !formData.value_number) return;
    setLoading(true);
    try {
      await onSave(formData);
      setDialogStatus({
        isOpen: true,
        type: "success",
        title: "Berhasil!",
        message: "Penilaian anggota telah berhasil disimpan ke sistem.",
      });
      onOpenChange(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-[850px] p-0 overflow-hidden border-slate-200 shadow-2xl flex flex-col max-h-[90vh]">
        <DialogHeader className="p-4 bg-slate-50 border-b border-slate-200 text-left shrink-0">
          <DialogTitle className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
            <PlusCircle className="text-orange-600 h-5 w-5" />
            <span>
              Tambah <span className="text-orange-600">Penilaian</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 sm:p-6 overflow-y-auto text-left flex-1">
          {isInitializing ? (
            <FormSkeleton />
          ) : (
            <div className="space-y-6">
              {/* GRID ATAS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Grup
                  </Label>
                  <Select
                    value={formData.groupId}
                    onValueChange={(val) => {
                      handleUpdate("groupId", val);
                      handleUpdate("user_id", "");
                    }}
                  >
                    <SelectTrigger className="h-9 w-full bg-white border-slate-200 text-sm px-3">
                      <SelectValue placeholder="Pilih Grup" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Grup</SelectItem>
                      {groups.map((g) => (
                        <SelectItem key={g.id} value={String(g.id)}>
                          {g.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Anggota Magang
                  </Label>
                  <Select
                    value={formData.user_id}
                    onValueChange={(val) => handleUpdate("user_id", val)}
                    disabled={!formData.groupId}
                  >
                    <SelectTrigger className="h-9 w-full border-slate-200 text-sm px-3">
                      <SelectValue placeholder="Pilih Anggota" />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredUsers.map((u) => (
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
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start h-9 border-slate-200 px-3 text-sm font-normal"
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
                        onSelect={(d) => d && handleUpdate("start_date", d)}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-1.5 w-full">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    Periode Selesai
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start h-9 border-slate-200 px-3 text-sm font-normal"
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
                        onSelect={(d) => d && handleUpdate("end_date", d)}
                        disabled={(date) => date < formData.start_date}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <Separator className="bg-slate-100" />

              {/* GRID TENGAH */}
              <div className="grid grid-cols-3 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5 space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                    Aspek Penilaian
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(val) => handleUpdate("category", val)}
                  >
                    <SelectTrigger className="h-10 bg-white border-slate-200 w-full">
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

                <div className="sm:col-span-4 space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center gap-1">
                    Nilai
                  </Label>
                  {/* UPDATE INPUT DISINI */}
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="0-100"
                    className="h-10 border-slate-200 text-sm focus-visible:ring-orange-500 font-bold"
                    value={formData.value_number}
                    onChange={handleScoreChange}
                  />
                </div>

                <div className="sm:col-span-3 space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center gap-1">
                    Grade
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
                          <p className="text-[10px] font-bold text-slate-500 uppercase border-b pb-1 mb-2">
                            Rentang Nilai
                          </p>
                          <div className="grid grid-cols-2 gap-x-4 text-xs">
                            <span className="font-bold text-emerald-600">
                              85 - 100
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade A
                            </span>
                            <span className="font-bold text-blue-600">
                              75 - 84
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade B
                            </span>
                            <span className="font-bold text-orange-600">
                              65 - 74
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade C
                            </span>
                            <span className="font-bold text-amber-600">
                              50 - 64
                            </span>{" "}
                            <span className="text-right font-bold">
                              Grade D
                            </span>
                            <span className="font-bold text-red-600">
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

              {/* ... sisanya tetap sama ... */}
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Deskripsi Hasil Kerja
                </Label>
                <Textarea
                  placeholder="Berikan detail capaian atau alasan penilaian..."
                  className="border-slate-200 min-h-[80px] text-sm focus-visible:ring-orange-500 shadow-sm"
                  value={formData.description}
                  onChange={(e) => handleUpdate("description", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Catatan & Rekomendasi
                </Label>
                <Input
                  placeholder="Masukkan saran perbaikan (opsional)..."
                  className="border-slate-200 h-10 text-sm focus-visible:ring-orange-500 shadow-sm"
                  value={formData.note}
                  onChange={(e) => handleUpdate("note", e.target.value)}
                />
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
            onClick={handleSubmit}
            disabled={
              loading ||
              isInitializing ||
              !formData.user_id ||
              !formData.value_number
            }
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Simpan"}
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
