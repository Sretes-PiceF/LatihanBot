"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, CheckCircle2, Bookmark } from "lucide-react";

export default function InternshipsPage() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getLowongan = async () => {
      try {
        const res = await fetch("/api/interships");
        const data = await res.json();

        if (!res.ok) {
          // --- MOCK DATA ---
          const mockData = [
            {
              id: 1,
              title: "Sales Executive",
              company_name: "PT Binajasa Sumber Sarana",
              company_logo:
                "https://upload.wikimedia.org/wikipedia/commons/5/53/Wikimedia-logo.png",
              stipend: "Rp 2,6 jt - 5 jt",
              type: "Penuh Waktu",
              years_experience: "1-3 tahun",
              min_education: "Minimal SMA/SMK",
              skills_required: [
                "Communication Skills",
                "Sales Strategy",
                "Negosiasi",
              ],
              work_location: "Medan Perjuangan, Medan",
              posted_at: new Date().toISOString(),
              is_premium: true,
            },
            {
              id: 2,
              title: "Digital Marketing Intern",
              company_name: "Startup Maju Bersama",
              company_logo: null,
              stipend: "Rp 1 jt - 2 jt",
              type: "Magang",
              years_experience: "Kurang dari 1 tahun",
              min_education: "Minimal S1",
              skills_required: ["Social Media", "Canva", "Copywriting", "SEO"],
              work_location: "Jakarta Selatan (Hybrid)",
              posted_at: new Date(Date.now() - 86400000 * 2).toISOString(),
              is_premium: false,
            },
          ];
          setInternships(mockData);
        } else {
          setInternships(data);
        }
      } catch (err) {
        setError("Gagal memuat data.");
      } finally {
        setLoading(false);
      }
    };

    getLowongan();
  }, []);

  const getTimeAgo = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const diffDays = Math.ceil(
      Math.abs(new Date() - date) / (1000 * 60 * 60 * 24)
    );
    return diffDays <= 1 ? "Baru saja" : `${diffDays} hari yang lalu`;
  };

  const getLogoUrl = (job) => {
    if (job.company_logo) return job.company_logo;
    const initial = job.company_name ? job.company_name.charAt(0) : "C";
    return `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff&size=128`;
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-gray-50/30 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Lowongan <span className="text-orange-600">Terbaru</span>
        </h1>
        <p className="text-gray-500">Temukan karir impianmu hari ini.</p>
      </div>

      {loading && <p className="text-gray-500">Memuat data...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {internships.map((job) => (
          <Card
            key={job.id}
            // 1. Pastikan Card punya class 'relative' (sudah ada di group relative)
            className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer"
          >
            {/* Aksen garis warna brand */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

            <CardContent className="p-5 pl-7">
              {/* --- BAGIAN 1: JUDUL & GAJI --- */}
              <div className="flex justify-between items-start mb-3">
                {/* 
                    2. TEKNIK STRETCHED LINK:
                    Tambahkan 'after:absolute after:inset-0' pada Link Judul.
                    Ini membuat area klik link ini melebar memenuhi parent terdekat yang 'relative' (yaitu Card).
                */}
                <Link
                  href={`/user/lowongan/${job.id}`}
                  className="hover:underline decoration-orange-500 focus:outline-none after:absolute after:inset-0"
                >
                  <h2
                    className="text-lg font-bold text-gray-900 capitalize line-clamp-1"
                    title={job.title}
                  >
                    {job.title}
                  </h2>
                </Link>

                {job.stipend && (
                  <span className="text-sm font-bold text-orange-600 whitespace-nowrap ml-2">
                    {job.stipend}
                  </span>
                )}
              </div>

              {/* --- BAGIAN 2: TAGS --- */}
              <div className="flex flex-col gap-2 mb-5">
                <div className="flex flex-wrap gap-2 text-[11px] font-medium">
                  {job.is_premium && (
                    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded border border-orange-200">
                      Perusahaan Premium
                    </span>
                  )}
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                    {job.type || "Penuh Waktu"}
                  </span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                    {job.years_experience || "Pengalaman tidak disyaratkan"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 text-[11px] font-medium">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                    {job.min_education || "Semua Jurusan"}
                  </span>
                  {job.skills_required?.slice(0, 2).map((skill, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200 truncate max-w-[100px]"
                    >
                      {skill}
                    </span>
                  ))}
                  {job.skills_required?.length > 2 && (
                    <span className="bg-gray-50 text-gray-400 px-2 py-1 rounded border border-gray-100">
                      +{job.skills_required.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* --- BAGIAN 3: INFO PERUSAHAAN --- */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border border-gray-100 bg-white p-0.5">
                  <img
                    src={getLogoUrl(job)}
                    alt={`${job.company_name} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1.5">
                    {/* Hapus pointer-events agar klik tembus ke card link utama, atau biarkan visual saja */}
                    <span className="text-sm font-bold text-gray-800">
                      {job.company_name}
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-50" />
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate max-w-[200px]">
                      {job.work_location || "Lokasi tidak tersedia"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 my-3"></div>

              {/* --- FOOTER --- */}
              <div className="flex justify-between items-center text-xs text-gray-400 font-medium">
                <span>{getTimeAgo(job.posted_at)}</span>

                {/* 
                    3. TOMBOL BOOKMARK:
                    Tambahkan 'relative z-20' agar tombol ini berada DI ATAS stretched link.
                    Jadi kalau user klik Bookmark, dia TIDAK akan pindah halaman.
                */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-colors relative z-20"
                >
                  <Bookmark className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
