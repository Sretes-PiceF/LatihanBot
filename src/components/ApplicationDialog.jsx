"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
// Menggunakan sonner untuk alert/toast yang profesional
import { toast } from "sonner";
import {
  CheckCircle2,
  XCircle,
  FileText,
  User,
  CreditCard,
  School,
  ArrowRight,
  AlertTriangle,
  Loader2,
  Pencil,
} from "lucide-react";

export function ApplicationDialog({ open, onOpenChange, jobTitle, onSubmit }) {
  const [userData, setUserData] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- KONFIGURASI ROUTE EDIT ---
  const EDIT_URL = "/dashboard/profile/edit";

  // --- AMBIL DATA DARI API BERDASARKAN SESSION ---
  useEffect(() => {
    const fetchUserData = async () => {
      if (!open) return;

      setIsLoadingData(true);
      try {
        const session = localStorage.getItem("session_user");
        if (!session) {
          toast.error("Sesi tidak ditemukan, silakan login kembali.");
          return;
        }

        const sessionUser = JSON.parse(session);
        const userId = sessionUser.id;

        const response = await fetch(`/api/users/${userId}`);
        const result = await response.json();

        if (result.status === "success") {
          setUserData(result.data);
        } else {
          setUserData(sessionUser); // Fallback
        }
      } catch (error) {
        console.error("Error:", error);
        toast.error("Gagal sinkronisasi data profil.");
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchUserData();
  }, [open]);

  // --- DEFINISI REQUIREMENTS (Menggunakan data verifikasi jika ada) ---
  const requirements = [
    {
      id: "profile",
      label: "Profil Diri Lengkap",
      icon: User,
      // Valid jika nama, email, dan telepon terisi
      isValid: !!(userData?.name && userData?.email && userData?.phone),
    },
    {
      id: "cv",
      label: "Curriculum Vitae (CV)",
      icon: FileText,
      // Mengecek apakah CV sudah diupload atau diverifikasi
      isValid: userData?.isCVVerified || !!userData?.cv_url,
    },
    {
      id: "ktp",
      label: "KTP / Identitas",
      icon: CreditCard,
      isValid: userData?.isIdentityVerified || !!userData?.ktp_url,
    },
    {
      id: "student_card",
      label: "Kartu Pelajar / Mahasiswa",
      icon: School,
      isValid: !!userData?.student_card_url,
    },
  ];

  const isComplete = requirements.every((req) => req.isValid);

  const handleSubmit = async () => {
    if (!isComplete) {
      toast.warning("Mohon lengkapi semua dokumen persyaratan.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulasi API pengiriman lamaran
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Menggunakan toast sebagai ganti alert biasa
      toast.success("Berhasil!", {
        description: `Lamaran Anda untuk posisi ${jobTitle} telah terkirim.`,
      });

      if (onSubmit) onSubmit();
      onOpenChange(false);
    } catch (error) {
      toast.error("Terjadi kesalahan saat mengirim lamaran.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 tracking-tight">
            Konfirmasi Lamaran
          </DialogTitle>
          <DialogDescription className="text-gray-500 text-sm">
            Anda melamar sebagai{" "}
            <span className="font-bold text-orange-600">{jobTitle}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="py-2 space-y-4">
          {isLoadingData ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
              <p className="text-sm text-gray-500 font-medium">
                Memverifikasi berkas Anda...
              </p>
            </div>
          ) : (
            <>
              {/* Pesan Error (Custom UI Alert, bukan browser alert) */}
              {!isComplete && (
                <div className="bg-red-50 border border-red-100 p-3 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-red-800 leading-snug">
                    <p className="font-bold mb-0.5">
                      Persyaratan Belum Lengkap
                    </p>
                    <p>
                      Beberapa dokumen belum terverifikasi. Silakan perbarui
                      profil Anda.
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {requirements.map((req) => (
                  <div
                    key={req.id}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                      req.isValid
                        ? "bg-white border-gray-100 shadow-sm"
                        : "bg-gray-50 border-dashed border-gray-200"
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div
                        className={`p-2.5 rounded-lg flex-shrink-0 ${
                          req.isValid
                            ? "bg-green-50 text-green-600"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <req.icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-800 truncate leading-tight">
                          {req.label}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {req.isValid ? (
                            <span className="text-[10px] font-medium text-green-600 flex items-center gap-0.5">
                              <CheckCircle2 className="w-3 h-3" /> Terverifikasi
                            </span>
                          ) : (
                            <span className="text-[10px] font-medium text-red-500 flex items-center gap-0.5">
                              <XCircle className="w-3 h-3" /> Belum ada data
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      asChild
                      className="h-9 w-9 rounded-full text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                    >
                      <Link href={EDIT_URL}>
                        <Pencil className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="pt-2">
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !isComplete || isLoadingData}
            className={`w-full h-12 rounded-xl text-white font-bold transition-all shadow-lg ${
              isComplete && !isLoadingData
                ? "bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-orange-200 active:scale-[0.98]"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Mengirim Lamaran...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                Ajukan Sekarang
                <ArrowRight className="w-5 h-5" />
              </div>
            )}
          </Button>
          <p className="text-center text-[10px] text-gray-400 mt-4">
            Data Anda akan dijaga kerahasiaannya dan hanya diberikan kepada
            perusahaan terkait.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
