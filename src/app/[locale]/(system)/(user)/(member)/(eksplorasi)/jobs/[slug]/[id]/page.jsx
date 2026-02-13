"use client";

import { useEffect, useState, use, useRef } from "react";
import Link from "next/link";
import QRCode from "react-qr-code";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  MapPin,
  CheckCircle2,
  Share2,
  Building2,
  Clock,
  DollarSign,
  ClipboardList,
  Bookmark,
  ScanLine,
  Laptop,
  Building,
  Maximize2,
  X,
  Download,
  Loader2,
} from "lucide-react";

import { LoginDialog } from "@/components/LoginDialog";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";

// --- IMPORT UNTUK PDF ---
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

// Helper slugify
const slugify = (text) => {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};

export default function InternshipDetailPage({ params }) {
  const { slug, id } = use(params);
  const { t, locale } = useLang();

  // Ref untuk elemen yang akan dijadikan PDF
  const pdfRef = useRef(null);

  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUrl, setCurrentUrl] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);

  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);

  // --- LOGIKA DOWNLOAD PDF BARU ---
  const getBase64Image = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("CORS error pada gambar:", e);
      return url;
    }
  };

  const handleDownloadPDF = async () => {
    if (!job || !pdfRef.current) return;
    setIsDownloading(true);

    const element = pdfRef.current;

    try {
      // 1. Handle gambar logo agar tidak blank (masalah CORS)
      const logoImg = element.querySelector("#pdf-logo-img");
      const originalSrc = logoImg?.src;

      if (logoImg && getLogoUrl(job)) {
        const base64 = await getBase64Image(getLogoUrl(job));
        logoImg.src = base64;
      }

      // Tunggu sebentar agar render ulang dengan base64 selesai
      await new Promise((resolve) => setTimeout(resolve, 500));

      // 2. Konversi HTML ke PNG (Capture High Quality)
      const dataUrl = await toPng(element, {
        quality: 1.0,
        pixelRatio: 2, // Biar teks tajam
        backgroundColor: "#ffffff",
      });

      // 3. Hitung dimensi gambar hasil capture
      const imgProps = new Image();
      imgProps.src = dataUrl;
      await new Promise((resolve) => {
        imgProps.onload = resolve;
      });

      const pdfWidth = imgProps.width;
      const pdfHeight = imgProps.height;

      // 4. Inisialisasi jsPDF dengan ukuran custom (1 Halaman Full)
      // Format array [pdfWidth, pdfHeight] membuat kertas menyesuaikan konten
      const pdf = new jsPDF({
        orientation: pdfWidth > pdfHeight ? "l" : "p",
        unit: "px",
        format: [pdfWidth, pdfHeight],
      });

      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);

      // 5. Simpan file: NamaOrganisasi-NamaLowongan.pdf
      const fileName = `${slugify(job.company_name)}-${slugify(job.title)}.pdf`;
      pdf.save(fileName);

      // Kembalikan src logo (opsional)
      if (logoImg && originalSrc) logoImg.src = originalSrc;
    } catch (error) {
      console.error("Gagal cetak PDF:", error);
      alert("Gagal mengunduh PDF. Silakan coba lagi.");
    } finally {
      setIsDownloading(false);
    }
  };

  // LOGIKA BODY LOCK
  useEffect(() => {
    if (isQrOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isQrOpen]);

  const handleApplyClick = () => {
    const userData = localStorage.getItem("session_user");
    if (!userData) {
      setIsLoginOpen(true);
    } else {
      setIsApplyOpen(true);
    }
  };

  const handleApplicationSuccess = () => {
    alert(t("internship_detail.messages.apply_success"));
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }

    const getJobDetail = async () => {
      try {
        setLoading(true);

        // 1. Fetch Detail Lowongan (Single Object)
        // Hapus locale jika folder api tidak di dalam [locale]
        const res = await fetch(`/${locale}/api/interships/${id}`);

        if (!res.ok) throw new Error("Gagal mengambil data dari API");

        // DATA INI ADALAH OBJECT, BUKAN ARRAY
        const foundJob = await res.json();

        if (foundJob && foundJob.id) {
          // Tidak perlu mapping manual Organization lagi karena API sudah JOIN
          // Langsung set default value jika ada yang null
          const jobWithDetails = {
            ...foundJob,
            description: foundJob.description || "Deskripsi tidak tersedia.",
            responsibilities: foundJob.responsibilities || [],
            benefits: foundJob.benefits || [],
            requirements: foundJob.requirements || [],
            category: foundJob.category || "General",
            location_type: foundJob.location_type || "Onsite",
            // Data company sudah ada dari API response kamu
            company_name:
              foundJob.company_name || t("internship_detail.company.general"),
            company_logo: foundJob.company_logo || "/images/company.webp",
            company_type: foundJob.company_type || "General",
          };

          setJob(jobWithDetails);

          // 2. Fetch Related Jobs (Perlu fetch ulang semua data karena endpoint [id] cuma return 1)
          try {
            const resAll = await fetch(`/${locale}/api/interships`); // Fetch semua data
            if (resAll.ok) {
              const allData = await resAll.json(); // Ini baru ARRAY

              const filteredCandidates = allData.filter(
                (item) => item.category === foundJob.category && item.id != id,
              );

              const shuffledCandidates = filteredCandidates.sort(
                () => 0.5 - Math.random(),
              );

              const others = shuffledCandidates.slice(0, 4).map((o) => ({
                ...o,
                slug: slugify(o.title),
                // Pastikan ada fallback logo untuk card related
                company_logo: o.company_logo || "/images/company.webp",
              }));

              setRelatedJobs(others);
            }
          } catch (errRelated) {
            console.warn("Gagal load related jobs:", errRelated);
          }
        } else {
          setJob(null);
        }
      } catch (err) {
        console.error("Error fetching detail:", err);
        setJob(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getJobDetail();
      window.scrollTo(0, 0);
    }
  }, [id, t, locale]);

  const getLogoUrl = (item) => {
    if (item?.company_logo && item.company_logo.trim() !== "")
      return item.company_logo;
    return "/images/company.webp";
  };

  const getTimeAgo = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString(
      locale === "id" ? "id-ID" : "en-US",
      { day: "numeric", month: "long", year: "numeric" },
    );
  };

  const getLocationTypeBadge = (type) => {
    switch (type) {
      case "Remote":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      case "Hybrid":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      default:
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-950 gap-3">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 dark:text-gray-400 text-sm animate-pulse">
          {t("internship_detail.loading")}
        </p>
      </div>
    );
  }

  if (!job)
    return (
      <p className="text-center p-10 dark:text-gray-200">
        {t("internship_detail.not_found")}
      </p>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24 md:pb-10 pt-6 font-sans transition-colors duration-300">
      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
      <ApplicationDialog
        open={isApplyOpen}
        onOpenChange={setIsApplyOpen}
        jobTitle={job.title}
        onSubmit={handleApplicationSuccess}
      />

      {isQrOpen && (
        <div className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center select-none animate-in fade-in duration-200">
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start pointer-events-none">
            <div className="text-white">
              <h2 className="text-lg font-bold leading-tight">{job.title}</h2>
            </div>
            <button
              onClick={() => setIsQrOpen(false)}
              className="pointer-events-auto p-2 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="relative group px-4">
            <div className="bg-white p-10 rounded shadow-2xl transform transition-all duration-300 scale-100">
              {currentUrl && (
                <QRCode
                  value={currentUrl}
                  size={700}
                  style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                  viewBox={`0 0 256 256`}
                />
              )}
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center">
              <p className="text-gray-100 text-xs tracking-widest uppercase">
                {currentUrl}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <Link
            href={`/${locale}/internships`}
            className="flex items-center gap-2 text-gray-500 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">Kembali</span>
          </Link>

          <Button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            variant="outline"
            className="border-orange-600 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/20 rounded-full font-bold gap-2"
          >
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {isDownloading ? "Generating..." : "Download PDF"}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* ... (Konten Utama Website Tidak Berubah) ... */}
          {/* Untuk mempersingkat jawaban, saya tidak mengubah bagian UI Web karena sudah benar */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg rounded-xl overflow-hidden bg-white dark:bg-slate-900 dark:shadow-slate-900/50 pt-0 pb-0 mb-8 transition-colors">
              <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>

              <CardContent className="p-0">
                <div className="px-6 border-b border-gray-100 dark:border-slate-800">
                  <div className="flex flex-col md:flex-row gap-5 items-start mt-6">
                    <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-1 flex items-center justify-center">
                      <img
                        src={getLogoUrl(job)}
                        alt="Logo"
                        className="w-full h-full object-contain rounded-lg"
                        onError={(e) => {
                          e.target.src = "/images/company.webp";
                          e.target.onerror = null;
                        }}
                      />
                    </div>

                    <div className="flex-grow w-full">
                      <div className="mb-2">
                        <Badge
                          variant="outline"
                          className="text-orange-600 border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300"
                        >
                          {job.category}
                        </Badge>
                      </div>

                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                        {job.title}
                      </h1>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                        <Link
                          href={`/internship-places/${job.organization_id}`}
                          prefetch={false}
                        >
                          <span className="font-semibold text-orange-600 hover:underline cursor-pointer text-sm md:text-base dark:text-orange-400">
                            {job.company_name}
                          </span>
                        </Link>
                        {job.is_premium && (
                          <CheckCircle2 className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                        )}
                        <span className="text-gray-300 dark:text-slate-600 hidden sm:inline">
                          |
                        </span>
                        <span className="text-xs md:text-sm text-gray-500 dark:text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {t("internship_detail.header.posted_on")}{" "}
                          {getTimeAgo(job.posted_at)}
                        </span>
                      </div>

                      <div className="hidden md:flex items-center gap-3 mt-4">
                        <Button
                          onClick={handleApplyClick}
                          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-8 shadow-md transition-all"
                        >
                          {t("internship_detail.header.apply_button")}
                        </Button>
                      </div>
                    </div>

                    <div
                      onClick={() => setIsQrOpen(true)}
                      className="hidden md:flex flex-col items-center justify-center p-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-sm flex-shrink-0 ml-2 cursor-pointer hover:border-orange-500 transition-all group relative"
                    >
                      <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/5 rounded-xl transition-all flex items-center justify-center">
                        <Maximize2 className="w-6 h-6 text-orange-500 opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100" />
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-400 font-semibold mb-2">
                        <ScanLine className="w-3 h-3" />{" "}
                        <span>{t("internship_detail.header.scan_me")}</span>
                      </div>
                      {currentUrl && (
                        <div className="p-1 bg-white rounded-md border border-gray-100">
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 py-3 border-t border-dashed border-gray-200 dark:border-slate-800">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 dark:text-slate-400 uppercase font-bold tracking-wide flex items-center gap-1">
                        <DollarSign className="w-3 h-3 md:hidden" />{" "}
                        {t("internship_detail.summary.stipend")}
                      </p>
                      <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                        {job.stipend ||
                          t("internship_detail.summary.not_disclosed")}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 dark:text-slate-400 uppercase font-bold tracking-wide flex items-center gap-1">
                        <Laptop className="w-3 h-3 md:hidden" />{" "}
                        {t("internship_detail.summary.location_type")}
                      </p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                        {job.location_type || "Onsite"}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 dark:text-slate-400 uppercase font-bold tracking-wide flex items-center gap-1">
                        <MapPin className="w-3 h-3 md:hidden" />{" "}
                        {t("internship_detail.summary.office_location")}
                      </p>
                      <span className="text-sm font-semibold text-gray-800 dark:text-slate-200 truncate">
                        {job.work_location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  <section>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">
                      {t("internship_detail.sections.description")}
                    </h3>
                    <p className="text-gray-600 dark:text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-line">
                      {job.description}
                    </p>
                  </section>

                  {job.responsibilities?.length > 0 && (
                    <section>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">
                        {t("internship_detail.sections.responsibilities")}
                      </h3>
                      <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 dark:text-slate-300 text-sm md:text-base">
                        {job.responsibilities.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {job.requirements?.length > 0 && (
                    <section>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">
                        {t("internship_detail.sections.qualifications")}
                      </h3>
                      <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 dark:text-slate-300 text-sm md:text-base">
                        {job.requirements.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <section>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">
                      {t("internship_detail.sections.skills_required")}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {job.skills_required?.map((skill, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-0 px-3 py-1 font-normal text-sm uppercase dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </section>

                  {job.benefits?.length > 0 && (
                    <section>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">
                        {t("internship_detail.sections.benefits")}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {job.benefits.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-gray-700 dark:text-slate-300 text-sm md:text-base bg-orange-50/50 p-2.5 rounded-lg border border-orange-100/50 dark:bg-orange-900/10 dark:border-orange-800/30"
                          >
                            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-800 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Building2 className="w-5 h-5 text-gray-400 dark:text-slate-500" />
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {t("internship_detail.company.about")}
                    </h3>
                  </div>
                  <Link
                    href={`/internship-places/${job.organization_id}`}
                    prefetch={false}
                  >
                    <div className="bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-50 dark:bg-slate-900 rounded-lg flex items-center justify-center border border-gray-100 dark:border-slate-800 p-1">
                          <img
                            src={getLogoUrl(job)}
                            alt="Logo"
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.src = "/images/company.webp";
                              e.target.onerror = null;
                            }}
                          />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                            {job.company_name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-slate-400">
                            {job.company_type ||
                              t("internship_detail.company.industry_fallback")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                {t("internship_detail.sidebar.related_title")}
              </h3>
              <div className="flex flex-col gap-4">
                {relatedJobs.length > 0 ? (
                  relatedJobs.map((job) => (
                    <Card
                      key={job.id}
                      className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>
                      <CardContent className="pl-6 md:pl-7 flex flex-col h-full relative">
                        <Link
                          href={`/jobs/${job.slug}/${job.id}`}
                          rel="noopener noreferrer"
                          className="absolute inset-0 z-10"
                          prefetch={false}
                        />
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 relative z-20 pointer-events-none gap-1 sm:gap-0">
                          <div className="pr-4">
                            {job.category && (
                              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block dark:text-gray-500">
                                {job.category}
                              </span>
                            )}
                            <h2 className="text-[16px] md:text-[17px] font-bold text-gray-900 capitalize leading-tight line-clamp-2 hover:text-orange-600 transition-colors dark:text-gray-100 dark:hover:text-orange-400">
                              {job.title}
                            </h2>
                          </div>
                          {job.stipend ? (
                            <span className="text-[13px] md:text-[14px] font-semibold text-[#0086b3] whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-md mt-1 sm:mt-0 dark:bg-blue-900/30 dark:text-blue-300">
                              {job.stipend}
                            </span>
                          ) : (
                            <span className="text-[12px] md:text-[13px] font-medium text-gray-400 whitespace-nowrap mt-1 sm:mt-0 dark:text-gray-500">
                              {t("internship_detail.sidebar.salary_hidden")}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col gap-2 mb-4 relative z-20 pointer-events-none">
                          <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                            {job.is_premium && (
                              <span className="bg-[#fff4e5] text-[#d97706] px-2 py-1 rounded-sm border border-[#fde68a] dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800">
                                Premium
                              </span>
                            )}
                            {job.location_type && (
                              <span
                                className={cn(
                                  "px-2 py-1 rounded-sm flex items-center gap-1",
                                  getLocationTypeBadge(job.location_type),
                                )}
                              >
                                {job.location_type === "Remote" ||
                                job.location_type === "Hybrid" ? (
                                  <Laptop className="w-3 h-3" />
                                ) : (
                                  <Building className="w-3 h-3" />
                                )}
                                {job.location_type}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                            {job.skills_required?.[0] && (
                              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase border border-gray-200 dark:bg-slate-800 dark:text-gray-300 dark:border-slate-700">
                                {job.skills_required[0]}
                              </span>
                            )}
                            {job.skills_required?.length > 1 && (
                              <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-sm border border-gray-200 dark:bg-slate-800 dark:text-gray-400 dark:border-slate-700">
                                +{job.skills_required.length - 1}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                          <div className="w-10 h-10 flex-shrink-0 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center dark:bg-slate-950 dark:border-slate-800">
                            <img
                              src={getLogoUrl(job)}
                              alt="logo"
                              className="w-full h-full object-contain rounded-lg"
                              onError={(e) => {
                                e.target.src = "/images/company.webp";
                                e.target.onerror = null;
                              }}
                            />
                          </div>
                          <div className="flex flex-col min-w-0 justify-center">
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-bold text-gray-800 truncate max-w-[150px] md:max-w-[200px] dark:text-gray-200">
                                {job.company_name ||
                                  t("internship_detail.company.general")}
                              </span>
                              {job.is_premium && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5 dark:text-gray-400">
                              <MapPin className="w-3 h-3 flex-shrink-0 text-gray-400 dark:text-gray-500" />
                              <span className="truncate max-w-[150px] md:max-w-[200px]">
                                {job.work_location}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="border-t border-gray-100 my-1 dark:border-slate-800"></div>
                        <div className="flex justify-between items-center mt-3 relative z-30">
                          <div className="flex flex-wrap items-center gap-2 justify-between">
                            <div className="flex items-center gap-2">
                              {job.is_hot && (
                                <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-wide dark:bg-red-900/30 dark:text-red-300">
                                  {t("internship_detail.sidebar.hot_label")}
                                </span>
                              )}
                              {job.is_hiring && (
                                <div className="flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                                  <ClipboardList className="w-3 h-3" />
                                  <span className="hidden sm:inline">
                                    {t(
                                      "internship_detail.sidebar.hiring_active",
                                    )}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] md:text-[11px] text-gray-400 font-medium dark:text-gray-500">
                              {getTimeAgo(job.posted_at)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-gray-400 hover:text-orange-500 hover:bg-orange-50 p-0 rounded-full transition-colors dark:text-gray-500 dark:hover:text-orange-400 dark:hover:bg-orange-900/20"
                            >
                              <Bookmark className="w-5 h-5" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center p-8 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800">
                    <p className="text-sm text-gray-500 dark:text-slate-400">
                      {t("internship_detail.sidebar.empty_related")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- RENDER PDF TEMPLATE (OFF-SCREEN) --- */}
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          width: "800px",
          zIndex: -50,
          backgroundColor: "#f8fafc", // Background abu-abu sangat muda agar kertas putih terlihat kontras
        }}
      >
        <div
          ref={pdfRef}
          className="bg-white font-sans text-slate-900 p-0 overflow-hidden relative"
          style={{ minHeight: "1130px" }} // Menyamakan dengan rasio A4
        >
          {/* Dekorasi Background Flyer */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-bl-full opacity-10 -z-0"></div>
          <div className="absolute top-0 left-0 w-full h-3 bg-orange-600"></div>

          <div className="relative z-10">
            {/* Header Section: Hero Style */}
            <div className="pt-12 px-10 pb-8 bg-slate-900 text-white">
              <div className="flex justify-between items-start">
                <div className="flex-grow">
                  <span className="inline-block px-3 py-1 rounded bg-orange-500 text-white text-xs font-bold uppercase tracking-widest mb-4">
                    {job.category} • {job.location_type || "Onsite"}
                  </span>
                  <h2 className="text-xl font-medium text-orange-400 mb-1 uppercase tracking-tight">
                    We Are Hiring
                  </h2>
                  <h1 className="text-5xl font-extrabold leading-tight mb-4">
                    {job.title}
                  </h1>
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-12 bg-orange-500"></div>
                    <span className="text-2xl font-semibold text-slate-200 uppercase tracking-wide">
                      {job.company_name}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="w-28 h-28 bg-white p-3 rounded-xl shadow-xl mb-4 border-2 border-orange-500">
                    <img
                      id="pdf-logo-img"
                      src={getLogoUrl(job)}
                      alt="Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Info Bar (Horizontal Pill) */}
            <div className="px-10 -mt-6">
              <div className="grid grid-cols-3 bg-white shadow-xl rounded-2xl border border-gray-100 divide-x divide-gray-100 overflow-hidden">
                <div className="p-4 text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">
                    {t("internship_detail.summary.stipend")}
                  </p>
                  <p className="text-sm font-bold text-slate-800">
                    {job.stipend || "Not Disclosed"}
                  </p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">
                    {t("internship_detail.summary.office_location")}
                  </p>
                  <p className="text-sm font-bold text-slate-800">
                    {job.work_location}
                  </p>
                </div>
                <div className="p-4 text-center bg-orange-50">
                  <p className="text-[10px] text-orange-400 uppercase font-bold tracking-widest mb-1">
                    Posted On
                  </p>
                  <p className="text-sm font-bold text-orange-700">
                    {getTimeAgo(job.posted_at)}
                  </p>
                </div>
              </div>
            </div>

            {/* Main Content Body */}
            <div className="p-10 grid grid-cols-12 gap-10">
              {/* Left Column (Main Info) */}
              <div className="col-span-7 space-y-8">
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-6 bg-orange-500 rounded-full"></div>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-slate-800">
                      Job Description
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm text-justify whitespace-pre-line">
                    {job.description}
                  </p>
                </section>

                {job.responsibilities?.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-6 bg-orange-500 rounded-full"></div>
                      <h3 className="text-lg font-bold uppercase tracking-tight text-slate-800">
                        Responsibilities
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {job.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <span className="text-orange-500 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              {/* Right Column (Requirements & QR) */}
              <div className="col-span-5 space-y-8">
                {job.requirements?.length > 0 && (
                  <section className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                      Requirements
                    </h3>
                    <ul className="space-y-3">
                      {job.requirements.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-gray-600 leading-snug flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                <section>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">
                    Skills Needed
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {job.skills_required?.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-white text-slate-700 border border-slate-200 px-2 py-1 rounded text-[10px] font-bold uppercase"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                {/* QR Code Section - Dibuat menonjol sebagai Call to Action */}
                <div className="bg-orange-600 rounded-2xl p-6 text-center text-white shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4">
                    Apply Now
                  </p>
                  {currentUrl && (
                    <div className="inline-block p-3 bg-white rounded-xl mb-4">
                      <QRCode
                        value={currentUrl}
                        size={100}
                        viewBox={`0 0 256 256`}
                      />
                    </div>
                  )}
                  <p className="text-[10px] opacity-90 leading-tight">
                    Scan this QR code to view the detail and submit your
                    application
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-center border-t border-gray-100">
              <div className="text-slate-400 text-[10px] font-medium italic">
                Generated by TalentNet • {new Date().toLocaleDateString()}
              </div>
              <div className="text-orange-500 font-bold text-xs tracking-tighter uppercase">
                talentnet.id
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Button Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 md:hidden z-50 flex items-center gap-3 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.1)] transition-colors">
        <Button
          variant="outline"
          size="icon"
          className="border-gray-300 w-12 h-12 flex-shrink-0 dark:border-slate-700 dark:bg-transparent dark:text-slate-300"
        >
          <Share2 className="w-5 h-5 text-gray-600 dark:text-slate-300" />
        </Button>
        <Button
          onClick={handleApplyClick}
          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold h-12 rounded-lg shadow-lg shadow-orange-100 dark:shadow-none"
        >
          {t("internship_detail.header.apply_button")}
        </Button>
      </div>
    </div>
  );
}
