"use client";

import "@/app/globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  const handleGoHome = () => {
    const user = auth.getUser();
    if (user) {
      const roles = user.roles || [];
      // Check specific roles for specific dashboards
      if (roles.includes("support")) {
        router.push("/id/admin/support/dashboard");
      } else if (roles.includes("superadmin") || roles.includes("admin")) {
        router.push("/id/admin/dashboard");
      } else if (roles.includes("billing")) {
        router.push("/id/admin/billing/dashboard");
      } else {
        // Default member/user
        router.push("/id/dashboard");
      }
    } else {
      router.push("/");
    }
  };

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white dark:bg-black p-4 text-center font-sans">
      {/* ORANGE CHAMBER / GLOW */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-orange-400/30 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-orange-500/30 blur-[140px]" />

      <div className="relative z-10 space-y-8">
        {/* 404 */}
        <h1 className="text-[10rem] leading-none font-extrabold tracking-tight text-orange-500 drop-shadow-[0_0_40px_rgba(255,132,31,0.5)] select-none">
          404
        </h1>

        <div className="space-y-4 max-w-[520px] mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Halaman Tidak Ditemukan
          </h2>

          <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed">
            Maaf, halaman yang Anda cari tidak dapat ditemukan.
            <br />
            Mungkin halaman telah dipindahkan atau dihapus.
          </p>

          <div className="flex items-center justify-center pt-6">
            <Button
              onClick={handleGoHome}
              className="
              relative overflow-hidden
              bg-orange-500 hover:bg-orange-400
              text-white font-medium px-7 h-11 rounded-md
              shadow-lg shadow-orange-500/30
              transition-all
              before:absolute before:inset-0
              before:bg-gradient-to-r before:from-orange-300/0 before:via-orange-300/30 before:to-orange-300/0
              before:translate-x-[-100%] hover:before:translate-x-[100%]
              before:transition-transform before:duration-700
            "
            >
              Kembali ke Beranda
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
