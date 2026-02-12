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
  UserCircle,
  ExternalLink,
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

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ID diambil dari URL /[slug]/[id]
  const internshipId = params.id;

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        // Fetch data berdasarkan ID (Bisa disesuaikan ke api/roles atau api/applications)
        const response = await fetch(`/${locale}/api/roles/${internshipId}`);
        if (response.ok) {
          const result = await response.json();
          setData(result);
        }
      } catch (err) {
        console.error("Failed to fetch detail:", err);
      } finally {
        setLoading(false);
      }
    };

    if (internshipId) fetchDetail();
  }, [internshipId, locale]);

  if (loading) return <LoadingSkeleton />;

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
              className="font-bold uppercase tracking-wider text-[10px] py-1 px-3"
            >
              ID: {internshipId}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        {/* 2. Hero Section (Identitas Magang) */}
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm mb-8">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#F04E30] to-[#F9A01B]" />

          <div className="p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <Avatar className="h-24 w-24 rounded-2xl border-2 border-slate-100 bg-white p-2 shadow-sm">
              <AvatarImage
                src={data?.company_logo}
                className="object-contain"
              />
              <AvatarFallback className="text-2xl font-bold bg-orange-50 text-orange-600">
                {data?.company_name?.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {data?.title || "Position Title"}
                </h1>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 py-1 font-bold text-[10px] uppercase">
                  {data?.status || "ACTIVE"}
                </Badge>
              </div>

              <p className="text-xl font-bold text-[#F04E30]">
                {data?.company_name}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {data?.work_location || "Location"}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Mulai:{" "}
                  {data?.active_at
                    ? new Date(data.active_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "-"}
                </div>
              </div>
            </div>

            <Button className="bg-[#F04E30] hover:bg-[#d9442a] text-white font-bold px-6 rounded-xl">
              Hubungi Pembimbing
            </Button>
          </div>
        </div>

        {/* 3. Main Content Parent (Tabs) */}
        <Tabs defaultValue="overview" className="w-full space-y-8">
          {/* Navigasi Tab */}
          <TabsList className="bg-transparent h-auto p-0 gap-8 justify-start flex w-full border-b border-slate-200 rounded-none overflow-x-auto scrollbar-hide">
            <TabsTrigger
              value="overview"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F04E30] data-[state=active]:bg-transparent data-[state=active]:text-[#F04E30] data-[state=active]:shadow-none pb-4 px-0 font-bold text-slate-500 transition-all text-sm uppercase tracking-wider"
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="logbook"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F04E30] data-[state=active]:bg-transparent data-[state=active]:text-[#F04E30] data-[state=active]:shadow-none pb-4 px-0 font-bold text-slate-500 transition-all text-sm uppercase tracking-wider"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Logbook
            </TabsTrigger>
            <TabsTrigger
              value="company"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F04E30] data-[state=active]:bg-transparent data-[state=active]:text-[#F04E30] data-[state=active]:shadow-none pb-4 px-0 font-bold text-slate-500 transition-all text-sm uppercase tracking-wider"
            >
              <Building2 className="w-4 h-4 mr-2" />
              Perusahaan
            </TabsTrigger>
          </TabsList>

          {/* 4. Slot untuk Komponen-Komponen */}
          <TabsContent value="overview" className="mt-0 outline-none">
            <Card className="border-slate-200 shadow-sm rounded-2xl">
              <CardContent className="p-8">
                {/* TEMPATKAN KOMPONEN OVERVIEW ANDA DI SINI */}
                <h4 className="font-bold text-lg mb-4">Informasi Magang</h4>
                <p className="text-slate-600 leading-relaxed">
                  Halaman ini akan menampilkan detail progress magang, tugas
                  yang harus dikerjakan, dan statistik performa mahasiswa.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logbook" className="mt-0 outline-none">
            <Card className="border-slate-200 shadow-sm rounded-2xl">
              <CardContent className="p-8">
                {/* TEMPATKAN KOMPONEN LOGBOOK ANDA DI SINI */}
                <h4 className="font-bold text-lg mb-4">Aktivitas Harian</h4>
                <p className="text-slate-600 leading-relaxed">
                  Daftar laporan harian yang telah dikirimkan oleh mahasiswa
                  selama masa magang.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="company" className="mt-0 outline-none">
            <Card className="border-slate-200 shadow-sm rounded-2xl">
              <CardContent className="p-8">
                {/* TEMPATKAN KOMPONEN PROFIL PERUSAHAAN DI SINI */}
                <h4 className="font-bold text-lg mb-4">Tentang Perusahaan</h4>
                <p className="text-slate-600 leading-relaxed">
                  Informasi mendalam mengenai perusahaan tempat magang
                  berlangsung.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Komponen Loading Skeleton
function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-20">
      <Skeleton className="h-48 w-full rounded-3xl mb-8" />
      <div className="flex gap-8 mb-8">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  );
}
