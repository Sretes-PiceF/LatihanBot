"use client";

import { useState } from "react";
import {
  ShieldCheck,
  User,
  Camera,
  Upload,
  CreditCard,
  GraduationCap,
  ChevronRight,
  ArrowLeft,
  FileCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SimpleVerification() {
  const [step, setStep] = useState(1);
  const [idType, setIdType] = useState("ktp");
  const [formData, setFormData] = useState({
    idFile: null,
    fullName: "",
    idNumber: "",
    selfieFile: null,
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col items-center py-10 px-4">
      {/* Header Sederhana */}
      <div className="w-full max-w-md mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
            <ShieldCheck className="w-5 h-5 text-orange-600" />
          </div>
          <h1 className="text-xl font-bold">Verifikasi Akun</h1>
        </div>

        {/* Progress Bar Tipis & Optimal */}
        <div className="flex gap-1 mt-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                step >= i ? "bg-orange-600" : "bg-gray-100 dark:bg-gray-800"
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2 font-medium">
          Langkah {step} dari 3
        </p>
      </div>

      <div className="w-full max-w-md space-y-8">
        {/* STEP 1: PILIH IDENTITAS & UPLOAD */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div>
              <h2 className="text-lg font-bold">Identitas Diri</h2>
              <p className="text-sm text-gray-500">
                Pilih dokumen yang ingin Anda gunakan.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "ktp", label: "KTP", icon: CreditCard },
                { id: "student", label: "Kartu Pelajar", icon: GraduationCap },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setIdType(item.id)}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    idType === item.id
                      ? "border-orange-600 bg-orange-50/50 dark:bg-orange-950/10"
                      : "border-gray-100 dark:border-gray-800"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 ${
                      idType === item.id ? "text-orange-600" : "text-gray-400"
                    }`}
                  />
                  <span className="text-sm font-bold">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="relative group cursor-pointer">
              <input
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                onChange={(e) =>
                  setFormData({ ...formData, idFile: e.target.files[0] })
                }
              />
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-10 flex flex-col items-center justify-center bg-gray-50/50 dark:bg-gray-900/50 group-hover:border-orange-400 transition-all">
                <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-sm mb-3">
                  <Upload className="w-5 h-5 text-gray-400" />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {formData.idFile
                    ? formData.idFile.name
                    : "Upload Foto Dokumen"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: DATA PRIBADI RINGKAS */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div>
              <h2 className="text-lg font-bold">Informasi Data</h2>
              <p className="text-sm text-gray-500">
                Pastikan data sesuai dengan dokumen di langkah sebelumnya.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Nama Lengkap
                </Label>
                <Input
                  placeholder="Nama sesuai identitas"
                  className="h-12 rounded-xl focus-visible:ring-orange-600"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  NIK / Nomor Pelajar
                </Label>
                <Input
                  placeholder="Masukkan nomor identitas"
                  className="h-12 rounded-xl focus-visible:ring-orange-600"
                  value={formData.idNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, idNumber: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: SELFIE MINIMALIS */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="text-center">
              <h2 className="text-lg font-bold">Verifikasi Wajah</h2>
              <p className="text-sm text-gray-500">
                Ambil foto selfie untuk memastikan keaslian akun.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-40 h-40 rounded-full bg-gray-100 dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 flex items-center justify-center overflow-hidden relative">
                {formData.selfieFile ? (
                  <img
                    src={URL.createObjectURL(formData.selfieFile)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Camera className="w-10 h-10 text-gray-300" />
                )}
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) =>
                    setFormData({ ...formData, selfieFile: e.target.files[0] })
                  }
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-4 text-center max-w-[250px]">
                Pastikan wajah Anda berada di tengah dan pencahayaan terang.
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons: Diposisikan tetap di bawah secara optimal */}
        <div className="flex flex-col gap-3 pt-6">
          {step < 3 ? (
            <Button
              onClick={nextStep}
              className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-all shadow-md shadow-orange-600/10"
              disabled={step === 1 && !formData.idFile}
            >
              Lanjutkan
            </Button>
          ) : (
            <Button
              className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold shadow-md shadow-orange-600/10"
              disabled={!formData.selfieFile}
            >
              Kirim Verifikasi
            </Button>
          )}

          {step > 1 && (
            <button
              onClick={prevStep}
              className="flex items-center justify-center gap-2 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors py-2"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
