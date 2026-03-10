"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider"; // Pastikan path ini benar
import {
  Briefcase,
  Users,
  Building2,
  GraduationCap,
  TrendingUp,
  FileCheck,
  ArrowRight,
  Plus,
  School,
  ShieldCheck,
  LayoutDashboard,
  Loader2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/**
 * 1. HELPER & SUB-KOMPONEN (DI LUAR RENDER)
 */

const TYPE_MAPPING = {
  pendidikan: "education",
  education: "education",
  industry: "industry",
  industri: "industry",
};

const StatCard = ({ title, value, description, icon: Icon, color }) => (
  <Card className="overflow-hidden border-none shadow-sm bg-white dark:bg-neutral-900">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold mt-1 tracking-tight">{value}</h3>
          <p className="text-[11px] text-muted-foreground mt-1">
            {description}
          </p>
        </div>
        <div className={`p-3 rounded-2xl ${color}`}>
          <Icon className="size-5" />
        </div>
      </div>
    </CardContent>
  </Card>
);

const IndustryView = ({ orgName, orgPath }) => {
  const router = useRouter();
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Lowongan Aktif"
          value="0"
          description="Baru"
          icon={Briefcase}
          color="bg-orange-100 text-orange-600"
        />
        <StatCard
          title="Total Pelamar"
          value="0"
          description="Perlu tinjau"
          icon={Users}
          color="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="Kandidat Diterima"
          value="0"
          description="Sedang magang"
          icon={FileCheck}
          color="bg-green-100 text-green-600"
        />
      </div>
      <Card className="border-dashed border-2 bg-transparent">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-orange-100 p-4 rounded-full mb-4">
            <Plus className="size-8 text-orange-600" />
          </div>
          <h3 className="font-bold text-xl">Mulai Rekrutmen di {orgName}</h3>
          <p className="text-muted-foreground max-w-sm mb-6 text-sm">
            Publikasikan lowongan magang Anda sekarang.
          </p>
          <Button
            onClick={() => router.push(`${orgPath}/lowongan`)}
            className="bg-[#F04E30] hover:bg-[#d84328] rounded-xl px-8"
          >
            Buat Lowongan Pertama
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

const EducationView = ({ orgPath }) => {
  const router = useRouter();
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total Siswa/Mhs"
          value="0"
          description="Terdaftar"
          icon={GraduationCap}
          color="bg-purple-100 text-purple-600"
        />
        <StatCard
          title="Sedang Magang"
          value="0"
          description="Aktif"
          icon={TrendingUp}
          color="bg-emerald-100 text-emerald-600"
        />
        <StatCard
          title="Mitra Industri"
          value="0"
          description="Terhubung"
          icon={Building2}
          color="bg-blue-100 text-blue-600"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="rounded-2xl bg-white dark:bg-neutral-900 shadow-sm border-none">
          <CardHeader>
            <CardTitle className="text-base font-bold">Data Akademik</CardTitle>
            <CardDescription className="text-xs">
              Kelola pelajar dan pembimbing.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => router.push(`${orgPath}/students`)}
            >
              Kelola Pelajar
            </Button>
          </CardContent>
        </Card>
        <Card className="rounded-2xl bg-white dark:bg-neutral-900 shadow-sm border-none">
          <CardHeader>
            <CardTitle className="text-base font-bold">
              Monitoring Mitra
            </CardTitle>
            <CardDescription className="text-xs">
              Cari kerjasama magang baru.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => router.push(`${orgPath}/partners`)}
            >
              Lihat Mitra
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const HybridView = ({ orgName, orgPath }) => {
  const router = useRouter();
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative overflow-hidden bg-gradient-to-br from-[#F04E30] to-[#F9A01B] rounded-[2rem] p-8 md:p-10 text-white shadow-xl">
        <div className="relative z-10">
          <h2 className="text-3xl font-black italic">
            PUSAT KENDALI {orgName?.toUpperCase()}
          </h2>
          <p className="opacity-90 mt-2 max-w-md text-sm">
            Manajemen ganda: Industri & Pendidikan.
          </p>
        </div>
        <LayoutDashboard className="absolute right-[-40px] bottom-[-40px] size-64 opacity-10 rotate-12" />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="font-bold text-orange-600 uppercase text-xs tracking-widest px-2">
            Panel Industri
          </p>
          <StatCard
            title="Pelamar"
            value="0"
            description="Butuh respon"
            icon={Users}
            color="bg-orange-50 text-orange-500"
          />
          <Button
            variant="ghost"
            className="w-full border-dashed border-2 rounded-2xl h-12"
            onClick={() => router.push(`${orgPath}/lowongan`)}
          >
            Manajemen Lowongan →
          </Button>
        </div>
        <div className="space-y-4">
          <p className="font-bold text-blue-600 uppercase text-xs tracking-widest px-2">
            Panel Akademik
          </p>
          <StatCard
            title="Siswa Magang"
            value="0"
            description="Aktif"
            icon={GraduationCap}
            color="bg-blue-50 text-blue-500"
          />
          <Button
            variant="ghost"
            className="w-full border-dashed border-2 rounded-2xl h-12"
            onClick={() => router.push(`${orgPath}/students`)}
          >
            Manajemen Pelajar →
          </Button>
        </div>
      </div>
    </div>
  );
};

/**
 * 2. KOMPONEN UTAMA
 */
export default function OrganizationDashboard() {
  const params = useParams();
  const slugId = params?.slugId;
  const { t, locale } = useLang();
  const parts = slugId
    ? typeof slugId === "string"
      ? slugId.split("-")
      : []
    : [];
  const id = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const slug = parts.slice(0, -1).join("-"); // Gabungkan sisanya sebagai slug
  const [orgData, setOrgData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrgData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/${locale}/api/organization`);
        if (!res.ok) throw new Error("Gagal mengambil data");

        const json = await res.json();
        const allOrgs = json.data || json;

        // Cari organisasi yang ID-nya cocok dengan params.id dari URL
        const currentOrg = allOrgs.find(
          (o) => String(o.id) === String(params.id),
        );

        if (currentOrg) {
          setOrgData(currentOrg);
        }
      } catch (error) {
        console.error("Dashboard Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchOrgData();
  }, [params.id, locale]);

  const viewInfo = React.useMemo(() => {
    if (!orgData) return null;

    // Normalisasi field status dari API
    const rawStatus = orgData.status || [];
    const statusArray = Array.isArray(rawStatus)
      ? rawStatus.map((s) => s.toLowerCase())
      : [String(rawStatus).toLowerCase()];

    const industry = statusArray.some((s) => TYPE_MAPPING[s] === "industry");
    const education = statusArray.some((s) => TYPE_MAPPING[s] === "education");

    return {
      isIndustry: industry,
      isEducation: education,
      isHybrid: industry && education,
      orgPath: `/organizations/${params.slug}/${params.id}`,
    };
  }, [orgData, params.slug, params.id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="size-10 animate-spin text-orange-500" />
        <p className="text-sm font-medium text-muted-foreground">
          Menghubungkan ke institusi...
        </p>
      </div>
    );
  }

  if (!orgData) {
    return (
      <div className="py-20 text-center">
        <Building2 className="size-12 mx-auto text-gray-300 mb-4" />
        <h3 className="font-bold">Organisasi tidak ditemukan</h3>
        <p className="text-sm text-muted-foreground">
          ID {params.id} tidak terdaftar di akun Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {orgData.name}
          </h1>
          <div className="flex items-center gap-3 mt-1">
            <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[10px] font-black uppercase">
              Dashboard Utama
            </span>
            <div className="h-4 w-px bg-gray-200" />
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              ID: {params.id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white dark:bg-neutral-900 border p-3 rounded-2xl shadow-sm">
          <ShieldCheck className="size-6 text-green-500" />
          <div>
            <p className="text-[10px] uppercase font-black text-gray-400 leading-none mb-1">
              Status
            </p>
            <p className="text-xs font-bold">Institusi Terverifikasi</p>
          </div>
        </div>
      </div>

      {/* RENDERER */}
      <div className="pt-2">
        {viewInfo.isHybrid ? (
          <HybridView orgName={orgData.name} orgPath={viewInfo.orgPath} />
        ) : viewInfo.isIndustry ? (
          <IndustryView orgName={orgData.name} orgPath={viewInfo.orgPath} />
        ) : viewInfo.isEducation ? (
          <EducationView orgPath={viewInfo.orgPath} />
        ) : (
          <div className="py-32 text-center bg-gray-50 dark:bg-neutral-900/40 rounded-[2rem] border-dashed border-2">
            <Building2 className="size-12 mx-auto text-gray-300 mb-4" />
            <p className="text-sm text-muted-foreground">
              Tipe "{orgData.status}" belum dikonfigurasi.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
