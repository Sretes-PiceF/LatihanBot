"use client";

import React, { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  UserPlus,
  Star,
  FileText,
  MessageSquare,
  Loader2,
  Award,
  Users,
} from "lucide-react";

export default function EvaluationAddDialog({
  isOpen,
  onOpenChange,
  users,
  onSave,
}) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    user_id: "",
    category: "Kinerja",
    value_number: "",
    value_alphabet: "-",
    description: "",
    note: "",
  });

  // Fungsi otomatis hitung Grade (A, B, C, D)
  const calculateGrade = (score) => {
    const num = parseFloat(score);
    if (isNaN(num)) return "-";
    if (num >= 85) return "A";
    if (num >= 75) return "B";
    if (num >= 65) return "C";
    if (num >= 50) return "D";
    return "E";
  };

  // Update Grade setiap kali value_number berubah
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      value_alphabet: calculateGrade(prev.value_number),
    }));
  }, [formData.value_number]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.user_id || !formData.value_number) {
      alert("Mohon lengkapi Anggota dan Nilai.");
      return;
    }

    setLoading(true);
    try {
      await onSave(formData);
      // Reset form setelah berhasil
      setFormData({
        user_id: "",
        category: "Kinerja",
        value_number: "",
        value_alphabet: "-",
        description: "",
        note: "",
      });
      onOpenChange(false);
    } catch (error) {
      console.error("Gagal simpan:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden border-none shadow-2xl">
        {/* Header Gaya Logbook */}
        <div className="bg-orange-600 p-6 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Tambah Penilaian Baru
            </DialogTitle>
            <p className="text-orange-100 text-xs mt-1">
              Berikan evaluasi objektif kepada anggota organisasi.
            </p>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 bg-white">
          <div className="grid grid-cols-2 gap-4">
            {/* Pilih Anggota */}
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Users className="h-3 w-3" /> Anggota
              </Label>
              <Select
                onValueChange={(val) =>
                  setFormData({ ...formData, user_id: val })
                }
                value={formData.user_id}
              >
                <SelectTrigger className="h-10">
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

            {/* Pilih Kategori */}
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Star className="h-3 w-3" /> Kategori
              </Label>
              <Select
                onValueChange={(val) =>
                  setFormData({ ...formData, category: val })
                }
                value={formData.category}
              >
                <SelectTrigger className="h-10">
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

          {/* Input Nilai */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div className="space-y-2 flex-grow mr-6">
              <Label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Award className="h-3 w-3" /> Nilai Angka (0-100)
              </Label>
              <Input
                type="number"
                placeholder="Contoh: 85"
                min="0"
                max="100"
                value={formData.value_number}
                onChange={(e) =>
                  setFormData({ ...formData, value_number: e.target.value })
                }
                className="text-lg font-bold h-12"
              />
            </div>
            <div className="text-center bg-white p-3 rounded-lg border shadow-sm min-w-[80px]">
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                Grade
              </p>
              <p className="text-3xl font-black text-blue-600 leading-none mt-1">
                {formData.value_alphabet}
              </p>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
              <FileText className="h-3 w-3" /> Deskripsi Evaluasi
            </Label>
            <Textarea
              placeholder="Jelaskan detail pencapaian atau alasan penilaian..."
              className="min-h-[80px] text-sm"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          {/* Catatan Tambahan */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
              <MessageSquare className="h-3 w-3" /> Catatan Rekomendasi
            </Label>
            <Input
              placeholder="Saran untuk kedepannya (opsional)"
              className="text-sm"
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
            />
          </div>

          <DialogFooter className="pt-4 border-t">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white min-w-[120px]"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Menyimpan...
                </>
              ) : (
                "Simpan Penilaian"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
