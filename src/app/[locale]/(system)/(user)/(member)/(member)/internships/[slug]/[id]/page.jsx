"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  MapPin,
  Calendar,
  Clock,
  Briefcase,
  Share2,
  ExternalLink,
  Building2,
  CheckCircle2,
  Star,
  Bookmark,
  MessageCircle,
  Globe,
  Trophy,
  Laptop,
  Shirt,
  Award,
  ChevronRight,
  X,
  Users,
  Target,
  UserCheck,
  ClipboardList,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

// Import Sub-komponen Anda
import JobDetailView from "@/components/page/internships/JobDetailView";
import SelectionProcessView from "@/components/page/internships/SelectionProcessView";
import EvaluationView from "@/components/page/internships/EvaluationView";
import CompanyDetailView from "@/components/page/internships/CompanyDetailView";
import LogbookView from "@/components/page/internships/LogbookView";
import LoadingSkeleton from "@/components/page/internships/LoadingSkeleton";
import { useDateFormatter } from "@/utils/formatDate";

export default function InternshipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { locale } = useLang();
  const { formatDate } = useDateFormatter();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  const targetId = parseInt(params.id);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const session = JSON.parse(
          localStorage.getItem("session_user") || "{}",
        );
        const [resRoles, resInterns, resOrgs] = await Promise.all([
          fetch(`/${locale}/api/roles?userId=${session.id}`),
          fetch(`/${locale}/api/interships`),
          fetch(`/${locale}/api/organization/`),
        ]);

        const roles = await resRoles.json();
        const interns = await resInterns.json();
        const orgs = await resOrgs.json();

        const myRole = roles.find((r) => r.internship_id === targetId);
        const detail = interns.find((i) => i.id === targetId);
        const org = orgs.find((o) => o.id === detail?.organization_id);

        setData({
          role: myRole || { status: "guest" },
          internship: detail,
          organization: org,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [targetId, locale]);

  if (loading) return <LoadingSkeleton />;
  if (!data?.internship)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-950 p-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Lowongan Tidak Ditemukan
        </h2>
        <Button onClick={() => router.back()} className="mt-4">
          Kembali
        </Button>
      </div>
    );

  const status = data.role.status?.toLowerCase();
  const isEducationOnly = data.organization.status === "pendidikan";

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950 pb-20 font-sans transition-colors duration-300">
      {/* --- HERO SECTION (Identik dengan Company Page) --- */}
      <div className="relative bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800">
        <div className="h-48 md:h-64 w-full overflow-hidden relative bg-gray-200 dark:bg-gray-800">
          <img
            src={"/images/org-banner/i3.webp"}
            alt="Banner"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="max-w-full mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row items-start gap-6 -mt-16 md:-mt-20 mb-6">
            <div className="relative z-10 p-1 bg-white dark:bg-slate-900 rounded-xl shadow-lg transition-colors duration-300">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-white dark:bg-slate-950 border border-gray-100 dark:border-gray-800 flex items-center justify-center transition-colors duration-300">
                <img
                  src={data.organization.logo}
                  alt={data.organization.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>

            <div className="flex-1 pt-2 md:pt-24 min-w-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50">
                      {data.internship.title}
                    </h1>
                    <CheckCircle2
                      className="text-blue-500 fill-blue-500 text-white dark:text-slate-900 w-6 h-6"
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 text-sm md:text-base">
                    <span className="flex items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
                      <Building2 className="w-4 h-4" /> {data.organization.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-orange-500 text-orange-500" />{" "}
                      4.8 (12 Ulasan)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsFavorited(!isFavorited)}
                    className={cn(
                      "border-gray-300 dark:border-gray-700",
                      isFavorited &&
                        "text-red-500 bg-red-50 dark:bg-red-900/20",
                    )}
                  >
                    <Bookmark
                      className={cn("w-5 h-5", isFavorited && "fill-red-500")}
                    />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto pb-4 md:pb-6 gap-6 md:gap-12 text-sm border-t border-gray-100 dark:border-gray-800 pt-4 scrollbar-hide">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap">
              <MapPin className="w-4 h-4 text-orange-500" />
              <span>{data.internship.location || "Lokasi tidak spesifik"}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap">
              <Globe className="w-4 h-4 text-blue-500" />
              <span className="hover:text-blue-600 cursor-pointer">
                Website Perusahaan
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap">
              <Briefcase className="w-4 h-4 text-emerald-500" />
              <span>{data.internship.type || "Full-time Internship"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-full mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="main" className="w-full">
              <TabsList className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-1 w-full md:w-auto h-auto rounded-lg mb-6 flex flex-wrap">
                <TabsTrigger
                  value="main"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 rounded-md px-6 py-2"
                >
                  {status === "active" ? "Progress Kerja" : "Detail Lowongan"}
                </TabsTrigger>
                <TabsTrigger
                  value="company"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 rounded-md px-6 py-2"
                >
                  Tentang Perusahaan
                </TabsTrigger>
              </TabsList>

              <TabsContent
                value="main"
                className="animate-in fade-in-50 duration-300"
              >
                <Card className="">
                  <CardContent className="pt-6">
                    {status === "active" || status === "completed" ? (
                      <EvaluationView data={data} />
                    ) : status === "in_progress" ? (
                      <SelectionProcessView role={data.role} />
                    ) : (
                      <JobDetailView internship={data.internship} />
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent
                value="company"
                className="animate-in fade-in-50 duration-300"
              >
                <Card className="">
                  <CardContent className="pt-6">
                    <CompanyDetailView organization={data.organization} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent
                value="logbook"
                className="animate-in fade-in-50 duration-300"
              >
                <LogbookView />
              </TabsContent>
            </Tabs>
          </div>

          {/* RIGHT COLUMN (Sidebar Identik) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Internship Status Card (Informasi Spesifik User) */}
            <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
              <CardHeader className="border-b border-gray-100 dark:border-gray-800">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Calendar className="w-4 h-4 text-orange-500" /> Informasi
                  Magang Saya
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {/* Tanggal Mulai */}
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-[10px] text-blue-700 dark:text-blue-300 uppercase font-bold mb-1">
                      Mulai
                    </p>
                    <div className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">
                      {formatDate(data.role.active_at)}
                    </div>
                  </div>

                  {/* Tanggal Selesai */}
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <p className="text-[10px] text-orange-700 dark:text-orange-300 uppercase font-bold mb-1">
                      Selesai
                    </p>
                    <div className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">
                      {formatDate(data.role.ended_at)}
                    </div>
                  </div>

                  {/* Durasi Magang */}
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                    <p className="text-[10px] text-emerald-700 dark:text-emerald-300 uppercase font-bold mb-1">
                      Durasi
                    </p>
                    <div className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">
                      {/* Contoh logika durasi statis atau dinamis */}
                      {data.role.active_at && data.role.ended_at
                        ? `${Math.ceil((new Date(data.role.ended_at) - new Date(data.role.active_at)) / (1000 * 60 * 60 * 24 * 30.44))} Bulan`
                        : "6 Bulan"}
                    </div>
                  </div>
                </div>

                {/* Status & Peran */}
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold">
                      Status Keaktifan
                    </span>
                    <Badge
                      className={cn(
                        "text-[10px] px-2 py-0 h-5",
                        status === "active" ? "bg-green-500" : "bg-amber-500",
                      )}
                    >
                      {status === "active" ? "Aktif" : "Selesai"}
                    </Badge>
                  </div>
                </div>

                {/* Progress Bar (Jika sudah aktif) */}
                {status === "active" && (
                  <div className="pt-2">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] font-bold text-gray-500 uppercase">
                        Progress Magang
                      </span>
                      <span className="text-[10px] font-bold text-orange-600">
                        65%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                      <div
                        className="bg-orange-500 h-1.5 rounded-full"
                        style={{ width: "65%" }}
                      ></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Policy Card */}
            <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
              <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                <CardTitle className="text-sm font-bold text-gray-800 dark:text-gray-100">
                  Ketentuan Kerja
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Sistem Kerja
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      Onsite / WFO
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Batas Melamar
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      24 Oktober 2024
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-pink-50 dark:bg-pink-900/20 p-2 rounded-lg text-pink-600 dark:text-pink-400">
                    <Shirt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Dress Code
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      Casual / Bebas Rapi
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Sertifikat
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      Sertifikat Industri
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Card (Tambahan dari Desain Baru) */}
            <div className="bg-gradient-to-br from-orange-600 to-amber-500 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="font-bold text-lg mb-2">Butuh Bantuan?</h3>
              <p className="text-white/80 text-sm mb-4">
                Hubungi tim helpdesk kami jika mengalami kendala pendaftaran.
              </p>
              <Button className="w-full bg-white text-orange-600 hover:bg-gray-100 font-bold border-0">
                Pusat Bantuan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
