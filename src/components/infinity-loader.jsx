"use client";

import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, ChevronDown } from "lucide-react";
import { getPaginationStatus } from "@/utils/pagination";

export default function InfiniteLoader({
  currentPage,
  totalPages,
  totalItems,
  currentLoaded,
  onLoadMore,
  loading,
}) {
  // Ref untuk elemen pemicu di bagian paling bawah
  const observerTarget = useRef(null);

  const { hasMore } = getPaginationStatus(currentPage, totalPages);

  useEffect(() => {
    // Inisialisasi observer
    const observer = new IntersectionObserver(
      (entries) => {
        // Jika elemen terlihat di layar DAN tidak sedang loading DAN masih ada data
        if (entries[0].isIntersecting && hasMore && !loading) {
          onLoadMore();
        }
      },
      {
        threshold: 0.1, // Trigger jalan ketika 10% elemen terlihat
        rootMargin: "100px", // Trigger 100px sebelum user benar-benar sampai ke bawah (biar smooth)
      },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [hasMore, loading, onLoadMore]); // Dependency array penting agar observer tahu status terbaru

  if (totalItems === 0) return null;

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 w-full border-t border-slate-100 mt-4">
      {/* Bagian Info: Menampilkan kemajuan data */}

      {/* Bagian Status / Spinner */}
      <div
        ref={observerTarget} // ELEMEN PEMICU SCROLL
        className="h-20 flex items-center justify-center w-full"
      >
        {loading ? (
          <div className="flex items-center text-orange-600 font-medium">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Memuat data lainnya...
          </div>
        ) : hasMore ? (
          // Jika tidak loading tapi masih ada data, tampilkan icon panah halus
          <ChevronDown className="h-6 w-6 text-slate-300 animate-bounce" />
        ) : (
          <p className="text-sm text-slate-400 italic">
            Semua data telah ditampilkan
          </p>
        )}
      </div>
    </div>
  );
}
