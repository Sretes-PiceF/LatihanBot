"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  MapPin,
  Building2,
  Star,
  Share2,
  Bookmark,
  Globe,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  ListTodo,
  BookOpen,
  BarChart3,
  FileBadge,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

// Import Utilities
import { slugify } from "@/utils/slugify"; // <--- Pastikan path import benar
import { useDateFormatter } from "@/utils/formatDate";
import Link from "next/link";

// Import Sub-komponen
import JobDetailView from "@/components/page/internships/JobDetailView";
import SelectionProcessView from "@/components/page/internships/SelectionProcessView";
import EvaluationView from "@/components/page/internships/EvaluationView";
import CompanyDetailView from "@/components/page/internships/CompanyDetailView";
import LogbookView from "@/components/page/internships/LogbookView";
import LoadingSkeleton from "@/components/page/internships/LoadingSkeleton";
import ProjectsView from "@/components/page/my-internship/project-tab";
import TasksListView from "@/components/page/my-internship/tasks-tab";
import LogbookListView from "@/components/page/my-internship/logbook-tabs";

// Placeholder View
const PlaceholderView = ({ title }) => (
  <Card className="border-dashed border-2">
    <CardContent className="h-40 flex items-center justify-center text-slate-400">
      Konten {title} akan muncul di sini
    </CardContent>
  </Card>
);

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
          fetch(`/${locale}/api/organization`),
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
  if (!data?.internship) return null;

  const status = data.role.status?.toLowerCase();
  const isActive = status === "active" || status === "completed";

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950 pb-20 font-sans">
      {/* --- HERO SECTION --- */}
      <div className="relative bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800">
        <div className="h-48 md:h-64 w-full overflow-hidden relative bg-gray-200">
          <img
            src="/images/org-banner/i3.webp"
            alt="Banner"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="max-w-full mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row items-start gap-6 -mt-16 md:-mt-20 mb-6">
            <div className="relative z-10 p-1 bg-white dark:bg-slate-900 rounded-xl shadow-lg">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-white border border-gray-100 flex items-center justify-center">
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
                    <CheckCircle2 className="text-blue-500 fill-blue-500 text-white w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 text-sm md:text-base">
                    {/* --- UPDATE LINK DISINI --- */}
                    <Link
                      href={`/internship-places/${slugify(data.organization.name)}/${data.organization.id}`}
                    >
                      <span className="flex items-center gap-1 font-semibold text-orange-600 hover:text-orange-700 hover:underline transition-all">
                        <Building2 className="w-4 h-4" />{" "}
                        {data.organization.name}
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="icon">
                      <Share2 className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsFavorited(!isFavorited)}
                    >
                      <Bookmark
                        className={cn(
                          "w-5 h-5",
                          isFavorited && "fill-red-500 text-red-500",
                        )}
                      />
                    </Button>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">
                      {formatDate(data.role.active_at)} -{" "}
                      {formatDate(data.role.ended_at)} /{" "}
                      {data.role.active_at && data.role.ended_at
                        ? `${Math.ceil((new Date(data.role.ended_at) - new Date(data.role.active_at)) / (1000 * 60 * 60 * 24 * 30.44))} Bulan`
                        : "6 Bulan"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT (Tabs) --- */}
      <div className="max-w-full mx-auto px-4 md:px-6 py-8">
        <Tabs defaultValue={isActive ? "proyek" : "main"} className="w-full">
          <TabsList className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-1 w-full md:w-auto h-auto rounded-lg mb-6 flex flex-wrap transition-colors">
            {isActive ? (
              <>
                <TabsTrigger
                  value="proyek"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/20 data-[state=active]:text-orange-600 text-gray-600 dark:text-gray-400 rounded-xl px-8 py-3 text-sm font-medium transition-all flex items-center gap-2"
                >
                  Proyek
                </TabsTrigger>

                <TabsTrigger
                  value="tugas"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/20 data-[state=active]:text-orange-600 text-gray-600 dark:text-gray-400 rounded-xl px-8 py-3 text-sm font-medium transition-all flex items-center gap-2"
                >
                  Tugas
                  {/* Badge Oranye seperti gambar */}
                  <span className="flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-orange-600 text-white rounded-full">
                    4
                  </span>
                </TabsTrigger>

                <TabsTrigger
                  value="logbook"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/20 data-[state=active]:text-orange-600 text-gray-600 dark:text-gray-400 rounded-xl px-8 py-3 text-sm font-medium transition-all flex items-center gap-2"
                >
                  LogBook
                </TabsTrigger>

                <TabsTrigger
                  value="penilaian"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/20 data-[state=active]:text-orange-600 text-gray-600 dark:text-gray-400 rounded-xl px-8 py-3 text-sm font-medium transition-all flex items-center gap-2"
                >
                  Penilaian
                  {/* Badge Abu-abu seperti gambar */}
                  <span className="flex items-center justify-center px-1.5 h-5 text-[10px] font-bold bg-slate-100 text-slate-500 rounded-full">
                    12
                  </span>
                </TabsTrigger>

                <TabsTrigger
                  value="sertifikat"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/20 data-[state=active]:text-orange-600 text-gray-600 dark:text-gray-400 rounded-xl px-8 py-3 text-sm font-medium transition-all flex items-center gap-2"
                >
                  Sertifikat
                </TabsTrigger>
              </>
            ) : (
              <>
                <TabsTrigger
                  value="main"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 text-gray-600 rounded-xl px-12 py-3 text-sm font-medium transition-all flex-1"
                >
                  {status === "in_progress"
                    ? "Proses Seleksi"
                    : "Detail Lowongan"}
                </TabsTrigger>
                {/* Anda bisa menambah tab Tentang Kami/Perusahaan di sini agar sama persis layoutnya */}
              </>
            )}
          </TabsList>

          {/* --- CONTENT AREA --- */}
          <div className="mt-4">
            <TabsContent
              value="proyek"
              className="animate-in fade-in-50 duration-300"
            >
              <ProjectsView
                orgId={data.organization.id}
                userId={JSON.parse(localStorage.getItem("session_user"))?.id}
              />
            </TabsContent>

            <TabsContent
              value="tugas"
              className="animate-in fade-in-50 duration-300"
            >
              <TasksListView projectId={data.internship.id} locale={locale} />
            </TabsContent>

            <TabsContent
              value="logbook"
              className="animate-in fade-in-50 duration-300"
            >
              <LogbookListView
                userId={JSON.parse(localStorage.getItem("session_user"))?.id}
                orgId={data.organization.id}
                locale={locale}
              />
            </TabsContent>

            <TabsContent
              value="penilaian"
              className="animate-in fade-in-50 duration-300"
            >
              <EvaluationView data={data} />
            </TabsContent>

            <TabsContent
              value="sertifikat"
              className="animate-in fade-in-50 duration-300"
            >
              <PlaceholderView title="Sertifikat" />
            </TabsContent>

            <TabsContent
              value="main"
              className="animate-in fade-in-50 duration-300"
            >
              <Card>
                <CardContent className="pt-6">
                  {status === "in_progress" ? (
                    <SelectionProcessView role={data.role} />
                  ) : (
                    <JobDetailView internship={data.internship} />
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
