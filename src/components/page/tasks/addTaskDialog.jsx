"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PlusCircle, Loader2 } from "lucide-react";

export function AddTaskDialog({
  open,
  onOpenChange,
  columns,
  projectId, // Diganti dari groupId
  userId,
  onSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    status: "",
  });

  // Set default status dari kolom pertama
  React.useEffect(() => {
    if (open && columns.length > 0 && !formData.status) {
      setFormData((prev) => ({ ...prev, status: columns[0].id }));
    }
  }, [open, columns]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.status) return;

    setLoading(true);
    try {
      // Struktur payload disesuaikan dengan Project
      const newTask = {
        name: formData.name,
        projectId: Number(projectId), // Menggunakan projectId
        status: formData.status,
        done_by: Number(userId),
        isDone: formData.status === "completed",
        createdAt: new Date().toISOString(),
        createdBy: Number(userId),
        updatedAt: new Date().toISOString(),
        updatedBy: Number(userId),
      };

      const res = await fetch(`/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (res.ok) {
        onSuccess();
        onOpenChange(false);
        setFormData({
          name: "",
          status: columns[0]?.id || "",
        });
      }
    } catch (error) {
      console.error("Gagal menambah tugas", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white rounded-xl shadow-2xl border-none p-0 overflow-hidden font-sans">
        <DialogHeader className="bg-slate-50 p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <PlusCircle className="text-orange-500 h-5 w-5" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Tugas Baru
            </span>
          </div>
          <DialogTitle className="text-xl font-extrabold text-slate-800">
            Buat Tugas Baru
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* NAMA TUGAS */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-500 uppercase">
              Nama Tugas
            </Label>
            <Input
              required
              placeholder="Contoh: Slicing Landing Page"
              className="border-slate-200 focus:ring-orange-500 h-11 text-sm"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          {/* STATUS */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-500 uppercase">
              Status Awal
            </Label>
            <Select
              value={formData.status}
              onValueChange={(val) => setFormData({ ...formData, status: val })}
            >
              <SelectTrigger className="border-slate-200 h-11 text-sm">
                <SelectValue placeholder="Pilih Status" />
              </SelectTrigger>
              <SelectContent>
                {columns.map((col) => (
                  <SelectItem key={col.id} value={col.id}>
                    {col.title}
                  </SelectItem>
                ))}
                {!columns.find((c) => c.id === "completed") && (
                  <SelectItem value="completed">Completed</SelectItem>
                )}
              </SelectContent>
            </Select>
            <p className="text-[10px] text-slate-400">
              *Tugas akan langsung muncul di kolom yang dipilih.
            </p>
          </div>

          <DialogFooter className="pt-4 gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="text-slate-500 font-bold"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 shadow-lg shadow-orange-100"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...
                </>
              ) : (
                "Simpan Tugas"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
