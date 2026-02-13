"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  MapPin,
  Calendar,
  Building2,
  BookOpen,
  ClipboardList,
  ExternalLink,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

// Shadcn UI
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";

import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

export default function InternshipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t, locale } = useLang();

  const [combinedData, setCombinedData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ID dari URL adalah internship_id
  const targetInternshipId = parseInt(params.id);

  useEffect(() => {
    const fetchAllNeededData = async () => {
      setLoading(true);
      try {
        // 1. Ambil User ID dari session
        const session = JSON.parse(
          localStorage.getItem("session_user") || "{}",
        );
        const currentUserId = session.id;

        // 2. Fetch semua data yang diperlukan secara paralel
        // Menggunakan query params untuk efisiensi (sesuai route.ts yang Anda buat)
        const [resRoles, resInternships, resOrgs] = await Promise.all([
          fetch(`/${locale}/api/roles?userId=${currentUserId}`),
          fetch(`/${locale}/api/interships`), // Mengikuti typo 'interships'
          fetch(`/${locale}/api/organization`),
        ]);

        const roles = await resRoles.json();
        const internships = await resInternships.json();
        const organizations = await resOrgs.json();

        // 3. Cari data yang spesifik
        // Cari role yang berhubungan dengan internship ini untuk user ini
        const myRole = roles.find(
          (r) => r.internship_id === targetInternshipId,
        );

        // Cari detail internship-nya
        const internshipDetail = internships.find(
          (i) => i.id === targetInternshipId,
        );

        // Cari detail organisasi-nya
        const orgDetail = organizations.find(
          (o) => o.id === internshipDetail?.organization_id,
        );

        if (!internshipDetail) {
          console.error("Internship not found");
          return;
        }

        // 4. Gabungkan menjadi satu objek besar
        setCombinedData({
          role: myRole || {}, // Data progres user (status, active_at)
          internship: internshipDetail, // Data lowongan (description, requirements)
          organization: orgDetail || {}, // Data perusahaan (logo, banner, description)
        });
      } catch (err) {
        console.error("Failed to fetch detail:", err);
      } finally {
        setLoading(false);
      }
    };

    if (targetInternshipId) fetchAllNeededData();
  }, [targetInternshipId, locale]);

  if (loading) return <LoadingSkeleton />;
  if (!combinedData)
    return <div className="p-20 text-center">Data tidak ditemukan</div>;

  const { role, internship, organization } = combinedData;

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-slate-950 pb-20">
      {/* 1. Top Header Navigation */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="gap-2 text-slate-600 hover:text-[#F04E30]"
          >
            <ChevronLeft className="w-4 h-4" />
            Kembali
          </Button>
          <div className="flex gap-2">
            <Badge
              variant="outline"
              className="font-bold text-[10px] py-1 px-3"
            >
              ROLE: {role.role || "MEMBER"}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        {/* 2. Hero Section (Data dari Internship & Organization) */}
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm mb-8">
          {/* Banner Image */}
          <div className="h-32 w-full bg-slate-200 overflow-hidden relative">
            {organization.banner && (
              <img
                src={organization.banner}
                alt="Banner"
                className="w-full h-full object-cover opacity-50"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-white/80 dark:from-slate-900/80 to-transparent" />
          </div>

          <div className="px-6 md:px-10 pb-8 -mt-12 relative flex flex-col md:flex-row gap-8 items-start md:items-end">
            <Avatar className="h-28 w-28 rounded-2xl border-4 border-white dark:border-slate-900 bg-white p-2 shadow-md">
              <AvatarImage src={organization.logo} className="object-contain" />
              <AvatarFallback className="text-3xl font-bold bg-orange-50 text-orange-600">
                {organization.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-2 mb-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {internship.title}
                </h1>
                <Badge
                  className={cn(
                    "border-none px-3 py-1 font-bold text-[10px] uppercase",
                    role.status === "active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-blue-100 text-blue-700",
                  )}
                >
                  {role.status || "PENDING"}
                </Badge>
              </div>
              <p className="text-xl font-bold text-[#F04E30]">
                {organization.name}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {internship.work_location}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" /> {internship.location_type}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Aktif Sejak:{" "}
                  {role.active_at
                    ? new Date(role.active_at).toLocaleDateString("id-ID")
                    : "-"}
                </div>
              </div>
            </div>

            <Button className="bg-[#F04E30] hover:bg-[#d9442a] text-white font-bold px-8 rounded-xl h-12 mb-2 shadow-lg shadow-orange-500/20">
              Hubungi Pembimbing
            </Button>
          </div>
        </div>

        {/* 3. Main Content Parent (Tabs) */}
        <Tabs defaultValue="overview" className="w-full space-y-8">
          <TabsList className="bg-transparent h-auto p-0 gap-8 justify-start flex w-full border-b border-slate-200 rounded-none overflow-x-auto scrollbar-hide">
            <TabsTrigger value="overview" className="tab-trigger-custom">
              <ClipboardList className="w-4 h-4 mr-2" /> Overview
            </TabsTrigger>
            <TabsTrigger value="logbook" className="tab-trigger-custom">
              <BookOpen className="w-4 h-4 mr-2" /> Logbook
            </TabsTrigger>
            <TabsTrigger value="company" className="tab-trigger-custom">
              <Building2 className="w-4 h-4 mr-2" /> Perusahaan
            </TabsTrigger>
          </TabsList>

          {/* 4. Tab Contents */}
          <TabsContent value="overview" className="mt-0 outline-none space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Side: Description & Requirements */}
              <div className="md:col-span-2 space-y-6">
                <Card className="border-slate-200 shadow-sm rounded-2xl">
                  <CardContent className="p-8 space-y-6">
                    <div>
                      <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-[#F04E30] rounded-full" />
                        Deskripsi Pekerjaan
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        {internship.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-lg mb-3">Tanggung Jawab</h4>
                      <ul className="space-y-2">
                        {internship.responsibilities?.map((item, idx) => (
                          <li key={idx} className="flex gap-3 text-slate-600">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Side: Skills & Benefits */}
              <div className="space-y-6">
                <Card className="border-slate-200 shadow-sm rounded-2xl">
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400 mb-4">
                        Skill yang dibutuhkan
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {internship.skills_required?.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="bg-slate-100 text-slate-700 hover:bg-slate-200"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400 mb-4">
                        Benefit Magang
                      </h4>
                      <div className="space-y-2">
                        {internship.benefits?.map((benefit) => (
                          <div
                            key={benefit}
                            className="flex items-center gap-2 text-sm text-slate-600"
                          >
                            <div className="w-1.5 h-1.5 bg-[#F9A01B] rounded-full" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="company" className="mt-0 outline-none">
            <Card className="border-slate-200 shadow-sm rounded-2xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-16 w-16 rounded-xl border border-slate-100">
                    <AvatarImage src={organization.logo} />
                    <AvatarFallback>
                      {organization.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-xl">{organization.name}</h4>
                    <p className="text-slate-500">{organization.type}</p>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {organization.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-400 uppercase font-bold">
                      Email
                    </p>
                    <p className="font-medium">{organization.email}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-400 uppercase font-bold">
                      Website
                    </p>
                    <a
                      href={organization.website}
                      target="_blank"
                      className="font-medium text-[#F04E30] flex items-center gap-1"
                    >
                      Kunjungi Website <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logbook" className="mt-0 outline-none">
            {/* Komponen Logbook akan diletakkan di sini */}
            <Card className="border-slate-200 shadow-sm rounded-2xl p-10 text-center">
              <p className="text-slate-400">
                Belum ada catatan logbook untuk periode ini.
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <style jsx global>{`
        .tab-trigger-custom {
          @apply rounded-none border-b-2 border-transparent pb-4 px-0 font-bold text-slate-500 transition-all text-sm uppercase tracking-wider;
        }
        .tab-trigger-custom[data-state="active"] {
          @apply border-[#F04E30] bg-transparent text-[#F04E30] shadow-none;
        }
      `}</style>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-20 space-y-8">
      <Skeleton className="h-64 w-full rounded-3xl" />
      <div className="flex gap-8">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-8 w-32" />
      </div>
      <div className="grid grid-cols-3 gap-8">
        <Skeleton className="h-96 col-span-2 rounded-2xl" />
        <Skeleton className="h-96 col-span-1 rounded-2xl" />
      </div>
    </div>
  );
}
