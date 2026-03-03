"use client";

import React, { useState, useRef } from "react";
import {
  X,
  Upload,
  FileText,
  Download,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function ImportEvaluationDialog({
  isOpen,
  onOpenChange,
  onImport,
}) {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  // Fungsi unduh template excel
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        "User ID": 1,
        Kategori: "Kinerja",
        Nilai: 85,
        Deskripsi: "Bekerja dengan sangat baik",
        Catatan: "Pertahankan performa",
        "Tgl Mulai": "2024-01-01",
        "Tgl Selesai": "2024-01-31",
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Template");
    XLSX.writeFile(workbook, "Template_Import_Penilaian.xlsx");
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    validateAndSetFile(selectedFile);
  };

  const validateAndSetFile = (selectedFile) => {
    setError("");
    if (!selectedFile) return;

    const isExcel =
      selectedFile.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      selectedFile.type === "application/vnd.ms-excel";

    if (!isExcel) {
      setError("Format file harus .xlsx atau .xls");
      return;
    }

    setFile(selectedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  };

  const processImport = async () => {
    if (!file) return;
    setLoading(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const fileData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

        if (fileData.length === 0) {
          setError("File Excel tidak memiliki data.");
          setLoading(false);
          return;
        }

        await onImport(fileData);
        setFile(null);
        onOpenChange(false);
      } catch (err) {
        setError("Gagal memproses file Excel.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-slate-200">
        <DialogHeader className="p-6 bg-slate-50 border-b">
          <DialogTitle className="flex items-center gap-2 text-slate-900">
            <Upload className="w-5 h-5 text-orange-600" />
            Import Data Penilaian
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 space-y-6">
          {/* Section Download Template */}
          <div className="flex items-center justify-between p-4 border rounded-xl bg-orange-50/50 border-orange-100">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-orange-900">
                Belum punya template?
              </p>
              <p className="text-xs text-orange-700">
                Gunakan format Excel standar kami.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadTemplate}
              className="bg-white border-orange-200 text-orange-700 hover:bg-orange-100"
            >
              <Download className="w-4 h-4 mr-2" /> Template
            </Button>
          </div>

          {/* Area Drag & Drop */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative border-2 border-dashed rounded-2xl p-8 transition-all cursor-pointer
              flex flex-col items-center justify-center gap-3
              ${isDragging ? "border-orange-500 bg-orange-50" : "border-slate-200 hover:border-slate-300 bg-white"}
              ${file ? "border-emerald-500 bg-emerald-50" : ""}
            `}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".xlsx, .xls"
              className="hidden"
            />

            {file ? (
              <>
                <div className="p-3 bg-emerald-100 rounded-full">
                  <FileText className="w-8 h-8 text-emerald-600" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-emerald-900">
                    {file.name}
                  </p>
                  <p className="text-xs text-emerald-600">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                >
                  Hapus file
                </Button>
              </>
            ) : (
              <>
                <div className="p-3 bg-slate-100 rounded-full">
                  <Upload className="w-8 h-8 text-slate-400" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-slate-700">
                    Klik atau seret file ke sini
                  </p>
                  <p className="text-xs text-slate-500">
                    Hanya mendukung format .xlsx atau .xls
                  </p>
                </div>
              </>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 text-xs text-red-600 border border-red-100 rounded-lg bg-red-50">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        <DialogFooter className="p-4 bg-slate-50 border-t flex flex-row items-center justify-end gap-3">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={loading}
          >
            Batal
          </Button>
          <Button
            onClick={processImport}
            disabled={!file || loading}
            className="bg-orange-600 hover:bg-orange-700 text-white min-w-[120px]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Mengimpor...
              </>
            ) : (
              "Mulai Import"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
