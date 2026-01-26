"use client";

import React, { useState, useEffect } from "react";
import {
  User,
  CreditCard,
  FileText,
  UploadCloud,
  CheckCircle2,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Camera,
  Lightbulb,
  Lock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function KYCPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFetchingUser, setIsFetchingUser] = useState(true);
  const [isConverting, setIsConverting] = useState(false); // State loading saat konversi gambar

  // State untuk mengunci input
  const [isNameLocked, setIsNameLocked] = useState(false);
  const [isEmailLocked, setIsEmailLocked] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    idType: "ktp",
    idImage: null,
    selfieImage: null,
    nik: "",
    nisn: "",
    pob: "",
    dob: "",
    address: "",
    rt: "",
    rw: "",
  });

  const [previews, setPreviews] = useState({
    idImage: null,
    selfieImage: null,
  });

  // --- FUNGSI KONVERSI KE WEBP ---
  const convertToWebP = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);

          canvas.toBlob(
            (blob) => {
              if (blob) {
                // Buat file baru dari blob dengan ekstensi .webp
                const webpFile = new File(
                  [blob],
                  file.name.replace(/\.[^/.]+$/, "") + ".webp",
                  { type: "image/webp" },
                );
                resolve(webpFile);
              } else {
                reject(new Error("Gagal mengkonversi gambar ke WebP"));
              }
            },
            "image/webp",
            0.8, // Kualitas gambar (0.1 - 1.0)
          );
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  // --- AUTO FILL & LOCK LOGIC ---
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // 1. Cek localStorage
        const session = localStorage.getItem("session_user");
        if (session) {
          const initialData = JSON.parse(session);
          const name = initialData.name || initialData.fullName || "";
          const email = initialData.email || "";

          setFormData((prev) => ({
            ...prev,
            fullName: name,
            email: email,
            phone: initialData.phone || initialData.no_hp || "",
          }));

          // Kunci jika data ada
          if (name) setIsNameLocked(true);
          if (email) setIsEmailLocked(true);
        }

        // 2. Cek API
        const response = await fetch("/locale/api/users");
        if (response.ok) {
          const apiData = await response.json();
          setFormData((prev) => ({
            ...prev,
            fullName: apiData.name || prev.fullName,
            email: apiData.email || prev.email,
            phone: apiData.phone || prev.phone,
          }));

          // Kunci jika data dari API ada
          if (apiData.name) setIsNameLocked(true);
          if (apiData.email) setIsEmailLocked(true);
        }
      } catch (error) {
        console.error("Gagal mengambil data user:", error);
      } finally {
        setIsFetchingUser(false);
      }
    };

    fetchUserData();
  }, []);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // --- HANDLE FILE CHANGE DENGAN KONVERSI KE WEBP ---
  const handleFileChange = async (e, key) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsConverting(true);
      try {
        const webpFile = await convertToWebP(file);
        setFormData((prev) => ({ ...prev, [key]: webpFile }));
        setPreviews((prev) => ({
          ...prev,
          [key]: URL.createObjectURL(webpFile),
        }));
        console.log(
          `Berhasil dikonversi ke WebP: ${webpFile.name} (${webpFile.type})`,
        );
      } catch (error) {
        alert("Gagal memproses gambar. Silakan coba lagi.");
        console.error(error);
      } finally {
        setIsConverting(false);
      }
    }
  };

  const handleNext = () => {
    if (
      currentStep === 1 &&
      (!formData.fullName || !formData.phone || !formData.email)
    )
      return alert("Mohon lengkapi data kontak");
    if (currentStep === 2 && (!formData.idImage || !formData.selfieImage))
      return alert("Mohon unggah dokumen identitas");
    setCurrentStep((prev) => prev + 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setIsSuccess(true);
      setLoading(false);
    }, 2000);
  };

  if (isSuccess)
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <Card className="max-w-sm w-full text-center p-8 shadow-xl border-t-4 border-t-orange-500 animate-in zoom-in duration-300">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-orange-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Data Terkirim</h2>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            Identitas Anda sedang dalam proses verifikasi tim Chamber.
          </p>
          <Button
            onClick={() => (window.location.href = "/")}
            className="w-full bg-orange-600 hover:bg-orange-700 shadow-lg shadow-orange-200"
          >
            Ke Dashboard
          </Button>
        </Card>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 text-slate-900">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Progress Stepper */}
        <div className="flex items-center justify-between px-2 text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center ${currentStep >= 1 ? "bg-orange-600 text-white" : "bg-slate-200"}`}
            >
              1
            </div>
            <span
              className={
                currentStep === 1 ? "text-orange-600" : "text-slate-400"
              }
            >
              Kontak
            </span>
          </div>
          <div className="flex-1 h-[2px] bg-slate-200 mx-4">
            <div
              className="h-full bg-orange-600 transition-all duration-500"
              style={{ width: currentStep >= 2 ? "100%" : "0%" }}
            />
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center ${currentStep >= 2 ? "bg-orange-600 text-white" : "bg-slate-200"}`}
            >
              2
            </div>
            <span
              className={
                currentStep === 2 ? "text-orange-600" : "text-slate-400"
              }
            >
              ID Card
            </span>
          </div>
          <div className="flex-1 h-[2px] bg-slate-200 mx-4">
            <div
              className="h-full bg-orange-600 transition-all duration-500"
              style={{ width: currentStep >= 3 ? "100%" : "0%" }}
            />
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center ${currentStep >= 3 ? "bg-orange-600 text-white" : "bg-slate-200"}`}
            >
              3
            </div>
            <span
              className={
                currentStep === 3 ? "text-orange-600" : "text-slate-400"
              }
            >
              Detail
            </span>
          </div>
        </div>

        <Card className="border-slate-200 shadow-md bg-white">
          <CardHeader className="border-b bg-slate-50/50 py-4 px-6">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              {currentStep === 1 && (
                <>
                  <User className="w-5 h-5 text-orange-600" /> Informasi Dasar
                </>
              )}
              {currentStep === 2 && (
                <>
                  <Camera className="w-5 h-5 text-orange-600" /> Unggah ID Card
                </>
              )}
              {currentStep === 3 && (
                <>
                  <FileText className="w-5 h-5 text-orange-600" /> Lengkapi Data
                  Diri
                </>
              )}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            {/* STEP 1: KONTAK */}
            {currentStep === 1 && (
              <div className="space-y-5 animate-in fade-in duration-300">
                {isFetchingUser ? (
                  <div className="flex items-center justify-center py-4 gap-2 text-slate-500 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" /> Mengambil data
                    profil...
                  </div>
                ) : (
                  <>
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex gap-3 items-start">
                      <Lock className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                      <p className="text-xs text-amber-800 leading-relaxed">
                        Data Nama dan Email diambil dari akun Anda dan tidak
                        dapat diubah di sini demi keamanan verifikasi.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-bold flex items-center gap-2">
                        Nama Lengkap{" "}
                        {isNameLocked && (
                          <Lock className="w-3 h-3 text-slate-400" />
                        )}
                      </Label>
                      <Input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        disabled={isNameLocked}
                        className={`h-11 ${isNameLocked ? "bg-slate-100 cursor-not-allowed opacity-80" : ""}`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-bold flex items-center gap-2">
                          Email{" "}
                          {isEmailLocked && (
                            <Lock className="w-3 h-3 text-slate-400" />
                          )}
                        </Label>
                        <Input
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={isEmailLocked}
                          className={`h-11 ${isEmailLocked ? "bg-slate-100 cursor-not-allowed opacity-80" : ""}`}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-bold">
                          Nomor WhatsApp
                        </Label>
                        <Input
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="h-11"
                          placeholder="08..."
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* STEP 2 */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="bg-slate-900 text-white p-4 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-orange-400 font-bold text-sm">
                    <Lightbulb className="w-4 h-4" /> Panduan Foto Identitas:
                  </div>
                  <ul className="text-[11px] grid grid-cols-2 gap-2 opacity-90 leading-relaxed">
                    <li>• Cahaya terang (tidak gelap)</li>
                    <li>• Tulisan terbaca jelas</li>
                    <li>• ID tidak tertutup jari</li>
                    <li>• ID Card asli (bukan fotokopi)</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-bold">
                    Pilih Tipe ID Card
                  </Label>
                  <Select
                    value={formData.idType}
                    onValueChange={(v) => handleSelectChange("idType", v)}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ktp">
                        E-KTP (Kartu Tanda Penduduk)
                      </SelectItem>
                      <SelectItem value="kartu_pelajar">
                        Kartu Pelajar / Mahasiswa
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                  {/* Overlay Loading saat konversi gambar */}
                  {isConverting && (
                    <div className="absolute inset-0 bg-white/60 z-30 flex items-center justify-center rounded-xl backdrop-blur-[1px]">
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="w-8 h-8 animate-spin text-orange-600" />
                        <span className="text-xs font-bold text-slate-600">
                          Memproses Gambar...
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      1. Foto ID Card
                    </Label>
                    <div className="relative group border-2 border-dashed border-slate-200 rounded-xl h-36 flex flex-col items-center justify-center bg-slate-50 hover:border-orange-400 transition-all cursor-pointer overflow-hidden shadow-inner">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "idImage")}
                        className="absolute inset-0 opacity-0 z-10 cursor-pointer"
                      />
                      {previews.idImage ? (
                        <img
                          src={previews.idImage}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-center">
                          <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-orange-600 mx-auto mb-1" />
                          <p className="text-[10px] text-slate-400 font-medium">
                            Unggah Foto ID
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      2. Selfie + ID Card
                    </Label>
                    <div className="relative group border-2 border-dashed border-slate-200 rounded-xl h-36 flex flex-col items-center justify-center bg-slate-50 hover:border-orange-400 transition-all cursor-pointer overflow-hidden shadow-inner">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "selfieImage")}
                        className="absolute inset-0 opacity-0 z-10 cursor-pointer"
                      />
                      {previews.selfieImage ? (
                        <img
                          src={previews.selfieImage}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-center">
                          <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-orange-600 mx-auto mb-1" />
                          <p className="text-[10px] text-slate-400 font-medium">
                            Unggah Selfie
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {currentStep === 3 && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-[12px] text-blue-700 flex gap-2 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>
                    Pastikan data di bawah ini <b>sama persis</b> dengan dokumen
                    yang Anda unggah.
                  </span>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold">
                    {formData.idType === "ktp"
                      ? "Nomor NIK (16 Digit)"
                      : "Nomor NISN"}
                  </Label>
                  <Input
                    name={formData.idType === "ktp" ? "nik" : "nisn"}
                    type="number"
                    placeholder="Masukkan nomor identitas..."
                    onChange={handleChange}
                    className="h-11"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-bold">Tempat Lahir</Label>
                    <Input
                      name="pob"
                      placeholder="Kota"
                      onChange={handleChange}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-bold">Tanggal Lahir</Label>
                    <Input
                      type="date"
                      name="dob"
                      onChange={handleChange}
                      className="h-11"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Alamat Sesuai KTP</Label>
                  <Textarea
                    name="address"
                    placeholder="Nama jalan, perumahan, blok..."
                    className="min-h-[100px] resize-none"
                    onChange={handleChange}
                  />
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="bg-slate-50/80 p-6 flex justify-between border-t border-slate-100">
            <Button
              variant="outline"
              onClick={() => setCurrentStep((s) => s - 1)}
              disabled={currentStep === 1}
              className={`${currentStep === 1 ? "opacity-0 pointer-events-none" : ""} h-11 px-6`}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
            </Button>

            {currentStep < 3 ? (
              <Button
                onClick={handleNext}
                className="bg-orange-600 hover:bg-orange-700 h-11 px-8 shadow-md"
              >
                Lanjut <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading || isConverting}
                className="bg-orange-600 hover:bg-orange-700 h-11 px-10 shadow-lg shadow-orange-200"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />{" "}
                    Memproses...
                  </>
                ) : (
                  "Verifikasi"
                )}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
