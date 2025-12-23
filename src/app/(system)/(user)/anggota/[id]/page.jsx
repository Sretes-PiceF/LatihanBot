"use client";

import { useEffect, useState, use, useMemo } from "react";
import Link from "next/link";
import {
  MapPin,
  Download,
  Briefcase,
  GraduationCap,
  ChevronLeft,
  Award,
  ExternalLink,
  CheckCircle2,
  MoreHorizontal,
  Clock,
  UserPlus,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function ProfileDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const id = params.id;

  const [data, setData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // ... kode bagian atas tetap sama ...

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        // 1. Ambil data user detail
        const userRes = await fetch(`/api/users/${id}`);
        const userResult = await userRes.json();

        if (userResult.status === "success") {
          const currentUser = userResult.data;
          setData(currentUser);

          // 2. Ambil semua user untuk saran "More People"
          const allRes = await fetch(`/api/users`);
          const allResult = await allRes.json();

          if (allResult.status === "success") {
            const pool = allResult.data.filter(
              (u) =>
                u.id !== currentUser.id &&
                u.isPublic === true &&
                u.role &&
                u.role.includes("member")
            );

            const scoredPool = pool.map((u) => {
              let score = 0;
              // Kesamaan Bidang/Role (Sangat Penting)
              if (u.role_display === currentUser.role_display) score += 5;
              // Kesamaan Kategori (Mahasiswa/Siswa)
              if (u.category === currentUser.category) score += 3;
              // Kesamaan Kampus/Sekolah
              if (u.institution === currentUser.institution) score += 2;

              // Kesamaan Skill
              const commonSkills = u.skills?.filter((s) =>
                currentUser.skills?.includes(s)
              );
              score += commonSkills?.length || 0;

              return { ...u, score };
            });

            // 4. FINAL SELECTION:
            // Urutkan berdasarkan score -> Ambil 10 terbaik -> Acak -> Tampilkan 5
            const finalSuggestions = scoredPool
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
              .sort(() => Math.random() - 0.5)
              .slice(0, 5);

            setSuggestions(finalSuggestions);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [id]);

  // ... sisanya kode JSX tetap sama ...

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F2EF]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F3F2EF]">
        <h2 className="text-xl font-bold">User tidak ditemukan</h2>
        <Link href="/anggota" className="text-orange-600 hover:underline mt-2">
          Kembali ke daftar
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 font-sans">
      <div className="max-w-6xl mx-auto py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
        {/* === LEFT COLUMN (MAIN) === */}
        <div className="lg:col-span-8 space-y-3">
          {/* 1. Profile Header Card */}
          <Card className="overflow-hidden border-none shadow-sm pt-0 gap-0">
            <div className="h-4 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0 mb-0"></div>
            <div
              className="h-48 w-full bg-cover bg-center relative"
              style={{
                backgroundImage: `url(${
                  data.bannerUrl ||
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
                })`,
              }}
            >
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            <CardContent className="relative pt-0 pb-6 px-6 bg-white dark:bg-gray-900">
              <div className="absolute -top-16 left-6">
                <Avatar className="w-32 h-32 border-4 border-white dark:border-gray-900 shadow-md">
                  <AvatarImage src={data.avatar} />
                  <AvatarFallback className="text-xl font-bold bg-orange-100 text-orange-600">
                    {data.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>

              <div className="mt-20 flex flex-col md:flex-row justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {data.name}
                    </h1>
                    <span className="text-sm font-normal text-gray-400">
                      He/Him
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {data.role_display || data.headline}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500 mt-2">
                    <span>
                      {data.district}, {data.city}
                    </span>
                    <span className="text-orange-600 font-bold hover:underline cursor-pointer">
                      Contact info
                    </span>
                  </div>
                  <p className="text-sm font-bold text-orange-600 hover:underline cursor-pointer mt-1">
                    {data.connections || 0} connections
                  </p>
                </div>

                {/* Right Side Info (Organization & Edu) */}
                <div className="mt-4 md:mt-0 space-y-3">
                  {data.currentOrg && (
                    <div className="flex items-center gap-2 group cursor-pointer">
                      <div className="w-8 h-8 bg-orange-100 flex items-center justify-center rounded text-[10px] font-bold text-orange-600">
                        {data.currentOrg.logo}
                      </div>
                      <span className="text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-orange-600 underline-offset-2 hover:underline">
                        {data.currentOrg.name}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-8 h-8 bg-blue-100 flex items-center justify-center rounded text-[10px] font-bold text-blue-600 uppercase">
                      {data.institution?.substring(0, 2)}
                    </div>
                    <span className="text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-orange-600 underline-offset-2 hover:underline">
                      {data.institution}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <Button className="rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold px-6">
                  Connect
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full border-orange-600 text-orange-600 hover:bg-orange-50 font-bold px-6"
                >
                  Message
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full border-gray-400 text-gray-600 font-bold px-6"
                >
                  More
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* About Section */}
          <Card className="border-none shadow-sm p-6 bg-white dark:bg-gray-900 ">
            <h3 className="text-lg font-bold ">About</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {data.about}
            </p>
          </Card>

          {/* Experience Section */}
          <Card className="border-none shadow-sm p-6 bg-white dark:bg-gray-900">
            <h3 className="text-lg font-bold">Experience</h3>
            <div className="space-y-6">
              {data.experience?.map((exp, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-gray-100 dark:bg-slate-800 rounded flex items-center justify-center shrink-0">
                    <Briefcase className="text-gray-400" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <p className="text-sm text-gray-800 dark:text-gray-300">
                      {exp.organization}
                    </p>
                    <p className="text-xs text-gray-500">
                      {exp.period} · {exp.location}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Education Section */}
          <Card className="border-none shadow-sm p-6 bg-white dark:bg-gray-900">
            <h3 className="text-lg font-bold">Education</h3>
            <div className="space-y-6">
              {data.education?.map((edu, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-gray-100 dark:bg-slate-800 rounded flex items-center justify-center shrink-0 text-gray-400">
                    <GraduationCap />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {edu.school}
                    </h4>
                    <p className="text-sm text-gray-800 dark:text-gray-300">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-gray-500">{edu.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Licenses Section */}
          {data.licenses && data.licenses.length > 0 && (
            <Card className="border-none shadow-sm p-6 bg-white dark:bg-gray-900">
              <h3 className="text-lg font-bold">Licenses & Certifications</h3>
              <div className="space-y-6">
                {data.licenses.map((lic, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-slate-800 rounded flex items-center justify-center shrink-0">
                      <Award className="text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        {lic.title}
                      </h4>
                      <p className="text-sm text-gray-800 dark:text-gray-300">
                        {lic.provider}
                      </p>
                      <p className="text-xs text-gray-500">
                        Issued {lic.issueDate}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 rounded-full border-gray-400 text-sm"
                      >
                        Show credential{" "}
                        <ExternalLink className="w-3 h-3 ml-2" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Skills */}
          <Card className="border-none shadow-sm p-6 bg-white dark:bg-gray-900">
            <h3 className="text-lg font-bold">Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.skills?.map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 py-3 border-b border-gray-100 dark:border-gray-800 last:border-0"
                >
                  <CheckCircle2 className="w-5 h-5 text-orange-600" />
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Languages */}
          <Card className="border-none shadow-sm p-6 bg-white dark:bg-gray-900">
            <h3 className="text-lg font-bold">Languages</h3>
            <div className="space-y-3">
              {data.languages?.map((lang, i) => (
                <div
                  key={i}
                  className="border-b border-gray-100 dark:border-gray-800 last:border-0 pb-4 flex justify-between items-center"
                >
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {lang.name}
                  </h4>
                  <p className="text-sm text-gray-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* === RIGHT COLUMN (SIDEBAR) === */}
        <div className="lg:col-span-4 space-y-3">
          <Card className="border-none shadow-sm bg-white dark:bg-gray-900 overflow-hidden pb-0">
            <CardContent className="">
              <h4 className="font-bold text-sm mb-4 text-gray-800 dark:text-gray-200">
                Talenta lain yang serupa
              </h4>

              <div className="flex flex-col">
                {suggestions.length > 0 ? (
                  suggestions.map((person) => (
                    <Link
                      key={person.id}
                      href={`/anggota/${person.id}`}
                      className="group relative flex gap-3 items-start p-3 -mx-2 rounded-lg transition-all duration-200 hover:bg-orange-50 dark:hover:bg-orange-950/30 border-l-2 border-transparent hover:border-orange-500"
                    >
                      <Avatar className="w-12 h-12 flex-shrink-0 border border-gray-100 dark:border-gray-800">
                        <AvatarImage src={person.avatar} />
                        <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                          {person.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-start">
                          <h5 className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-orange-600 transition-colors truncate">
                            {person.name}
                          </h5>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5 leading-relaxed">
                          {person.role_display || person.headline}
                        </p>
                        <div className="mt-2 flex items-center text-[10px] font-medium text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          {" "}
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="py-8 text-center">
                    <p className="text-xs text-gray-400 italic">
                      Tidak ada talenta serupa ditemukan.
                    </p>
                  </div>
                )}
              </div>

              <Link
                href="/anggota"
                className="block text-center mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-500 hover:text-orange-600 transition-colors"
              >
                Lihat Semua Kandidat
              </Link>
            </CardContent>
            <div className="h-5 w-full bg-gradient-to-r from-orange-500 to-amber-500 mb-0"></div>
          </Card>
        </div>
      </div>
    </div>
  );
}
