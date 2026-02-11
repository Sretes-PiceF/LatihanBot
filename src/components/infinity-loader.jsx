import React from "react";
import { Button } from "@/components/ui/button";
import { Loader2, ChevronDown } from "lucide-react";
import { getPaginationStatus } from "@/utils/pagination";

export default function InfiniteLoader({
  currentPage,
  totalPages,
  totalItems,
  currentLoaded, // Jumlah data yang sudah muncul di layar saat ini
  onLoadMore,
  loading,
}) {
  // Jika tidak ada data, jangan tampilkan apa-apa
  if (totalItems === 0) return null;

  const { hasMore } = getPaginationStatus(currentPage, totalPages);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 w-full border-t border-slate-100 mt-4">
      {/* Bagian Info: Menampilkan kemajuan data */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-slate-600">
          Menampilkan{" "}
          <span className="font-medium text-slate-900">{currentLoaded}</span>{" "}
          dari <span className="font-medium text-slate-900">{totalItems}</span>{" "}
          data
        </span>

        {/* Progress Bar Sederhana agar mirip dashboard modern */}
        <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="bg-orange-600 h-full transition-all duration-500"
            style={{ width: `${(currentLoaded / totalItems) * 100}%` }}
          />
        </div>
      </div>

      {/* Bagian Tombol */}
      {hasMore ? (
        <Button
          variant="outline"
          size="lg"
          className="mt-2 border-orange-600 text-orange-600 hover:bg-orange-50 hover:text-orange-700 font-medium px-8 h-11"
          onClick={onLoadMore}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Memuat...
            </>
          ) : (
            <>
              <ChevronDown className="mr-2 h-4 w-4" />
              Muat Lebih Banyak
            </>
          )}
        </Button>
      ) : (
        <p className="text-sm text-slate-400 italic mt-2">
          Semua data telah ditampilkan
        </p>
      )}
    </div>
  );
}
