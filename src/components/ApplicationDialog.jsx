"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
  const [isLoadingData, setIsLoadingData] = useState(false); // Loading awal saat dialog buka
  const [isVerifying, setIsVerifying] = useState(false); // Loading saat cek per syarat
  const [isSubmitting, setIsSubmitting] = useState(false); // Loading pengiriman akhir

  const EDIT_URL = "/dashboard/profile/edit";

  const fetchLatestUserData = useCallback(async () => {
    try {
      const session = localStorage.getItem("session_user");
      if (!session) return null;

      const sessionUser = JSON.parse(session);
      const userId = sessionUser.id;

      const response = await fetch(`/api/users/${userId}`);
      const result = await response.json();

      if (result.status === "success") {
        setUserData(result.data);
        return result.data;
      }
      return null;
    } catch (error) {
      console.error("Fetch Error:", error);
      return null;
    }
  }, []);

  useEffect(() => {
    if (open) {
      setIsLoadingData(true);
      fetchLatestUserData().finally(() => setIsLoadingData(false));
    }
  }, [open, fetchLatestUserData]);

  const getRequirementsStatus = (data) => [
    {
      id: "profile",
      label: "Profil Diri Lengkap",
      icon: User,
      isValid: !!(data?.name && data?.email && data?.phone),
    },
    {
      id: "cv",
      label: "Curriculum Vitae (CV)",
      icon: FileText,
      isValid: data?.isCVVerified || !!data?.cv_url,
    },
    {
      id: "ktp",
      label: "KTP / Identitas",
      icon: CreditCard,
      isValid: data?.isIdentityVerified || !!data?.ktp_url,
    },
    {
      id: "student_card",
      label: "Kartu Pelajar / Mahasiswa",
      icon: School,
      isValid: !!data?.student_card_url,
    },
  ];

  const currentRequirements = getRequirementsStatus(userData);
  const isComplete = currentRequirements.every((req) => req.isValid);

  const handleSubmit = async () => {
    // 1. Mulai proses verifikasi individual
    setIsVerifying(true);

    try {
      // Simulasi delay sedikit agar user melihat proses pengecekan ("feel" aplikasi lebih nyata)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const latestData = await fetchLatestUserData();
      const latestRequirements = getRequirementsStatus(latestData);
      const stillValid = latestRequirements.every((req) => req.isValid);

      // Selesai verifikasi
      setIsVerifying(false);

      if (!stillValid) {
        const missing = latestRequirements
          .filter((r) => !r.isValid)
          .map((r) => r.label)
          .join(", ");

        toast.error("Validasi Gagal", {
          description: `Data belum lengkap: ${missing}`,
        });
        return;
      }

      // 2. Jika valid, mulai proses pengiriman lamaran
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("Berhasil!", {
        description: `Lamaran Anda untuk posisi ${jobTitle} telah terkirim.`,
      });

      if (onSubmit) onSubmit();
      onOpenChange(false);
    } catch (error) {
      toast.error("Terjadi kesalahan sistem.");
    } finally {
      setIsVerifying(false);
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 tracking-tight">
            Konfirmasi Pengajuan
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
              {!isComplete && !isVerifying && (
                <div className="bg-red-50 border border-red-100 p-3 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-red-800 leading-snug">
                    <p className="font-bold mb-0.5">
                      Persyaratan Belum Lengkap
                    </p>
                    <p>Silakan lengkapi dokumen yang bertanda merah.</p>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {currentRequirements.map((req) => (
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
                          {isVerifying ? (
                            <span className="text-[10px] font-medium text-blue-500 flex items-center gap-1.5">
                              <Loader2 className="w-3 h-3 animate-spin" />{" "}
                              Mengecek...
                            </span>
                          ) : req.isValid ? (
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
                      asChild={!isVerifying}
                      disabled={isVerifying}
                      className="h-9 w-9 rounded-full text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                    >
                      {isVerifying ? (
                        <Loader2 className="w-4 h-4 animate-spin text-gray-300" />
                      ) : (
                        <Link href={EDIT_URL}>
                          <Pencil className="w-4 h-4" />
                        </Link>
                      )}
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
            disabled={
              isSubmitting || isVerifying || !isComplete || isLoadingData
            }
            className={`w-full h-12 rounded-xl text-white font-bold transition-all shadow-lg ${
              isComplete && !isLoadingData && !isVerifying
                ? "bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-orange-200 active:scale-[0.98]"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isVerifying ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Memverifikasi Data...
              </div>
            ) : isSubmitting ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Mengirim Lamaran...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                Ajukan
                <ArrowRight className="w-5 h-5" />
              </div>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
