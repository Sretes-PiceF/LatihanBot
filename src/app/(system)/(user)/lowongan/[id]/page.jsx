"use client";

import { useEffect, useState, use, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"; // Pastikan komponen Dialog sudah ada
import {
  ArrowLeft,
  MapPin,
  CheckCircle2,
  Share2,
  Building2,
  Globe,
  Layers,
  Clock,
  Briefcase,
  GraduationCap,
  DollarSign,
  Trash2,
  UploadCloud,
  FileText,
  X,
} from "lucide-react";

export default function InternshipDetailPage({ params }) {
  // 1. UNWRAP PARAMS
  const { id } = use(params);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- STATE UNTUK DIALOG PELAMAR ---
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  // Handle File Upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validasi ukuran (contoh max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file terlalu besar! Maksimal 5MB.");
        return;
      }
      setSelectedFile(file);
    }
  };

  // Handle Hapus File
  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Format ukuran file
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // --- FETCH DATA ---
  useEffect(() => {
    const getJobDetail = async () => {
      try {
        setLoading(true);

        // PANGGIL API
        const res = await fetch("/api/interships");

        if (!res.ok) {
          throw new Error("Gagal mengambil data dari API");
        }

        const data = await res.json();

        // 3. GUNAKAN VARIABLE 'id' YANG SUDAH DI-UNWRAP
        // Pastikan tipe datanya cocok (biasanya API pakai number, url pakai string)
        const foundJob = data.find((item) => item.id == id);

        if (foundJob) {
          const jobWithDetails = {
            ...foundJob,
            description:
              foundJob.description ||
              `Posisi ${foundJob.title} di ${foundJob.company_name}. Silakan hubungi perusahaan untuk detail lengkap mengenai job desk dan persyaratan spesifik.`,
            responsibilities: foundJob.responsibilities || [
              "Bertanggung jawab atas tugas yang diberikan mentor.",
              "Bekerja sama dengan tim untuk mencapai target.",
              "Melakukan dokumentasi pekerjaan harian.",
            ],
            requirements: foundJob.requirements || [
              foundJob.min_education || "Pendidikan sesuai jurusan terkait",
              foundJob.years_experience || "Pengalaman menyesuaikan",
              "Memiliki semangat belajar yang tinggi.",
            ],
            benefits: foundJob.benefits || [
              foundJob.stipend ? "Mendapatkan Uang Saku" : "Sertifikat Magang",
              "Pengalaman kerja nyata",
              "Mentoring profesional",
            ],
          };

          setJob(jobWithDetails);
        } else {
          setJob(null);
        }
      } catch (err) {
        console.error("Error fetching detail:", err);
      } finally {
        setLoading(false);
      }
    };

    // 4. Ubah dependency useEffect menjadi [id]
    if (id) {
      getJobDetail();
    }
  }, [id]);

  // Helper Helper
  const getLogoUrl = (item) => {
    if (item?.company_logo) return item.company_logo;
    const initial = item?.company_name ? item.company_name.charAt(0) : "C";
    return `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff&size=128`;
  };

  const getTimeAgo = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-3">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 text-sm animate-pulse">Memuat detail...</p>
      </div>
    );
  }

  if (!job) return <p className="text-center p-10">Lowongan tidak ditemukan</p>;

  // --- KOMPONEN KONTEN DIALOG (Dipisahkan agar bisa dipakai di Desktop & Mobile) ---
  // --- KOMPONEN KONTEN DIALOG ---
  const ApplicationFormContent = () => (
    <div className="space-y-6 pt-4">
      {/* Label Input */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Resume / CV Anda
        </label>

        {/* LOGIKA TAMPILAN: Belum Upload vs Sudah Upload */}
        {!selectedFile ? (
          // STATE 1: BELUM UPLOAD (Kotak Abu-abu Putus-putus)
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors group"
          >
            <UploadCloud className="w-10 h-10 text-gray-400 group-hover:text-orange-500 mb-2 transition-colors" />
            <p className="text-sm font-medium text-gray-600">
              Klik untuk upload CV / Resume
            </p>
            <p className="text-xs text-gray-400 mt-1">PDF, DOCX (Max 5MB)</p>
          </div>
        ) : (
          // STATE 2: SUDAH UPLOAD (Style Biru Muda Tetap Sama)
          // Class bg-[#f0f9ff] dan border-[#bae6fd] menjaga warna tetap biru
          <div className="bg-[#fff9f0] border border-[#fde0ba] border-dashed rounded-lg p-4 relative transition-all duration-300">
            <div className="flex items-start gap-3">
              {/* Ikon File (Opsional, agar lebih manis) */}
              <div className="bg-white p-2 rounded-md border border-orange-100 hidden sm:block">
                <FileText className="w-6 h-6 text-[#c76b02]" />
              </div>

              {/* File details */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#c76b02] truncate hover:underline cursor-pointer">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatFileSize(selectedFile.size)} • Diupload pada{" "}
                  {new Date().toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                  ,{" "}
                  {new Date().toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>

                {/* Tombol Hapus */}
                <button
                  onClick={handleRemoveFile}
                  className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-red-600 mt-3 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus file
                </button>
              </div>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-2">
          Ukuran maksimum dokumen: 5 MB
        </p>

        {/* Hidden Input (Wajib ada agar fungsi upload berjalan) */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx"
          className="hidden"
        />
      </div>

      {/* Tombol Submit */}
      <div className="pt-2 flex justify-end">
        <Button
          className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-6 shadow-md"
          disabled={!selectedFile} // Optional: Disable jika belum ada file
          onClick={() => alert("Lamaran dikirim! (Logika submit disini)")}
        >
          Lamar
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-10 pt-6 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/lowongan"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-4 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Pencarian
        </Link>

        {/* --- SINGLE CARD WRAPPER --- */}
        <Card className="border-0 shadow-lg rounded-xl overflow-hidden bg-white">
          <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>

          <CardContent className="p-0">
            {/* 1. HEADER SECTION */}
            <div className="p-6 md:p-8 border-b border-gray-100">
              <div className="flex flex-col md:flex-row gap-5 items-start">
                {/* Logo */}
                <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm p-1 flex items-center justify-center">
                  <img
                    src={getLogoUrl(job)}
                    alt="Logo"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>

                {/* Info Utama */}
                <div className="flex-grow w-full">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    {job.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                    <span className="font-semibold text-orange-600 hover:underline cursor-pointer text-sm md:text-base">
                      {job.company_name}
                    </span>
                    {job.is_premium && (
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    )}
                    <span className="text-gray-300 hidden sm:inline">|</span>
                    <span className="text-xs md:text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Tayang {getTimeAgo(job.posted_at)}
                    </span>
                  </div>

                  {/* Desktop Buttons */}
                  <div className="hidden md:flex items-center gap-3 mt-4">
                    {/* --- DIALOG TRIGGER DESKTOP --- */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-8 shadow-md transition-all">
                          Lamar Sekarang
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px] bg-white">
                        <DialogHeader>
                          <DialogTitle className="text-xl font-bold">
                            Lamar posisi {job.title}
                          </DialogTitle>
                        </DialogHeader>
                        <ApplicationFormContent />
                      </DialogContent>
                    </Dialog>
                    {/* --- END DIALOG TRIGGER --- */}

                    {/* <Button
                      variant="outline"
                      className="border-gray-300 text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Bagikan
                    </Button> */}
                  </div>
                </div>
              </div>

              {/* 2. HIGHLIGHTS BAR */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-dashed border-gray-200">
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                    <DollarSign className="w-3 h-3 md:hidden" /> Gaji / Stipend
                  </p>
                  <p className="text-sm font-semibold text-[#0086b3]">
                    {job.stipend || "Dirahasiakan"}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                    <MapPin className="w-3 h-3 md:hidden" /> Lokasi
                  </p>
                  <p
                    className="text-sm font-semibold text-gray-800 "
                    title={job.work_location}
                  >
                    {job.work_location}
                  </p>
                </div>
                {/* <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                    <Briefcase className="w-3 h-3 md:hidden" /> Pengalaman
                  </p>
                  <p className="text-sm font-semibold text-gray-800">
                    {job.years_experience || "-"}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 md:hidden" /> Pendidikan
                  </p>
                  <p
                    className="text-sm font-semibold text-gray-800 truncate"
                    title={job.min_education}
                  >
                    {job.min_education}
                  </p>
                </div> */}
              </div>
            </div>

            {/* 3. CONTENT BODY */}
            <div className="p-6 md:p-8 space-y-8">
              {/* Deskripsi */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 mb-3 border-l-4 border-orange-500 pl-3">
                  Deskripsi Pekerjaan
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base whitespace-pre-line">
                  {job.description}
                </p>
              </section>

              {/* Tanggung Jawab */}
              {job.responsibilities && (
                <section>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-l-4 border-orange-500 pl-3">
                    Tanggung Jawab
                  </h3>
                  <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 text-sm md:text-base">
                    {job.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Kualifikasi */}
              {job.requirements && (
                <section>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-l-4 border-orange-500 pl-3">
                    Kualifikasi
                  </h3>
                  <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 text-sm md:text-base">
                    {job.requirements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Skills */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 mb-3 border-l-4 border-orange-500 pl-3">
                  Skill yang Dibutuhkan
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills_required?.map((skill, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-0 px-3 py-1 font-normal text-sm uppercase"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {(!job.skills_required ||
                    job.skills_required.length === 0) && (
                    <p className="text-gray-500 text-sm italic">
                      Tidak ada skill spesifik yang dicantumkan.
                    </p>
                  )}
                </div>
              </section>

              {/* Benefit */}
              {job.benefits && (
                <section>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-l-4 border-orange-500 pl-3">
                    Keuntungan
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {job.benefits.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-gray-700 text-sm md:text-base bg-orange-50/50 p-2.5 rounded-lg border border-orange-100/50"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* 4. FOOTER CARD */}
            <div className="bg-gray-50 border-t border-gray-100 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-gray-900">Tentang Perusahaan</h3>
              </div>

              {/* BUNGKUS DENGAN LINK */}
              {/* Note: Menggunakan job.company_id jika ada, atau fallback ke job.id untuk demo */}
              <Link href={`/perusahaan/${job.company_id || job.id}`}>
                <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md hover:border-orange-300 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100 p-1">
                      <img
                        src={getLogoUrl(job)}
                        alt="Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      {/* Tambahkan group-hover agar warna berubah saat card dihover */}
                      <p className="font-bold text-gray-900 text-sm group-hover:text-orange-600 transition-colors">
                        {job.company_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {job.industry || "Industri tidak tersedia"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 border-t sm:border-t-0 border-gray-100 pt-3 sm:pt-0">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-gray-400" />
                      <span>{job.company_size || "Ukuran tidak tersedia"}</span>
                    </div>

                    {/* Ubah Link dalam menjadi div agar tidak error nested link */}
                    <div className="flex items-center gap-2 text-blue-600 group-hover:underline">
                      <Globe className="w-4 h-4" />
                      <span>Lihat Profil</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* --- STICKY BOTTOM BAR (Mobile Only) --- */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 md:hidden z-50 flex items-center gap-3 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.1)]">
        <Button
          variant="outline"
          size="icon"
          className="border-gray-300 w-12 h-12 flex-shrink-0"
        >
          <Share2 className="w-5 h-5 text-gray-600" />
        </Button>

        {/* --- DIALOG TRIGGER MOBILE --- */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold h-12 rounded-lg shadow-lg shadow-orange-100">
              Lamar Sekarang
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-white rounded-t-xl sm:rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Lamar posisi {job.title}
              </DialogTitle>
            </DialogHeader>
            <ApplicationFormContent />
          </DialogContent>
        </Dialog>
        {/* --- END DIALOG TRIGGER MOBILE --- */}
      </div>
    </div>
  );
}
