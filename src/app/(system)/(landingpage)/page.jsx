"use client";

import Link from "next/link";
import {
  Code2,
  PenTool,
  Megaphone,
  BarChart3,
  ArrowRight,
  FileText,
  ClipboardCheck,
  Award,
  GraduationCap,
  Building,
  Users,
  ScrollText,
  Briefcase,
  UserCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
// import Navbar from "@/components/Navbar"; // Pastikan Navbar sudah support dark mode
// import Footer from "@/components/Footer"; // Pastikan Footer sudah support dark mode

export default function LandingPage() {
  // --- DATA KATEGORI ---
  const categories = [
    { name: "Teknologi & Software", icon: <Code2 /> },
    { name: "Desain & Kreatif", icon: <PenTool /> },
    { name: "Pemasaran", icon: <Megaphone /> },
    { name: "Keuangan & Akunting", icon: <BarChart3 /> },
  ];

  // --- DATA FITUR UNGGULAN ---
  const features = [
    {
      title: "Administrasi Fleksibel",
      desc: "Mendukung jalur akademik (MoU Sekolah/Kampus) maupun jalur umum (Kontrak Mandiri) secara otomatis.",
      icon: <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      bg: "bg-blue-50 dark:bg-blue-900/20", // Added dark bg
    },
    {
      title: "Jurnal Harian & Portofolio",
      desc: "Catat aktivitas harianmu dan konversi menjadi portofolio pengalaman magang yang terverifikasi.",
      icon: (
        <ScrollText className="w-8 h-8 text-orange-600 dark:text-orange-400" />
      ),
      bg: "bg-orange-50 dark:bg-orange-900/20", // Added dark bg
    },
    {
      title: "Manajemen Task Real-time",
      desc: "Rasakan pengalaman magang sesungguhnya dengan sistem manajemen tugas (To-Do) dari mentor industri.",
      icon: (
        <ClipboardCheck className="w-8 h-8 text-green-600 dark:text-green-400" />
      ),
      bg: "bg-green-50 dark:bg-green-900/20", // Added dark bg
    },
    {
      title: "Sertifikat Digital Valid",
      desc: "Dapatkan bukti pengalaman magang resmi yang diakui industri untuk melamar magang di masa depan.",
      icon: <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      bg: "bg-purple-50 dark:bg-purple-900/20", // Added dark bg
    },
  ];

  return (
    // Added dark:bg-slate-950
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans flex flex-col transition-colors duration-300">
      <main className="flex-1">
        {/* --- HERO SECTION --- */}
        <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
          {/* Background Decor - Adjusted opacity for dark mode */}
          <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-orange-100/50 dark:bg-orange-900/20 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4"></div>
          <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-amber-100/50 dark:bg-amber-900/20 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/4"></div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            {/* Badge Dark Mode */}
            <Badge className="mb-6 bg-orange-50 text-orange-600 border-orange-200 px-4 py-1.5 text-sm font-medium hover:bg-orange-100 transition-colors dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800 dark:hover:bg-orange-900/50">
              #1 Platform Magang Terintegrasi & Terpercaya
            </Badge>

            {/* H1 Dark Mode */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6 leading-tight max-w-5xl mx-auto">
              Temukan Magang Impian <br className="hidden md:block" />
              Bersama{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 dark:from-orange-400 dark:to-amber-300">
                Magang Hub
              </span>
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signin">
                <Button className="h-14 px-8 text-base font-bold bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white rounded-xl shadow-lg shadow-orange-200 dark:shadow-none w-full sm:w-auto">
                  Mulai Magang Sekarang
                </Button>
              </Link>
              <Link href="/signup">
                {/* Button Outline Dark Mode */}
                <Button
                  variant="outline"
                  className="h-14 px-8 text-base font-bold text-gray-700 border-gray-300 hover:bg-gray-50 rounded-xl w-full sm:w-auto dark:text-gray-200 dark:border-gray-700 dark:hover:bg-slate-800 dark:bg-transparent"
                >
                  Daftar Akun Gratis
                </Button>
              </Link>
            </div>

            {/* User Type Tags Dark Mode */}
            <div className="mt-12 flex flex-wrap justify-center gap-3 text-sm font-medium text-gray-500 dark:text-gray-400">
              <span className="px-3 py-1 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center gap-2 border border-transparent dark:border-slate-700">
                <GraduationCap className="w-4 h-4" /> Siswa/Mahasiswa
              </span>
              <span className="px-3 py-1 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center gap-2 border border-transparent dark:border-slate-700">
                <Briefcase className="w-4 h-4" /> Fresh Graduate
              </span>
              <span className="px-3 py-1 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center gap-2 border border-transparent dark:border-slate-700">
                <UserCircle2 className="w-4 h-4" /> Career Switcher
              </span>
            </div>
          </div>
        </section>

        {/* --- FITUR UTAMA --- */}
        {/* Section BG Dark Mode */}
        <section className="py-20 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              {/* Heading & Paragraph Dark Mode */}
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Platform Magang End-to-End
              </h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                Kelola seluruh proses magang mulai dari lamaran, administrasi,
                hingga penilaian kinerja dalam satu dashboard terintegrasi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, idx) => (
                <Card
                  key={idx}
                  className="border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-950 dark:shadow-slate-900/50"
                >
                  <CardContent className="p-8 flex flex-col items-start h-full">
                    {/* Icon Background from data array */}
                    <div
                      className={`p-4 rounded-2xl ${feature.bg} mb-6 transition-transform group-hover:scale-110`}
                    >
                      {feature.icon}
                    </div>
                    {/* Card Title & Desc Dark Mode */}
                    <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* --- EKOSISTEM (Updated untuk Umum) --- */}
        {/* Section BG Dark Mode */}
        <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                {/* Heading Dark Mode */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                  Ekosistem Inklusif untuk <br />
                  <span className="text-orange-600 dark:text-orange-500">
                    Semua Kalangan
                  </span>
                </h2>
                <p className="text-lg text-gray-500 dark:text-gray-400">
                  Kami memfasilitasi kebutuhan administrasi sekolah sekaligus
                  memberikan ruang bagi individu umum untuk berkembang.
                </p>

                <div className="space-y-6">
                  {/* Pihak 1: Akademik */}
                  <div className="flex gap-4">
                    <div className="mt-1 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg h-fit">
                      <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        Siswa & Mahasiswa (Akademik)
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Terintegrasi dengan guru pembimbing. Laporan PKL/Magang
                        otomatis, absensi, dan penilaian sesuai standar sekolah.
                      </p>
                    </div>
                  </div>

                  {/* Pihak 2: Umum (BARU) */}
                  <div className="flex gap-4">
                    <div className="mt-1 bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg h-fit">
                      <Briefcase className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        Umum, Fresh Graduate & Career Switcher
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Daftar tanpa sekolah. Cari pengalaman riil, bangun
                        portofolio terverifikasi, dan dapatkan sertifikat untuk
                        melamar magang.
                      </p>
                    </div>
                  </div>

                  {/* Pihak 3: Perusahaan */}
                  <div className="flex gap-4">
                    <div className="mt-1 bg-green-100 dark:bg-green-900/30 p-2 rounded-lg h-fit">
                      <Building className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        Perusahaan & Industri
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Satu pintu untuk merekrut talenta muda dari SMK, Kampus,
                        maupun pelamar umum dengan sistem filter skill yang
                        akurat.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Illustration Right Side */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-200 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 rounded-[2rem] rotate-3 opacity-50"></div>
                {/* Illustration Card Container Dark Mode */}
                <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xl rounded-[2rem] p-8 relative z-10">
                  <div className="space-y-6">
                    <h3 className="font-bold text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wider mb-2">
                      Aktivitas Terbaru
                    </h3>

                    {/* Scenario 1: Mahasiswa */}
                    <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700">
                      <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                        MHS
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                            Budi (Mahasiswa)
                          </p>
                          <span className="text-xs text-gray-400">
                            Verified
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Guru Pembimbing menyetujui laporan minggu ke-4.
                        </p>
                        <Badge
                          variant="outline"
                          className="mt-2 text-[10px] border-blue-200 text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
                        >
                          Jalur Akademik
                        </Badge>
                      </div>
                    </div>

                    {/* Scenario 2: Umum (General) */}
                    <div className="flex items-start gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-orange-200 dark:border-orange-900/50 shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                        UM
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                            Sinta (Fresh Grad)
                          </p>
                          <span className="text-xs text-orange-500 dark:text-orange-400 font-bold">
                            Baru saja
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Menyelesaikan Project: Redesign Landing Page dan
                          mendapatkan sertifikat kompetensi.
                        </p>
                        <Badge
                          variant="outline"
                          className="mt-2 text-[10px] border-orange-200 text-orange-600 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800"
                        >
                          Jalur Mandiri / Umum
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-center pt-4">
                      <Button
                        variant="ghost"
                        className="text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                      >
                        Lihat Selengkapnya{" "}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CTA AKHIR --- */}
        {/* Sudah gelap secara default, tapi kita pastikan teks tetap kontras */}
        <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-black dark:to-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white">
              Tingkatkan Karirmu Sekarang
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Tidak harus menunggu lulus untuk mencari pengalaman. Baik Anda
              siswa, mahasiswa, atau fresh graduate, ribuan peluang menunggu
              Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg shadow-lg shadow-orange-900/20 w-full sm:w-auto">
                  Daftar Sebagai Member
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
