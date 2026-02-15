"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  Star,
  UserCheck,
  Code,
  Award,
  MapPin,
  Globe,
  Briefcase,
  Calendar,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// --- SUB-KOMPONEN PENILAIAN ---
const EvaluationItem = ({ label, score, max = 5 }) => (
  <div className="space-y-2 group">
    <div className="flex justify-between text-sm">
      <span className="text-slate-500 font-medium group-hover:text-slate-900 transition-colors">
        {label}
      </span>
      <span className="text-[#F04E30] font-bold">
        {score} <span className="text-slate-300 font-normal">/ {max}</span>
      </span>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <div
        className="h-full bg-[#F04E30] rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${(score / max) * 100}%` }}
      />
    </div>
  </div>
);

const EvaluationSection = ({ title, icon: Icon, children }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-orange-50 rounded-lg">
        <Icon className="w-5 h-5 text-[#F04E30]" />
      </div>
      <h3 className="font-bold text-slate-800">{title}</h3>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
      {children}
    </div>
  </div>
);

export default function EvaluationView({ organizationId, locale: propLocale }) {
  const params = useParams();
  const router = useRouter();
  const id = organizationId || params?.id;
  const locale = propLocale || params?.locale || "id";

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  const evaluationData = {
    softSkills: [
      { label: "Disiplin & Ketepatan Waktu", score: 5 },
      { label: "Tanggung Jawab", score: 4 },
      { label: "Etika & Sopan Santun", score: 5 },
      { label: "Kerja Sama Tim", score: 4 },
    ],
    hardSkills: [
      { label: "Kemampuan Teknis", score: 4 },
      { label: "Kualitas Hasil Kerja", score: 4 },
      { label: "Penguasaan Tools", score: 5 },
    ],
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`/${locale}/api/organization`);
        if (res.ok) {
          const allOrgs = await res.json();
          const found = allOrgs.find((o) => String(o.id) === String(id));
          setCompany(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, locale]);

  if (loading)
    return (
      <div className="p-20 text-center animate-pulse text-slate-400">
        Loading...
      </div>
    );
  if (!company)
    return <div className="p-20 text-center">Data tidak ditemukan</div>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 font-sans">
      {/* 1. NAVIGATION HEADER */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="group gap-2 hover:bg-slate-100 rounded-full transition-all"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Kembali</span>
          </Button>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-slate-100 text-slate-600 font-semibold px-3 py-1 text-[10px] tracking-widest uppercase"
            >
              Student Evaluation
            </Badge>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* 2. HERO SECTION */}
        <div className="relative mb-8">
          <div className="h-48 w-full bg-gradient-to-r from-[#F04E30] to-rose-600 rounded-[2rem] overflow-hidden relative shadow-lg shadow-orange-200/50">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="px-8 pb-0 -mt-16 flex flex-col md:flex-row gap-6 items-end relative z-10">
            <Avatar className="h-32 w-32 rounded-3xl border-[6px] border-white shadow-xl shadow-slate-200/50">
              <AvatarImage src={company.logo} className="object-cover" />
              <AvatarFallback className="bg-slate-100 text-2xl font-bold">
                {company.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 mb-2">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                  {company.name}
                </h1>
                <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none px-3 py-0.5 rounded-full text-xs font-bold">
                  COMPLETED
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" />
                  <span>{company.type || "Industry Partner"}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>Batch 2023/2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TABS SECTION */}
        <Tabs defaultValue="evaluation" className="space-y-8">
          <div className="border-b border-slate-200 overflow-x-auto scrollbar-hide">
            <TabsList className="bg-transparent w-full justify-start rounded-none h-auto p-0 gap-8">
              <TabsTrigger value="evaluation" className="tab-trigger-custom">
                Penilaian Magang
              </TabsTrigger>
              <TabsTrigger value="company" className="tab-trigger-custom">
                Tentang Perusahaan
              </TabsTrigger>
            </TabsList>
          </div>

          {/* TAB CONTENT: PENILAIAN */}
          <TabsContent
            value="evaluation"
            className="mt-8 outline-none focus:ring-0"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-slate-800">
                    Detail Evaluasi
                  </h2>
                  <p className="text-sm text-slate-500">
                    Periode: Agt 2023 - Jan 2024
                  </p>
                </div>

                <EvaluationSection
                  title="Sikap & Profesionalisme"
                  icon={UserCheck}
                >
                  {evaluationData.softSkills.map((item, i) => (
                    <EvaluationItem key={i} {...item} />
                  ))}
                </EvaluationSection>

                <EvaluationSection title="Kompetensi Teknis" icon={Code}>
                  {evaluationData.hardSkills.map((item, i) => (
                    <EvaluationItem key={i} {...item} />
                  ))}
                </EvaluationSection>

                <Card className="rounded-2xl border-slate-100 shadow-sm bg-blue-50/50 border-none">
                  <CardContent className="p-6 flex gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg h-fit">
                      <Info className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-blue-900">
                        Catatan Pembimbing Industri
                      </h4>
                      <p className="text-sm text-blue-800/70 leading-relaxed">
                        "Menunjukkan inisiatif yang sangat baik dalam
                        pengembangan fitur frontend. Sangat kooperatif dalam tim
                        dan memiliki kemampuan adaptasi yang cepat terhadap
                        teknologi baru."
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar Content */}
              <div className="lg:col-span-4 space-y-6">
                <Card className="bg-slate-900 text-white rounded-[2.5rem] overflow-hidden shadow-2xl border-0 sticky top-24">
                  <CardContent className="p-10 text-center space-y-6">
                    <div className="inline-block px-4 py-1.5 bg-white/10 rounded-full backdrop-blur-md">
                      <p className="text-[10px] text-orange-400 uppercase font-black tracking-[0.2em]">
                        Final Result
                      </p>
                    </div>
                    <div className="relative inline-block">
                      <div className="text-8xl font-black text-[#F04E30]">
                        A
                      </div>
                      <div className="absolute -top-2 -right-4 bg-emerald-500 w-8 h-8 rounded-full border-4 border-slate-900 flex items-center justify-center">
                        <Star className="w-3 h-3 fill-white text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-bold">
                        4.2{" "}
                        <span className="text-slate-500 text-lg">/ 5.0</span>
                      </div>
                      <p className="text-slate-400 font-medium italic">
                        "Sangat Memuaskan"
                      </p>
                    </div>
                    <Separator className="bg-white/10" />
                    <div className="flex items-center gap-4 text-left bg-white/5 p-5 rounded-[1.5rem] border border-white/10 group hover:bg-white/10 transition-colors">
                      <div className="bg-[#F04E30] p-3 rounded-2xl shadow-lg shadow-orange-500/20">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                          Certification
                        </p>
                        <p className="text-sm font-bold">
                          Terverifikasi Industri
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* TAB CONTENT: TENTANG PERUSAHAAN */}
          <TabsContent
            value="company"
            className="mt-8 outline-none focus:ring-0"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <section className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-800">
                    Tentang Perusahaan
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg italic font-serif">
                    "{company.description}"
                  </p>
                </section>

                <Card className="rounded-[2rem] border-slate-100 shadow-sm overflow-hidden bg-white">
                  <CardHeader className="border-b border-slate-50 p-8">
                    <CardTitle className="text-xl font-bold">
                      Rating & Kultur Industri
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                      <div className="text-center px-8">
                        <div className="text-6xl font-black text-slate-900">
                          4.8
                        </div>
                        <div className="flex gap-1 my-3 justify-center">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className="w-5 h-5 fill-orange-400 text-orange-400"
                            />
                          ))}
                        </div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">
                          Average Rating
                        </p>
                      </div>

                      <div className="flex-1 w-full space-y-6 py-2">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span>Lingkungan Kerja</span>
                            <span className="text-emerald-500">95%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full">
                            <div className="h-full bg-emerald-500 rounded-full w-[95%]" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span>Kualitas Mentorship</span>
                            <span className="text-emerald-500">90%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full">
                            <div className="h-full bg-emerald-500 rounded-full w-[90%]" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span>Fasilitas</span>
                            <span className="text-emerald-500">85%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full">
                            <div className="h-full bg-emerald-500 rounded-full w-[85%]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <Card className="rounded-[2rem] border-slate-100 shadow-sm bg-white overflow-hidden">
                  <CardHeader className="bg-slate-50/50 p-6 border-b border-slate-100">
                    <CardTitle className="text-sm font-black uppercase text-slate-400 tracking-widest">
                      Informasi Kontak
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6 text-sm">
                    <div className="flex gap-4">
                      <div className="bg-orange-50 p-2.5 rounded-xl h-fit">
                        <MapPin className="w-5 h-5 text-[#F04E30]" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-slate-900 underline decoration-orange-200">
                          Alamat Kantor
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                          {company.addresses?.[0]?.detail ||
                            "Alamat tidak tersedia"}
                        </p>
                      </div>
                    </div>
                    <Separator className="bg-slate-100" />
                    <div className="flex gap-4">
                      <div className="bg-orange-50 p-2.5 rounded-xl h-fit">
                        <Globe className="w-5 h-5 text-[#F04E30]" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-slate-900 underline decoration-orange-200">
                          Website
                        </p>
                        <a
                          href={company.website}
                          target="_blank"
                          className="text-[#F04E30] font-black hover:underline break-all"
                        >
                          {company.website?.replace("https://", "")}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <style jsx global>{`
        .tab-trigger-custom {
          @apply relative rounded-none border-none bg-transparent px-0 pb-4 pt-2 font-bold text-slate-400 transition-all text-[15px] uppercase tracking-wider hover:text-slate-600;
        }
        .tab-trigger-custom[data-state="active"] {
          @apply text-[#F04E30] shadow-none bg-transparent;
        }
        .tab-trigger-custom[data-state="active"]::after {
          content: "";
          @apply absolute bottom-0 left-0 w-full h-1 bg-[#F04E30] rounded-full;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
