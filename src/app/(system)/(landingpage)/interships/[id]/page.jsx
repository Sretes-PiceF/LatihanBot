"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  GraduationCap,
  Building2,
  CheckCircle2,
  Globe,
  Share2,
  Calendar,
  Layers,
} from "lucide-react";

export default function InternshipDetailPage({ params }) {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulasi Fetch Data Detail
  useEffect(() => {
    // Di real app, gunakan params.id untuk fetch ke API
    // const id = params.id;

    setTimeout(() => {
      setJob({
        id: 1,
        title: "Sales Executive",
        company_name: "PT Binajasa Sumber Sarana",
        company_logo:
          "https://upload.wikimedia.org/wikipedia/commons/5/53/Wikimedia-logo.png",
        description:
          "Kami mencari Sales Executive yang bersemangat untuk bergabung dengan tim kami. Anda akan bertanggung jawab untuk membangun hubungan dengan klien, mengidentifikasi peluang bisnis baru, dan mencapai target penjualan.",
        responsibilities: [
          "Mengidentifikasi dan menjangkau prospek potensial melalui berbagai saluran.",
          "Mempresentasikan produk dan layanan perusahaan kepada klien potensial.",
          "Menegosiasikan kontrak dan menutup kesepakatan penjualan.",
          "Membangun hubungan jangka panjang dengan klien.",
          "Membuat laporan penjualan mingguan dan bulanan.",
        ],
        requirements: [
          "Pendidikan minimal SMA/SMK/D3/S1 semua jurusan.",
          "Memiliki pengalaman minimal 1 tahun di bidang sales/marketing (Fresh graduate dipersilakan mendaftar).",
          "Memiliki kemampuan komunikasi dan negosiasi yang baik.",
          "Berorientasi pada target dan hasil.",
          "Memiliki kendaraan pribadi dan SIM C.",
        ],
        benefits: [
          "Gaji Pokok Kompetitif + Komisi Penjualan",
          "Tunjangan Transportasi & Makan",
          "BPJS Kesehatan & Ketenagakerjaan",
          "Pelatihan dan Pengembangan Karir",
          "Lingkungan kerja yang suportif",
        ],
        stipend: "Rp 2,6 jt - 5 jt",
        type: "Penuh Waktu",
        work_location: "Medan Perjuangan, Medan",
        posted_at: "2023-10-25",
        industry: "Outsourcing / Recruitment",
        company_size: "50 - 100 Karyawan",
        skills: ["Communication", "Sales Strategy", "Negosiasi", "CRM"],
        is_premium: true,
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 animate-pulse">Memuat detail lowongan...</p>
      </div>
    );
  }

  if (!job) return <p>Data tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* --- HEADER SECTION --- */}
      <div className="bg-white border-b border-gray-200 pt-8 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb / Back */}
          <Link
            href="/interhships"
            className="inline-flex items-center text-sm text-gray-500 hover:text-orange-600 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Daftar Lowongan
          </Link>

          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="flex items-start gap-4">
              {/* Logo Besar */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl border border-gray-100 bg-white shadow-sm p-1 flex items-center justify-center">
                <img
                  src={
                    job.company_logo ||
                    "https://ui-avatars.com/api/?name=" + job.company_name
                  }
                  alt="Logo"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {job.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                  <span className="font-semibold text-orange-600 hover:underline cursor-pointer">
                    {job.company_name}
                  </span>
                  {job.is_premium && (
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  )}
                  <span className="text-gray-300">|</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {job.work_location}
                  </div>
                  <span className="text-gray-300 hidden md:inline">|</span>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="w-4 h-4 text-gray-400" />
                    Tayang {new Date(job.posted_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Tombol Aksi Header (Desktop) */}
            <div className="hidden md:flex gap-3">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-600 hover:text-orange-600 hover:bg-orange-50"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Bagikan
              </Button>
              <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md border-0">
                Daftar Sekarang
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* --- CONTENT GRID --- */}
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* KOLOM KIRI: Detail Pekerjaan */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card Deskripsi */}
          <Card className="border-none shadow-sm rounded-xl overflow-hidden">
            {/* Aksen atas */}
            <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-amber-400"></div>
            <CardContent className="p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Deskripsi Pekerjaan
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {job.description}
              </p>

              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Tanggung Jawab:
              </h4>
              <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 mb-6">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Kualifikasi:
              </h4>
              <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 mb-6">
                {job.requirements.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Skill yang dibutuhkan:
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {job.skills.map((skill, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="bg-orange-50 text-orange-700 hover:bg-orange-100 border-orange-100"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>

              <Separator className="my-6" />

              <h4 className="text-lg font-bold text-gray-900 mb-3">Benefit:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {job.benefits.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-gray-700"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Card Tentang Perusahaan (Mobile only - optional, atau biar di sidebar aja) */}
        </div>

        {/* KOLOM KANAN: Sidebar Info */}
        <div className="space-y-6">
          {/* Ringkasan Job */}
          <Card className="rounded-xl shadow-sm border-gray-200">
            <CardContent className="p-6 space-y-5">
              <h3 className="font-bold text-gray-900">Ringkasan</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase">
                      Gaji / Stipend
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      {job.stipend}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase">
                      Tipe Pekerjaan
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      {job.type}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase">
                      Pendidikan
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      Minimal SMA/SMK
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-pink-50 rounded-lg text-pink-600">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase">
                      Pengalaman
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      1 - 3 Tahun
                    </p>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-200 hover:shadow-xl transition-all">
                Daftar Sekarang
              </Button>
            </CardContent>
          </Card>

          {/* Info Perusahaan */}
          <Card className="rounded-xl shadow-sm border-gray-200">
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-900 mb-4">
                Tentang Perusahaan
              </h3>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg border border-gray-100 p-1">
                  <img
                    src={
                      job.company_logo ||
                      "https://ui-avatars.com/api/?name=" + job.company_name
                    }
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">
                    {job.company_name}
                  </p>
                  <p className="text-xs text-orange-600 font-medium">
                    Lihat Profil
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Layers className="w-4 h-4" /> Industri
                  </span>
                  <span className="font-medium text-gray-900">
                    {job.industry}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> Ukuran
                  </span>
                  <span className="font-medium text-gray-900 text-right">
                    {job.company_size}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Globe className="w-4 h-4" /> Website
                  </span>
                  <span className="font-medium text-blue-600 cursor-pointer hover:underline">
                    Kunjungi
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* --- STICKY BOTTOM BAR (Mobile Only) --- */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 md:hidden z-50 flex items-center gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Button variant="outline" size="icon" className="border-gray-300">
          <Share2 className="w-5 h-5 text-gray-600" />
        </Button>
        <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold h-12 rounded-lg">
          Daftar Sekarang
        </Button>
      </div>
    </div>
  );
}
