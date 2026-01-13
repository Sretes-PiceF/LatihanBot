"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Calendar,
  ArrowLeft,
  FileText,
  Download,
  Info,
  CheckCircle2,
  Clock,
  MessageSquare,
  Settings2,
  UserX, // Tambahkan icon untuk error state
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDateFormatter } from "@/utils/formatDate";
import { useLang } from "@/components/LanguageProvider";

const STATUS_OPTIONS = [
  { label: "Baru", value: "Baru", color: "bg-blue-500" },
  { label: "Review CV", value: "Review CV", color: "bg-orange-400" },
  { label: "Seleksi", value: "Seleksi", color: "bg-purple-500" },
  { label: "Interview", value: "Interview", color: "bg-indigo-500" },
  { label: "Diterima", value: "Diterima", color: "bg-green-500" },
  { label: "Ditolak", value: "Ditolak", color: "bg-red-500" },
];

export default function HalamanSeleksiPelamar({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const id = params.id;
  const router = useRouter();
  const { formatDate } = useDateFormatter();
  const { locale } = useLang();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStatus, setCurrentStatus] = useState("Baru");

  const appliedJob = {
    title: "Frontend Engineer Intern",
    company: "Tech Stack Academy",
    appliedDate: "2023-12-20",
    batch: "Magang Batch 5",
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        const userRes = await fetch(`/${locale}/api/users/${id}`);
        const userResult = await userRes.json();

        if (userResult.status === "success" && userResult.data) {
          setData(userResult.data);
          // Sync status jika ada di data
          if (userResult.data.statusSeleksi) {
            setCurrentStatus(userResult.data.statusSeleksi);
          }
        } else {
          setData(null);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [id]);

  // 1. Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F2EF] dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  // 2. Error/Empty State (Penting untuk mencegah "Cannot read property of null")
  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F3F2EF] dark:bg-slate-950 gap-4">
        <UserX size={48} className="text-slate-300" />
        <h2 className="text-xl font-bold text-slate-600">
          Kandidat tidak ditemukan
        </h2>
        <Button onClick={() => router.back()} variant="outline">
          Kembali
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 font-sans transition-colors duration-300 pb-10">
      <div className="max-w-6xl mx-auto py-5 px-4">
        {/* Tombol Kembali */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* === LEFT COLUMN === */}
          <div className="lg:col-span-8 space-y-4">
            <Card className="border-none shadow-sm overflow-hidden bg-white dark:bg-gray-900 pt-0">
              <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400"></div>

              <div
                className="h-32 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${
                    data?.bannerUrl ||
                    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073"
                  })`,
                }}
              >
                <div className="w-full h-full bg-black/20 backdrop-blur-[1px]"></div>
              </div>

              <div className="px-8 pb-10">
                <div className="relative flex flex-col md:flex-row gap-6 -mt-12 mb-8 items-end">
                  <Avatar className="w-32 h-32 border-4 border-white dark:border-gray-900 shadow-xl">
                    <AvatarImage src={data?.avatar} className="object-cover" />
                    <AvatarFallback className="text-2xl font-bold bg-orange-100 text-orange-600">
                      {data?.name?.substring(0, 2).toUpperCase() || "??"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 pb-2">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                      {data?.name}
                    </h1>
                    <p className="text-lg font-bold text-orange-600">
                      {data?.role_display || data?.headline}
                    </p>
                    <div className="flex gap-4 mt-2 text-sm text-gray-500 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {data?.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail size={14} /> {data?.email}
                      </span>
                    </div>
                  </div>
                </div>

                <Separator className="my-8" />

                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black tracking-[0.2em] text-gray-400 ">
                      Summary
                    </h2>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px]">
                    {data?.about || "Tidak ada deskripsi."}
                  </p>
                </section>

                {data?.experience?.length > 0 && (
                  <section className="mb-10">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                      <h2 className="text-sm font-black tracking-[0.2em] text-gray-400 ">
                        Experience
                      </h2>
                    </div>
                    <div className="space-y-6">
                      {data.experience.map((exp, i) => (
                        <div key={i} className="flex gap-4 items-start">
                          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <Briefcase className="w-5 h-5 text-orange-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 dark:text-white leading-tight">
                              {exp.title}
                            </h4>
                            <p className="text-sm text-orange-600 font-medium">
                              {exp.organization}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                              {exp.period}
                            </p>
                            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                              {exp.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black tracking-[0.2em] text-gray-400 ">
                      Skills
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data?.skills?.map((skill, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold px-3 py-1"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </section>
              </div>
            </Card>
          </div>

          {/* === RIGHT COLUMN: PANEL SELEKSI === */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="border-none bg-white dark:bg-gray-900 shadow-sm rounded-xl">
              <CardContent className="pt-0 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold leading-tight text-slate-900 dark:text-white">
                      {appliedJob.title}
                    </h3>
                    <p className="text-[10px] font-bold tracking-wide text-slate-400">
                      {appliedJob.company}
                    </p>
                  </div>
                  <span className="text-[9px] font-black tracking-widest text-orange-600 ">
                    Posisi
                  </span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">Ajukan</span>
                  <span className="font-bold text-slate-600 dark:text-slate-300">
                    {appliedJob.appliedDate}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none bg-white dark:bg-gray-900 shadow-sm rounded-xl">
              <CardContent className="pt-0 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black tracking-widest text-slate-400 ">
                    Status Seleksi
                  </label>
                  <Settings2 size={12} className="text-slate-400" />
                </div>
                <Select value={currentStatus} onValueChange={setCurrentStatus}>
                  <SelectTrigger className="h-9 w-full rounded-lg bg-slate-50 dark:bg-slate-800 border-none text-xs font-bold">
                    <SelectValue placeholder="Pilih Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        className="text-xs font-bold"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${opt.color}`}
                          />
                          {opt.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="grid grid-cols-2 gap-2">
                  <Button className="h-9 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-black ">
                    Update
                  </Button>
                  <Button
                    variant="outline"
                    className="h-9 rounded-lg text-[11px] font-black gap-1.5"
                  >
                    <MessageSquare size={13} className="text-orange-600" />{" "}
                    Kirim Pesan
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none bg-white dark:bg-gray-900 shadow-sm rounded-xl">
              <CardContent className="0 space-y-2">
                <h4 className="text-[10px] font-black  tracking-widest text-slate-400">
                  Dokumen
                </h4>

                {[
                  { title: "CV", size: "1.2MB", color: "text-orange-600" },
                  {
                    title: "Rekomendasi",
                    size: "800KB",
                    color: "text-blue-600",
                  },
                ].map((doc, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-orange-400 transition"
                  >
                    <div className="flex items-center gap-2">
                      <FileText size={14} className={doc.color} />
                      <div>
                        <p className="text-[11px] font-bold dark:text-white">
                          {doc.title}
                        </p>
                        <p className="text-[9px] text-slate-400">
                          PDF • {doc.size}
                        </p>
                      </div>
                    </div>
                    <Download
                      size={12}
                      className="text-slate-300 hover:text-orange-600"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
