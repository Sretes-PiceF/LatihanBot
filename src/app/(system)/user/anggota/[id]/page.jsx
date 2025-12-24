"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  Award,
  ExternalLink,
  CheckCircle2,
  FileText,
  Calendar,
  Clock,
  UserPlus,
  ArrowLeft,
  MapPin,
  Mail,
  Link as LinkIcon,
  Languages,
  Code2,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ProfileDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const id = params.id;

  const [data, setData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ... (Logika Fetch Data tetap sama seperti kode Anda)
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        const userRes = await fetch(`/api/users/${id}`);
        const userResult = await userRes.json();

        if (userResult.status === "success") {
          const currentUser = userResult.data;
          setData(currentUser);

          const blogRes = await fetch(`/api/blog`);
          const blogResult = await blogRes.json();
          if (blogResult.status === "success") {
            const filteredBlogs = blogResult.data.filter(
              (b) => String(b.authorId) === String(id)
            );
            setUserBlogs(filteredBlogs);
          }

          const allRes = await fetch(`/api/users`);
          const allResult = await allRes.json();
          if (allResult.status === "success") {
            const pool = allResult.data.filter(
              (u) =>
                u.id !== currentUser.id &&
                u.isPublic === true &&
                u.role?.includes("member")
            );
            const scoredPool = pool.map((u) => {
              let score = 0;
              if (u.role_display === currentUser.role_display) score += 5;
              if (u.category === currentUser.category) score += 3;
              const commonSkills = u.skills?.filter((s) =>
                currentUser.skills?.includes(s)
              );
              score += commonSkills?.length || 0;
              return { ...u, score };
            });
            setSuggestions(
              scoredPool.sort((a, b) => b.score - a.score).slice(0, 5)
            );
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

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F2EF]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );

  if (!data)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F3F2EF]">
        <h2 className="text-xl font-bold">User tidak ditemukan</h2>
        <Link href="/anggota" className="text-orange-600 hover:underline mt-2">
          Kembali ke daftar
        </Link>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 py-8 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* === LEFT COLUMN (RESUME LOOK) === */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-none shadow-xl overflow-hidden bg-white dark:bg-gray-900">
            {/* 1. Header & Banner */}
            <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-900 relative">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            <div className="px-8 pb-8">
              {/* Profile Intro */}
              <div className="relative flex flex-col md:flex-row md:items-end gap-6 -mt-12 mb-8">
                <Avatar className="w-36 h-36 border-4 border-white dark:border-gray-900 shadow-lg shrink-0">
                  <AvatarImage src={data.avatar} className="object-cover" />
                  <AvatarFallback className="text-3xl font-bold bg-orange-100 text-orange-600">
                    {data.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2 pb-2">
                  <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {data.name}
                  </h1>
                  <p className="text-xl font-medium text-orange-600">
                    {data.role_display || "Professional Member"}
                  </p>
                  <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" /> {data.city}, ID
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-4 h-4" />{" "}
                      {data.email?.replace(/(.{3}).+@/, "$1***@")}
                    </span>
                    {data.status && (
                      <Badge
                        variant="outline"
                        className="text-green-600 border-green-200 bg-green-50"
                      >
                        {data.status}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="mb-8" />

              {/* 2. Professional Summary */}
              {data.about && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Professional Summary
                    </h2>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px]">
                    {data.about}
                  </p>
                </section>
              )}

              {/* 3. Experience (Timeline Look) */}
              {data.experience?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Work Experience
                    </h2>
                  </div>
                  <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                    {data.experience.map((exp, i) => (
                      <div key={i} className="relative flex items-start group">
                        <div className="absolute left-0 w-10 h-10 bg-white dark:bg-gray-900 border-2 border-orange-600 rounded-full flex items-center justify-center z-10 shadow-sm group-hover:bg-orange-600 transition-colors">
                          <Briefcase className="w-5 h-5 text-orange-600 group-hover:text-white transition-colors" />
                        </div>
                        <div className="ml-14 w-full">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                              {exp.title}
                            </h3>
                            <span className="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-orange-600 mb-2">
                            {exp.organization}
                          </p>
                          <p className="text-sm text-gray-500 leading-relaxed italic">
                            {exp.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 4. Skills & Languages (Side by Side Grid) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                {/* Skills */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Technical Skills
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.skills?.map((skill, i) => (
                      <Badge
                        key={i}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-orange-600 hover:text-white border-none px-3 py-1 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </section>

                {/* Languages */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Languages
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {data.languages?.map((lang, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center text-sm border-b border-dotted border-slate-200 pb-2"
                      >
                        <span className="font-bold text-slate-700 dark:text-slate-200">
                          {lang.name}
                        </span>
                        <span className="text-slate-400 text-xs">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* 5. Education */}
              {data.education?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Education
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.education.map((edu, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20"
                      >
                        <GraduationCap className="w-6 h-6 text-orange-600 mb-2" />
                        <h4 className="font-bold text-gray-900 dark:text-white leading-tight mb-1">
                          {edu.school}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                          {edu.degree}
                        </p>
                        <p className="text-xs font-bold text-slate-400">
                          {edu.year}
                        </p>
                        {edu.details && (
                          <p className="text-xs text-slate-400 mt-2">
                            {edu.details}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 6. Projects / Blogs */}
              {userBlogs.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Featured Articles
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {userBlogs.slice(0, 4).map((post) => (
                      <Link
                        key={post.id}
                        href={`/blog/${post.id}`}
                        className="group p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-orange-500 transition-all"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                            <img
                              src={post.image}
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                              alt=""
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold truncate group-hover:text-orange-600">
                              {post.title}
                            </h4>
                            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-2">
                              <Calendar className="w-3 h-3" /> {post.date}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </Card>
        </div>

        {/* === RIGHT COLUMN (SIDEBAR) === */}
        <div className="lg:col-span-4 space-y-6">
          {/* Sidebar talenta tetap sama namun dengan styling sedikit lebih clean */}
          <Card className="border-none shadow-sm bg-white dark:bg-gray-900 p-6">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
              Similar Talents
            </h4>
            <div className="space-y-6">
              {suggestions.map((person) => (
                <Link
                  key={person.id}
                  href={`/anggota/${person.id}`}
                  className="flex items-center gap-4 group"
                >
                  <Avatar className="w-12 h-12 border-2 border-transparent group-hover:border-orange-500 transition-all">
                    <AvatarImage src={person.avatar} className="object-cover" />
                    <AvatarFallback>
                      {person.name.substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h5 className="text-sm font-bold truncate dark:text-white group-hover:text-orange-600">
                      {person.name}
                    </h5>
                    <p className="text-xs text-slate-400 truncate">
                      {person.role_display}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <Button
              asChild
              variant="ghost"
              className="w-full mt-6 text-orange-600 font-bold hover:bg-orange-50"
            >
              <Link href="/anggota">Explore All Candidates</Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
