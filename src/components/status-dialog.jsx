"use client";

import React, { useEffect } from "react";
import { CheckCircle2, AlertCircle, XCircle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const statusConfig = {
  success: {
    icon: (
      <CheckCircle2 className="h-8 w-8 text-emerald-500 animate-in zoom-in duration-300" />
    ),
    buttonClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
    iconBg: "bg-emerald-50 animate-bounce", // Animasi memantul pelan
  },
  error: {
    icon: (
      <XCircle className="h-8 w-8 text-red-500 animate-in fade-in zoom-in duration-300" />
    ),
    buttonClass: "bg-red-600 hover:bg-red-700 text-white",
    iconBg: "bg-red-50 animate-[shake_0.5s_ease-in-out]", // Animasi getar (shake)
  },
  loading: {
    icon: <Loader2 className="h-8 w-8 text-orange-500 animate-spin" />,
    buttonClass: "bg-orange-600 hover:bg-orange-700 text-white",
    iconBg: "bg-orange-50",
  },
  confirm: {
    icon: <AlertCircle className="h-8 w-8 text-amber-500" />,
    buttonClass: "bg-orange-600 hover:bg-orange-700 text-white",
    iconBg: "bg-amber-50 animate-pulse", // Animasi berdenyut
  },
};

export default function StatusDialog({
  isOpen,
  onOpenChange,
  type = "success",
  title,
  message,
  primaryButtonText,
  secondaryButtonText,
  onPrimaryAction,
}) {
  const config = statusConfig[type] || statusConfig.success;

  // Efek Auto-Close setelah 1.5 detik (1 detik terlalu cepat untuk membaca teks)
  useEffect(() => {
    if (isOpen && (type === "success" || type === "error")) {
      const timer = setTimeout(() => {
        onOpenChange(false);
      }, 800); // Saya set 1.5 detik agar user sempat baca judulnya
      return () => clearTimeout(timer);
    }
  }, [isOpen, type, onOpenChange]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        onPointerDownOutside={(e) => type === "loading" && e.preventDefault()}
        className="w-[90vw] max-w-[320px] p-5 rounded-2xl border-slate-200 bg-white gap-0 outline-none transition-all duration-300 animate-in fade-in zoom-in-95"
      >
        <div className="flex flex-col items-center text-center">
          {/* Bagian Ikon dengan Animasi */}
          <div
            className={cn(
              "p-3 rounded-full mb-3 transition-transform",
              config.iconBg,
            )}
          >
            {config.icon}
          </div>

          <DialogTitle className="text-base font-bold text-slate-900 leading-tight mb-1">
            {title}
          </DialogTitle>

          <p className="text-[13px] text-slate-500 leading-relaxed mb-6">
            {message}
          </p>

          <div className="flex flex-col gap-2 w-full">
            {primaryButtonText && (
              <Button
                onClick={() => {
                  if (onPrimaryAction) onPrimaryAction();
                  if (type !== "loading") onOpenChange(false);
                }}
                disabled={type === "loading"}
                className={cn(
                  "w-full h-9 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm",
                  config.buttonClass,
                )}
              >
                {type === "loading" ? "Memproses..." : primaryButtonText}
              </Button>
            )}

            {secondaryButtonText && type !== "loading" && (
              <Button
                variant="ghost"
                onClick={() => onOpenChange(false)}
                className="w-full h-9 text-xs font-bold text-slate-400 uppercase tracking-wider hover:bg-slate-50"
              >
                {secondaryButtonText}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>

      {/* Menambahkan custom CSS untuk animasi Shake jika belum ada di tailwind config */}
      <style jsx global>{`
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-4px);
          }
          75% {
            transform: translateX(4px);
          }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out infinite;
        }
      `}</style>
    </Dialog>
  );
}
