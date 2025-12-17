"use client";

import { useEffect, useState, use } from "react";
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
} from "lucide-react";

import { LoginDialog } from "@/components/LoginDialog";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { cn } from "@/lib/utils";

export default function InternshipDetailPage({ params }) {
  const { id } = use(params);

  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUrl, setCurrentUrl] = useState("");

  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleApplyClick = () => {
    const userData = localStorage.getItem("session_user");
    if (!userData) {
      setIsLoginOpen(true);
    } else {
      setIsApplyOpen(true);
    }
  };

  const handleApplicationSuccess = () => {
    alert("Lamaran berhasil dikirim! Silakan cek status di dashboard Anda.");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }

    const getJobDetail = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/interships");
        if (!res.ok) throw new Error("Gagal mengambil data dari API");

        const data = await res.json();
        // Pastikan konversi tipe data ID sesuai (string vs number)
        const foundJob = data.find((item) => item.id == id);

        if (foundJob) {
          const organizationMap = {
            1: {
              name: "Glints",
              logo: "/images/glints.png",
              type: "Technology",
            },
            2: {
              name: "Tokopedia",
              logo: "/images/tokopedia.png",
              type: "E-Commerce",
            },
          };

          let orgData = {
            name: foundJob.company_name || "Perusahaan",
            logo: foundJob.company_logo || "",
            type: "General",
          };

          if (
            !foundJob.company_name &&
            organizationMap[foundJob.organization_id]
          ) {
            orgData = organizationMap[foundJob.organization_id];
          }

          const jobWithDetails = {
            ...foundJob,
            description: foundJob.description || "Deskripsi tidak tersedia.",
            responsibilities: foundJob.responsibilities || [],
            benefits: foundJob.benefits || [],
            requirements: foundJob.requirements || [],
            category: foundJob.category || "General",
            location_type: foundJob.location_type || "Onsite",
            company_name: orgData.name,
            company_logo: orgData.logo,
            organization_id: foundJob.organization_id,
            company_type: foundJob.company_type || orgData.type,
          };

          setJob(jobWithDetails);

          // --- MODIFIKASI: FILTER & ACAK LOWONGAN SERUPA ---

          // 1. Filter: Kategori sama & ID tidak sama dengan job saat ini
          const filteredCandidates = data.filter(
            (item) => item.category === foundJob.category && item.id != id
          );

          // 2. Acak (Shuffle): Menggunakan Math.random
          const shuffledCandidates = filteredCandidates.sort(
            () => 0.5 - Math.random()
          );

          // 3. Ambil 4 teratas setelah diacak
          const others = shuffledCandidates.slice(0, 4);

          const mappedOthers = others.map((o) => {
            const mapOrg = organizationMap[o.organization_id] || {
              name: o.company_name,
              logo: o.company_logo,
            };
            return {
              ...o,
              company_name: mapOrg.name,
              company_logo: mapOrg.logo,
            };
          });

          setRelatedJobs(mappedOthers);
          // --------------------------------------------------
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

  const getLocationTypeBadge = (type) => {
    switch (type) {
      case "Remote":
        return "bg-purple-100 text-purple-700";
      case "Hybrid":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-green-100 text-green-700";
    }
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

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-10 pt-6 font-sans">
      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
      <ApplicationDialog
        open={isApplyOpen}
        onOpenChange={setIsApplyOpen}
        jobTitle={job.title}
        onSubmit={handleApplicationSuccess}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* --- KOLOM KIRI --- */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg rounded-xl overflow-hidden bg-white pt-0 pb-0 mb-8">
              <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>

              <CardContent className="p-0">
                <div className="px-6 border-b border-gray-100">
                  <div className="flex flex-col md:flex-row gap-5 items-start">
                    <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm p-1 flex items-center justify-center">
                      <img
                        src={getLogoUrl(job)}
                        alt="Logo"
                        className="w-full h-full object-contain rounded-lg"
                        onError={(e) => {
                          e.target.src = "/images/company.png";
                          e.target.onerror = null;
                        }}
                      />
                    </div>

                    <div className="flex-grow w-full">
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
                          Dibuat pada {getTimeAgo(job.posted_at)}
                        </span>
                      </div>

                      <div className="hidden md:flex items-center gap-3 mt-4">
                        <Button
                          onClick={handleApplyClick}
                          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-8 shadow-md transition-all"
                        >
                          Daftar Sekarang
                        </Button>
                      </div>
                    </div>

                    <div className="hidden md:flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-xl shadow-sm flex-shrink-0 ml-2">
                      <div className="flex items-center gap-1 text-xs text-gray-500 font-semibold mb-2">
                        <ScanLine className="w-3 h-3" /> <span>Scan Me</span>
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 py-3 border-t border-dashed border-gray-200">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wide flex items-center gap-1">
                        <DollarSign className="w-3 h-3 md:hidden" /> Gaji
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
                      <span className="text-sm font-semibold text-gray-800 truncate">
                        {job.work_location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  <section>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 border-l-4 border-orange-500 pl-3">
                      Deskripsi Pekerjaan
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base whitespace-pre-line">
                      {job.description}
                    </p>
                  </section>

                  {job.responsibilities?.length > 0 && (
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

                  {job.requirements?.length > 0 && (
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

                  {job.benefits?.length > 0 && (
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

                <div className="bg-gray-50 border-t border-gray-100 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <h3 className="font-bold text-gray-900">
                      Tentang Perusahaan
                    </h3>
                  </div>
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
                              e.target.onerror = null;
                            }}
                          />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm group-hover:text-orange-600 transition-colors">
                            {job.company_name}
                          </p>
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

              <div className="flex flex-col gap-4">
                {relatedJobs.length > 0 ? (
                  relatedJobs.map((job) => (
                    <Card
                      key={job.id}
                      className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                      <CardContent className="pl-6 md:pl-7 flex flex-col h-full relative">
                        <Link
                          href={`/lowongan/${job.id}`}
                          className="absolute inset-0 z-10"
                        />

                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 relative z-20 pointer-events-none gap-1 sm:gap-0">
                          <div className="pr-4">
                            {job.category && (
                              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block">
                                {job.category}
                              </span>
                            )}
                            <h2
                              className="text-[16px] md:text-[17px] font-bold text-gray-900 capitalize leading-tight line-clamp-2 hover:text-orange-600 transition-colors"
                              title={job.title}
                            >
                              {job.title}
                            </h2>
                          </div>

                          {job.stipend ? (
                            <span className="text-[13px] md:text-[14px] font-semibold text-[#0086b3] whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-md mt-1 sm:mt-0">
                              {job.stipend}
                            </span>
                          ) : (
                            <span className="text-[12px] md:text-[13px] font-medium text-gray-400 whitespace-nowrap mt-1 sm:mt-0">
                              Gaji Tidak Ditampilkan
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-2 mb-4 relative z-20 pointer-events-none">
                          <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                            {job.is_premium && (
                              <span className="bg-[#fff4e5] text-[#d97706] px-2 py-1 rounded-sm border border-[#fde68a]">
                                Premium
                              </span>
                            )}
                            {job.location_type && (
                              <span
                                className={cn(
                                  "px-2 py-1 rounded-sm flex items-center gap-1",
                                  getLocationTypeBadge(job.location_type)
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
                              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase border border-gray-200">
                                {job.skills_required[0]}
                              </span>
                            )}
                            {job.skills_required?.length > 1 && (
                              <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-sm border border-gray-200">
                                +{job.skills_required.length - 1}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                          <div className="w-10 h-10 flex-shrink-0 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center">
                            <img
                              src={getLogoUrl(job)}
                              alt="logo"
                              className="w-full h-full object-contain rounded-lg"
                              onError={(e) => {
                                e.target.src = "/images/company.png";
                                e.target.onerror = null;
                              }}
                            />
                          </div>
                          <div className="flex flex-col min-w-0 justify-center">
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-bold text-gray-800 truncate max-w-[150px] md:max-w-[200px]">
                                {job.company_name || "Perusahaan"}
                              </span>
                              {job.is_premium && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                              <MapPin className="w-3 h-3 flex-shrink-0 text-gray-400" />
                              <span className="truncate max-w-[150px] md:max-w-[200px]">
                                {job.work_location}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-gray-100 my-1"></div>

                        <div className="flex justify-between items-center mt-3 relative z-30">
                          <div className="flex flex-wrap items-center gap-2 justify-between">
                            <div className="flex items-center gap-2">
                              {job.is_hot && (
                                <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-wide">
                                  HOT
                                </span>
                              )}
                              {job.is_hiring && (
                                <div className="flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold">
                                  <ClipboardList className="w-3 h-3" />
                                  <span className="hidden sm:inline">
                                    Aktif Merekrut
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] md:text-[11px] text-gray-400 font-medium">
                              {getTimeAgo(job.posted_at)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-gray-400 hover:text-orange-500 hover:bg-orange-50 p-0 rounded-full transition-colors"
                            >
                              <Bookmark className="w-5 h-5" />
                            </Button>
                          </div>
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
        <Button
          onClick={handleApplyClick}
          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold h-12 rounded-lg shadow-lg shadow-orange-100"
        >
          Daftar Sekarang
        </Button>
      </div>
    </div>
  );
}
