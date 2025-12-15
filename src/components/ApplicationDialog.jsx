"use client";

import { useEffect, useState } from "react";
import Link from "next/link"; // Import Link
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle2,
  XCircle,
  FileText,
  User,
  CreditCard,
  School,
  Files,
  ArrowRight,
  AlertTriangle,
  Loader2,
  Edit, // Ganti icon Edit2 jadi Edit agar lebih umum
} from "lucide-react";

export function ApplicationDialog({ open, onOpenChange, jobTitle, onSubmit }) {
  const [userData, setUserData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- KONFIGURASI LINK PROFIL ---
  // Ganti string ini sesuai route halaman edit profil di aplikasi Anda
  const EDIT_PROFILE_URL = "/dashboard/profile/edit";

  // --- 1. AMBIL DATA DARI LOCALSTORAGE ---
  useEffect(() => {
    if (open) {
      const storedUser = localStorage.getItem("session_user");
      if (storedUser) {
        setUserData(JSON.parse(storedUser));
      }
    }
  }, [open]);

  // --- 2. DEFINISI REQUIREMENTS ---
  const requirements = [
    {
      id: "profile",
      label: "Profil Diri Lengkap",
      description: "Nama, No HP, Alamat",
      icon: User,
      isValid: userData?.name && userData?.email && userData?.phone,
    },
    {
      id: "cv",
      label: "Curriculum Vitae (CV)",
      description: "Format PDF (Max 5MB)",
      icon: FileText,
      isValid: !!userData?.cv_url,
    },
    {
      id: "ktp",
      label: "KTP / Identitas",
      description: "Scan KTP Asli",
      icon: CreditCard,
      isValid: !!userData?.ktp_url,
    },
    {
      id: "kk",
      label: "Kartu Keluarga (KK)",
      description: "Scan KK terbaru",
      icon: Files,
      isValid: !!userData?.kk_url,
    },
    {
      id: "student_card",
      label: "Kartu Pelajar / Mahasiswa",
      description: "Bukti status siswa aktif",
      icon: School,
      isValid: !!userData?.student_card_url,
    },
  ];

  // Cek apakah semua valid
  const isComplete = requirements.every((req) => req.isValid);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulasi delay request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);

    if (onSubmit) onSubmit();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            Lamar Posisi
          </DialogTitle>
          <DialogDescription className="text-gray-500">
            Melamar untuk posisi{" "}
            <span className="font-semibold text-orange-600">{jobTitle}</span>.
            Pastikan data Anda lengkap dan terbaru.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {/* Alert jika belum lengkap */}
          {!isComplete && (
            <div className="bg-red-50 border border-red-100 p-3 rounded-lg flex items-start gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-red-700">Data Belum Lengkap</p>
                <p className="text-red-600 leading-snug">
                  Mohon lengkapi data profil Anda terlebih dahulu untuk
                  melanjutkan pendaftaran.
                </p>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {requirements.map((req) => (
              <div
                key={req.id}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  req.isValid
                    ? "bg-green-50/50 border-green-100"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div
                    className={`p-2 rounded-full flex-shrink-0 ${
                      req.isValid ? "bg-green-100" : "bg-gray-200"
                    }`}
                  >
                    <req.icon
                      className={`w-4 h-4 ${
                        req.isValid ? "text-green-700" : "text-gray-500"
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {req.label}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {req.isValid ? "Sudah lengkap" : req.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 pl-2">
                  {req.isValid ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <DialogFooter className="pt-2 sm:justify-between gap-2 flex-col sm:flex-row">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-gray-500 hover:text-gray-800 w-full sm:w-auto order-2 sm:order-1"
          >
            Batal
          </Button>

          {/* LOGIKA TOMBOL UTAMA */}
          {isComplete ? (
            // JIKA LENGKAP: Tampilkan tombol Kirim
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold w-full sm:w-auto order-1 sm:order-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Mengirim...
                </>
              ) : (
                <>
                  Kirim Lamaran <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          ) : (
            // JIKA TIDAK LENGKAP: Tampilkan tombol Lengkapi Profil
            <Button
              asChild
              className="bg-gray-800 hover:bg-gray-900 text-white font-bold w-full sm:w-auto order-1 sm:order-2"
            >
              <Link href={EDIT_PROFILE_URL}>
                <Edit className="mr-2 h-4 w-4" /> Lengkapi Data Profil
              </Link>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
