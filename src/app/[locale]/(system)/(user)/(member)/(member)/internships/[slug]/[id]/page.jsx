"use client";

import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

// Import Sub-komponen
import JobDetailView from "@/components/page/internships/JobDetailView";
import SelectionProcessView from "@/components/page/internships/SelectionProcessView";
import EvaluationView from "@/components/page/internships/EvaluationView";
import CompanyDetailView from "@/components/page/internships/CompanyDetailView";
import LogbookView from "@/components/page/internships/LogbookView";
import LoadingSkeleton from "@/components/page/internships/LoadingSkeleton";

export default function InternshipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { locale } = useLang();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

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
          fetch(`/${locale}/api/organization`),
        ]);

        const roles = await resRoles.json();
        const interns = await resInterns.json();
        const orgs = await resOrgs.json();

        const myRole = roles.find((r) => r.internship_id === targetId);
        const detail = interns.find((i) => i.id === targetId);
        const org = orgs.find((o) => o.id === detail?.organization_id);

        setData({
          role: myRole || { status: "pending" },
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
      <div className="p-20 text-center font-medium">Data tidak ditemukan</div>
    );

  const status = data.role.status?.toLowerCase();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pb-20">
      {/* 1. Header Navigation */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="gap-2 hover:bg-slate-100"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-8 h-8"
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Badge
              variant="secondary"
              className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
            >
              {data.role.role || "GUEST"}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6">
        {/* 2. Hero Section (Banner Style) */}
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 overflow-hidden shadow-sm mb-6">
          {/* Banner Image */}
          <div className="h-48 md:h-64 bg-gradient-to-r from-slate-800 to-slate-600 relative">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          </div>

          <div className="px-8 pb-8">
            <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-end -mt-12 md:-mt-16">
              <Avatar className="h-24 w-24 md:h-32 md:w-32 rounded-3xl border-4 border-white dark:border-slate-900 shadow-xl bg-white">
                <AvatarImage
                  src={data.organization.logo}
                  className="object-contain p-2"
                />
                <AvatarFallback className="text-2xl font-bold">
                  {data.organization.name?.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                    {data.internship.title}
                  </h1>
                  <Badge
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold",
                      status === "active"
                        ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                        : "bg-blue-500 hover:bg-blue-600 text-white",
                    )}
                  >
                    {status}
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-slate-500 dark:text-slate-400 font-medium">
                  <span className="flex items-center gap-1.5 text-[#F04E30] font-bold">
                    <Building2 className="w-4 h-4" /> {data.organization.name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />{" "}
                    {data.internship.location || "Remote / On-site"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />{" "}
                    {data.internship.type || "Internship"}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 w-full md:w-auto pt-4 md:pt-0">
                <Button className="flex-1 md:flex-none bg-[#F04E30] hover:bg-[#d4432a] text-white px-8 rounded-xl font-bold">
                  {status === "active" ? "Buka Dashboard" : "Lamar Sekarang"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Tabs & Content (8 Columns) */}
          <div className="lg:col-span-8 space-y-6">
            <Tabs defaultValue="main" className="w-full">
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 p-1 mb-6">
                <TabsList className="bg-transparent w-full justify-start h-12 gap-2">
                  <TabsTrigger value="main" className="tab-trigger-new">
                    {status === "active" || status === "completed"
                      ? "Progress Kerja"
                      : "Ringkasan"}
                  </TabsTrigger>
                  <TabsTrigger value="company" className="tab-trigger-new">
                    Tentang Perusahaan
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="min-h-[400px]">
                <TabsContent value="main" className="mt-0">
                  {status === "active" || status === "completed" ? (
                    <EvaluationView data={data} />
                  ) : status === "in_progress" ? (
                    <SelectionProcessView role={data.role} />
                  ) : (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-8">
                      <JobDetailView internship={data.internship} />
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="logbook" className="mt-0">
                  <LogbookView />
                </TabsContent>

                <TabsContent value="company" className="mt-0">
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-8">
                    <CompanyDetailView organization={data.organization} />
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>

          {/* RIGHT: Sidebar Info (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Info Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Informasi Magang</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
                    <Calendar className="w-5 h-5 text-[#F04E30]" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Durasi Program
                    </p>
                    <p className="text-sm font-bold">3 - 6 Bulan</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Batas Pendaftaran
                    </p>
                    <p className="text-sm font-bold">24 Oktober 2024</p>
                  </div>
                </div>

                <Separator />

                <div className="pt-2">
                  <p className="text-xs text-slate-500 font-medium mb-3">
                    Keahlian yang dibutuhkan:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["React JS", "Node JS", "UI/UX", "Tailwind"].map(
                      (skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="bg-slate-50 dark:bg-slate-800 border-slate-200 text-slate-700 dark:text-slate-300"
                        >
                          {skill}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-gradient-to-br from-[#F04E30] to-[#f07030] rounded-3xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Butuh Bantuan?</h3>
              <p className="text-white/80 text-sm mb-4">
                Hubungi tim helpdesk kami jika mengalami kendala pendaftaran.
              </p>
              <Button className="w-full bg-white text-[#F04E30] hover:bg-slate-100 font-bold rounded-xl">
                Buka Pusat Bantuan
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .tab-trigger-new {
          @apply flex-1 rounded-xl px-4 py-2 text-sm font-bold text-slate-500 transition-all duration-200;
        }
        .tab-trigger-new[data-state="active"] {
          @apply bg-white dark:bg-slate-800 text-[#F04E30] shadow-sm;
        }
        .tab-trigger-new:hover:not([data-state="active"]) {
          @apply text-slate-700 bg-slate-50 dark:bg-slate-800/50;
        }
      `}</style>
    </div>
  );
}
