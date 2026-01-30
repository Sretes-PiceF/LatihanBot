"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CookieBannerFullWidth() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const hasAccepted = localStorage.getItem("cookiesAccepted");
      if (!hasAccepted) {
        const timer = setTimeout(() => setIsVisible(true), 1500);
        return () => clearTimeout(timer);
      }
    } catch (err) {
      console.error("LocalStorage error:", err);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookiesAccepted", "false");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent banner"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className="fixed bottom-0 left-0 right-0 z-[9999] p-0 sm:p-4"
        >
          <div className="w-full max-w-7xl mx-auto overflow-hidden bg-white dark:bg-slate-950/90 border-t sm:border border-slate-200 dark:border-slate-800">
            <div className="h-[2px] w-full bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-500" />

            <div className="px-6 py-5 md:py-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5 text-center md:text-left">
                <div className="space-y-1">
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
                   Kami menggunakan cookies untuk menganalisis trafik dan meningkatkan kenyamanan Anda. Dengan melanjutkan, berarti Anda menyetujui penggunaan cookies sesuai Kebijakan Privasi kami.
                    <Link href="/privacy" className="text-orange-600 dark:text-orange-500 hover:underline font-bold ml-1" prefetch={false}>
                      Kebijakan Privasi
                    </Link>.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <Button
                  variant="ghost"
                  onClick={handleDecline}
                  aria-label="Tolak cookies"
                  className="flex-1 md:flex-none text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white h-9 px-6 rounded-sm transition-all"
                >
                  Tolak
                </Button>
                
                <Button
                  onClick={handleAccept}
                  aria-label="Setujui semua cookies"
                  className="flex-1 md:flex-none h-9 px-8 rounded-sm text-xs tracking-wider bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white border-none shadow-lg shadow-orange-500/25 gap-2 transition-transform active:scale-95"
                >
                  Setujui Semua
                </Button>

                <button 
                  onClick={handleDecline}
                  aria-label="Tutup banner"
                  className="hidden md:flex p-2 text-slate-300 hover:text-slate-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
