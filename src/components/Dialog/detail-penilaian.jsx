"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  User,
  Calendar,
  Award,
  MessageSquare,
  ClipboardList,
  UserCheck,
  Hash,
} from "lucide-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function EvaluationDetailDialog({
  isOpen,
  onOpenChange,
  data,
  getUser,
}) {
  if (!data) return null;

  const member = getUser(data.user_id);
  const evaluator = getUser(data.created_by);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-none shadow-2xl">
        {/* Header dengan Aksen Warna */}
        <div className="bg-slate-900 p-6 text-white">
          <DialogHeader>
            <div className="flex justify-between items-start">
              <div>
                <DialogTitle className="text-xl font-bold flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-orange-400" />
                  Detail Penilaian
                </DialogTitle>
                <p className="text-slate-400 text-xs mt-1 flex items-center gap-1">
                  <Hash className="h-3 w-3" /> ID Transaksi: {data.id}
                </p>
              </div>
              <div className="text-right">
                <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {data.category}
                </div>
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="p-6 space-y-8 bg-white">
          {/* Baris 1: Informasi Dasar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <User className="h-3 w-3" /> Anggota yang Dinilai
              </label>
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {member.name?.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {member.name}
                  </p>
                  <p className="text-xs text-slate-500">ID: {data.user_id}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Waktu Penilaian
              </label>
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {format(new Date(data.created_at), "dd MMMM yyyy", {
                      locale: idLocale,
                    })}
                  </p>
                  <p className="text-xs text-slate-500">
                    Pukul {format(new Date(data.created_at), "HH:mm")} WIB
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Baris 2: Skor (Visual Card) */}
          <div className="bg-slate-50 rounded-xl p-6 border border-dashed border-slate-300 relative overflow-hidden">
            <div className="absolute right-[-10px] bottom-[-10px] text-slate-200 rotate-12">
              <Award size={120} />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Award className="h-4 w-4 text-orange-500" /> Hasil Evaluasi
                </h4>
                <p className="text-xs text-slate-500">
                  Nilai akhir berdasarkan parameter kinerja
                </p>
              </div>

              <div className="flex items-center gap-6 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-center px-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Skor
                  </p>
                  <p className="text-3xl font-black text-slate-900">
                    {data.value_number}
                  </p>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div className="text-center px-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Grade
                  </p>
                  <p className="text-4xl font-black text-blue-600">
                    {data.value_alphabet}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Baris 3: Deskripsi & Catatan */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <ClipboardList className="h-3 w-3" /> Deskripsi Evaluasi
              </label>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                {data.description || "Tidak ada deskripsi."}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <MessageSquare className="h-3 w-3" /> Catatan Penilai
              </label>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                <p className="text-sm text-orange-900 italic">
                  "{data.note || "Tidak ada catatan tambahan."}"
                </p>
              </div>
            </div>
          </div>

          {/* Footer Detail: Penilai */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <div className="flex items-center gap-2 text-slate-500">
              <UserCheck className="h-4 w-4 text-emerald-500" />
              <span className="text-xs">
                Diverifikasi oleh:{" "}
                <span className="font-bold text-slate-900">
                  {evaluator.name}
                </span>
              </span>
            </div>
            <Badge
              variant="outline"
              className="text-[10px] text-slate-400 font-normal border-slate-200"
            >
              Data Sistem - Bersifat Rahasia
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
