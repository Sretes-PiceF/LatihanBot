import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { generatePagination } from "@/utils/pagination";

export default function CustomPagination({
  currentPage,
  totalPages,
  totalItems,
  limit,
  onPageChange,
  onLimitChange,
  loading,
}) {
  // Jika tidak ada data, jangan tampilkan apa-apa
  if (totalItems === 0) return null;

  const pages = generatePagination(currentPage, totalPages);

  // Hitung angka "Menampilkan X - Y"
  const startItem = (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalItems);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 w-full">
      {/* Bagian Kiri: Info Data & Limit Selector */}
      <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-slate-600 order-2 md:order-1">
        <span className="whitespace-nowrap">
          Menampilkan{" "}
          <span className="font-medium text-slate-900">{startItem}</span> -{" "}
          <span className="font-medium text-slate-900">{endItem}</span> dari{" "}
          <span className="font-medium text-slate-900">{totalItems}</span> data
        </span>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Baris:</span>
          <Select
            value={String(limit)}
            onValueChange={(val) => onLimitChange(Number(val))}
            disabled={loading}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={limit} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 25, 50, 100].map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Bagian Kanan: Tombol Pagination */}
      <div className="flex items-center gap-1 order-1 md:order-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {pages.map((page, idx) => (
          <React.Fragment key={idx}>
            {page === "..." ? (
              <div className="flex items-center justify-center w-8 h-8">
                <MoreHorizontal className="h-4 w-4 text-slate-400" />
              </div>
            ) : (
              <Button
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                className={`h-8 w-8 p-0 ${
                  currentPage === page
                    ? "bg-orange-600 hover:bg-orange-700 text-white border-orange-600"
                    : "text-slate-600"
                }`}
                onClick={() => onPageChange(page)}
                disabled={loading}
              >
                {page}
              </Button>
            )}
          </React.Fragment>
        ))}

        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
