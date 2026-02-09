"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, AlertCircle } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-6 py-24 sm:py-32 lg:px-8 relative overflow-hidden">
      {/* Dekorasi Background - Aksen Orange */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-orange-500/10 blur-[120px] rounded-full -z-10" />

      <div className="text-center">
        {/* Ikon Atas */}

        {/* Angka 404 Besar */}
        <h1 className="text-6xl sm:text-[180px] font-black leading-none tracking-tighter text-black dark:text-white"></h1>

        {/* Teks Deskripsi */}
        <div className="max-w-md mx-auto -mt-4">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            4<span className="text-orange-500">0</span>4
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-4">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-10">
            Maaf, halaman yang Anda cari tidak tersedia atau mungkin telah
            berpindah ke mode akses yang berbeda.
          </p>
        </div>

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 rounded-xl text-lg font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/25"
          >
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Ke Beranda
            </Link>
          </Button>

          <Button
            variant="outline"
            onClick={() => router.back()}
            className="w-full sm:w-auto border-2 border-black dark:border-white px-8 py-6 rounded-xl text-lg font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Kembali
          </Button>
        </div>

        {/* Footer/Bantuan */}
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Butuh bantuan?{" "}
            <Link
              href="/kontak"
              className="text-orange-500 hover:underline font-medium"
            >
              Hubungi Admin MagangHub
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
