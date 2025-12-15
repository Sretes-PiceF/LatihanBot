"use client";

import { useEffect, useState, use, useRef } from "react";
import Link from "next/link";
import QRCode from "react-qr-code";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  MapPin,
  CheckCircle2,
  Share2,
  Building2,
  Globe,
  Clock,
  DollarSign,
  Trash2,
  UploadCloud,
  FileText,
  ClipboardList,
  Bookmark,
  ScanLine,
  Laptop,
} from "lucide-react";

export default function InternshipDetailPage({ params }) {
  // 1. UNWRAP PARAMS
  const { id } = use(params);

  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUrl, setCurrentUrl] = useState("");

  // --- STATE UNTUK DIALOG PELAMAR ---
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  // Handle File Upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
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
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }

    const getJobDetail = async () => {
      try {
        setLoading(true);

        // PANGGIL API (API sudah mengembalikan data yang di-JOIN dengan Organization)
        const res = await fetch("/api/interships");
        if (!res.ok) throw new Error("Gagal mengambil data dari API");

        const data = await res.json();

        // Cari Job Utama berdasarkan ID
        // Note: ID dari params string, ID di DB number, gunakan ==
        const foundJob = data.find((item) => item.id == id);

        if (foundJob) {
          // Enrich data job utama dengan default value jika null
          const jobWithDetails = {
            ...foundJob,
            description: foundJob.description || "Deskripsi tidak tersedia.",
            responsibilities: foundJob.responsibilities || [],
            benefits: foundJob.benefits || [],
            requirements: foundJob.requirements || [],
            category: foundJob.category || "General",
            location_type: foundJob.location_type || "Onsite",
            // Pastikan field dari join organization ada
            company_name: foundJob.company_name || "Perusahaan",
            company_logo: foundJob.company_logo || null,
            organization_id: foundJob.organization_id, // Penting untuk Link Profile
            company_type: foundJob.company_type || "Perusahaan Umum", // Mapping dari 'type' organization
          };

          setJob(jobWithDetails);

          // Filter Lowongan Serupa (Kategori sama, ID berbeda)
          const others = data
            .filter(
              (item) => item.category === foundJob.category && item.id != id
            )
            .slice(0, 4);

          setRelatedJobs(others);
        } else {
          setJob(null);
        }
      } catch (err) {
        console.error("Error fetching detail:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getJobDetail();
      window.scrollTo(0, 0);
    }
  }, [id]);

  // Helper Functions
  const getLogoUrl = (item) => {
    if (item?.company_logo && item.company_logo.trim() !== "")
      return item.company_logo;
    return "/images/company.png";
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

  const ApplicationFormContent = () => (
    <div className="space-y-6 pt-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Resume / CV Anda
        </label>
        {!selectedFile ? (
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
          <div className="bg-[#fff9f0] border border-[#fde0ba] border-dashed rounded-lg p-4 relative transition-all duration-300">
            <div className="flex items-start gap-3">
              <div className="bg-white p-2 rounded-md border border-orange-100 hidden sm:block">
                <FileText className="w-6 h-6 text-[#c76b02]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#c76b02] truncate hover:underline cursor-pointer">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatFileSize(selectedFile.size)}
                </p>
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
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx"
          className="hidden"
        />
      </div>
      <div className="pt-2 flex justify-end">
        <Button
          className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-6 shadow-md"
          disabled={!selectedFile}
          onClick={() => alert("Pendaftaran dikirim!")}
        >
          Daftar
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-10 pt-6 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/lowongan"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Pencarian
        </Link>

        {/* --- GRID LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* --- KOLOM KIRI (DETAIL JOB) - 66% width --- */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg rounded-xl overflow-hidden bg-white pt-0 pb-0 mb-8">
              <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>

              <CardContent className="p-0">
                {/* 1. HEADER SECTION */}
                <div className="p-6 md:p-8 border-b border-gray-100">
                  <div className="flex flex-col md:flex-row gap-5 items-start">
                    {/* LOGO PERUSAHAAN */}
                    <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm p-1 flex items-center justify-center">
                      <img
                        src={getLogoUrl(job)}
                        alt="Logo"
                        className="w-full h-full object-contain rounded-lg"
                        onError={(e) => {
                          e.target.src = "/images/company.png";
                          e.target.onerror = null; // Mencegah loop
                        }}
                      />
                    </div>

                    {/* DETAIL JUDUL & BUTTON */}
                    <div className="flex-grow w-full">
                      {/* Badge Kategori */}
                      <div className="mb-2">
                        <Badge
                          variant="outline"
                          className="text-orange-600 border-orange-200 bg-orange-50"
                        >
                          {job.category}
                        </Badge>
                      </div>

                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                        {job.title}
                      </h1>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                        {/* Nama Perusahaan (Link ke Profile Organization) */}
                        <Link href={`/tempat-magang/${job.organization_id}`}>
                          <span className="font-semibold text-orange-600 hover:underline cursor-pointer text-sm md:text-base">
                            {job.company_name}
                          </span>
                        </Link>

                        {job.is_premium && (
                          <CheckCircle2 className="w-4 h-4 text-blue-500" />
                        )}
                        <span className="text-gray-300 hidden sm:inline">
                          |
                        </span>
                        <span className="text-xs md:text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          Tayang {getTimeAgo(job.posted_at)}
                        </span>
                      </div>

                      {/* Desktop Apply Button */}
                      <div className="hidden md:flex items-center gap-3 mt-4">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-8 shadow-md transition-all">
                              Daftar Sekarang
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[600px] bg-white">
                            <DialogHeader>
                              <DialogTitle className="text-xl font-bold">
                                Daftar posisi {job.title}
                              </DialogTitle>
                            </DialogHeader>
                            <ApplicationFormContent />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* QR CODE SECTION */}
                    <div className="hidden md:flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-xl shadow-sm flex-shrink-0 ml-2">
                      <div className="flex items-center gap-1 text-xs text-gray-500 font-semibold mb-2">
                        <ScanLine className="w-3 h-3" />
                        <span>Scan Me</span>
                      </div>
                      {currentUrl && (
                        <div className="p-1 bg-white">
                          <QRCode
                            value={currentUrl}
                            size={90}
                            style={{
                              height: "auto",
                              maxWidth: "100%",
                              width: "100%",
                            }}
                            viewBox={`0 0 256 256`}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* --- HIGHLIGHTS --- */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-dashed border-gray-200">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                        <DollarSign className="w-3 h-3 md:hidden" /> Gaji /
                        Stipend
                      </p>
                      <p className="text-sm font-semibold text-orange-600">
                        {job.stipend || "Tidak Ditampilkan"}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                        <Laptop className="w-3 h-3 md:hidden" /> Tipe Lokasi
                      </p>
                      <p className="text-sm font-semibold text-gray-800">
                        {job.location_type || "Onsite"}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                        <MapPin className="w-3 h-3 md:hidden" /> Lokasi Kantor
                      </p>
                      <a
                        href={`https://www.google.com/maps?q=${encodeURIComponent(
                          job.work_location
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-gray-800 hover:text-orange-600 hover:underline cursor-pointer transition-colors flex items-center gap-1 group/maps"
                        title="Buka di Google Maps"
                      >
                        <span className="truncate">{job.work_location}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 2. BODY CONTENT */}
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
                  {job.responsibilities && job.responsibilities.length > 0 && (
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
                  {job.requirements && job.requirements.length > 0 && (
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
                    </div>
                  </section>

                  {/* Benefits */}
                  {job.benefits && job.benefits.length > 0 && (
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

                {/* 3. FOOTER CARD COMPANY */}
                <div className="bg-gray-50 border-t border-gray-100 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <h3 className="font-bold text-gray-900">
                      Tentang Perusahaan
                    </h3>
                  </div>
                  {/* UPDATE LINK KE ID ORGANIZATION */}
                  <Link href={`/tempat-magang/${job.organization_id}`}>
                    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md hover:border-orange-300 transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100 p-1">
                          <img
                            src={getLogoUrl(job)}
                            alt="Logo"
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.src = "/images/company.png";
                              e.target.onerror = null; // Mencegah loop
                            }}
                          />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm group-hover:text-orange-600 transition-colors">
                            {job.company_name}
                          </p>
                          {/* Menampilkan Tipe Perusahaan dari data yang di-join */}
                          <p className="text-xs text-gray-500">
                            {job.company_type || "Industri tidak tersedia"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* --- KOLOM KANAN (RELATED JOBS) --- */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                Lowongan Serupa
              </h3>
              <p className="text-xs text-gray-500 -mt-3">
                Rekomendasi di kategori {job.category}
              </p>

              <div className="flex flex-col gap-4">
                {relatedJobs.length > 0 ? (
                  relatedJobs.map((job) => (
                    <Card
                      key={job.id}
                      className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                      <CardContent className="p-4 flex flex-col h-full relative pl-5">
                        <Link
                          href={`/lowongan/${job.id}`}
                          className="absolute inset-0 z-10"
                        />

                        {/* Header Card */}
                        <div className="flex flex-col items-start mb-2 relative z-20 pointer-events-none gap-1">
                          <h2
                            className="text-[15px] font-bold text-gray-900 capitalize leading-tight line-clamp-2 hover:text-orange-600 transition-colors"
                            title={job.title}
                          >
                            {job.title}
                          </h2>
                          {job.stipend ? (
                            <span className="text-xs font-semibold text-[#0086b3] whitespace-nowrap">
                              {job.stipend}
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
                              Gaji Tidak Ditampilkan
                            </span>
                          )}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-3 relative z-20 pointer-events-none">
                          {job.is_premium && (
                            <span className="bg-[#fff4e5] text-[#d97706] px-1.5 py-0.5 rounded text-[10px] font-medium">
                              Premium
                            </span>
                          )}
                          <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                            {job.location_type || "Onsite"}
                          </span>
                        </div>

                        {/* Company Info */}
                        <div className="flex items-start gap-3 mt-auto mb-3 relative z-20 pointer-events-none">
                          <div className="w-8 h-8 flex-shrink-0 bg-gray-50 rounded p-0.5 border border-gray-100">
                            <img
                              src={getLogoUrl(job)}
                              alt="logo"
                              className="w-full h-full object-contain rounded"
                              onError={(e) => {
                                e.target.src = "/images/company.png";
                                e.target.onerror = null; // Mencegah loop
                              }}
                            />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-semibold text-[#0086b3] truncate max-w-[150px]">
                                {job.company_name}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-0.5">
                              <MapPin className="w-2.5 h-2.5 flex-shrink-0 text-gray-400" />
                              <span className="truncate max-w-[150px]">
                                {job.work_location}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-gray-100 my-1"></div>

                        {/* Footer Card */}
                        <div className="flex justify-between items-center mt-2 relative z-30">
                          <div className="flex flex-wrap items-center gap-2">
                            {job.is_hiring && (
                              <div className="flex items-center gap-1 bg-[#0f7c5e] text-white px-1.5 py-0.5 rounded-sm text-[9px] font-bold">
                                <ClipboardList className="w-2.5 h-2.5" />
                                <span>Recruiting</span>
                              </div>
                            )}
                            <span className="text-[10px] text-[#0f7c5e] font-medium">
                              {getTimeAgo(job.posted_at)}
                            </span>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-[#0086b3] hover:text-[#006d9e] hover:bg-transparent p-0"
                          >
                            <Bookmark className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center p-8 bg-white rounded-xl border border-gray-200">
                    <p className="text-sm text-gray-500">
                      Belum ada lowongan serupa lainnya.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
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
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold h-12 rounded-lg shadow-lg shadow-orange-100">
              Daftar Sekarang
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-white rounded-t-xl sm:rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Daftar posisi {job.title}
              </DialogTitle>
            </DialogHeader>
            <ApplicationFormContent />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
