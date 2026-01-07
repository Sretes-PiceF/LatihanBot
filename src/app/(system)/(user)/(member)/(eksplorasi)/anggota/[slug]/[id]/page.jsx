"use client";

import { useEffect, useState, use, useRef } from "react";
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
  Users,
  Building2,
  ShieldCheck,
  Medal,
  Heart,
  Download,
  Globe,
  Github,
  Linkedin,
  BadgeCheck,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useDateFormatter } from "@/utils/formatDate";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// IMPORT UNTUK PDF
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

const slugify = (text) => {
  if (!text) return "user";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
};

export default function ProfileDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { slug, id } = params;
  const { formatDate } = useDateFormatter();
  const resumeRef = useRef(null);

  const [data, setData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [connections, setConnections] = useState([]);
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [allUsers, setAllUsers] = useState([]);

  const getBase64Image = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("CORS error pada gambar:", e);
      return url;
    }
  };

  useEffect(() => {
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
              (b) => String(b.authorId) === String(currentUser.id)
            );
            setUserBlogs(filteredBlogs);
          }

          const allRes = await fetch(`/api/users`);
          const allResult = await allRes.json();

          if (allResult.status === "success") {
            const usersData = allResult.data;
            setAllUsers(usersData);

            const pool = usersData.filter(
              (u) => u.id !== currentUser.id && u.isPublic
            );
            const scoredPool = pool.map((u) => ({
              ...u,
              slug: slugify(u.name),
              score: 0,
            }));

            const finalSuggestions = scoredPool
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
              .sort(() => Math.random() - 0.5)
              .slice(0, 5);

            setSuggestions(finalSuggestions);

            if (currentUser.connectionList?.length > 0) {
              const matchedConnections = usersData
                .filter((u) => currentUser.connectionList.includes(u.id))
                .map((u) => ({ ...u, slug: slugify(u.name) }));
              setConnections(matchedConnections.slice(0, 5));
            }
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

  // --- FUNGSI DOWNLOAD PDF FIX ---
  const downloadCV = async () => {
    if (!data) return;
    setIsDownloading(true);

    const element = resumeRef.current;
    if (!element) return;

    try {
      // 1. Tampilkan elemen di koordinat yang bisa dibaca tapi tidak terlihat user
      element.style.display = "block";
      element.style.position = "fixed";
      element.style.left = "0";
      element.style.top = "0";
      element.style.zIndex = "-100";
      element.style.opacity = "1";

      // 2. Ubah Foto Profil ke Base64 secara manual
      const avatarImg = element.querySelector("#pdf-avatar");
      if (avatarImg && data.avatar) {
        const base64Data = await getBase64Image(data.avatar);
        avatarImg.src = base64Data;
      }

      // 3. Jeda untuk memastikan browser merender ulang gambar Base64
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 4. Ambil snapshot menggunakan html-to-image
      const dataUrl = await toPng(element, {
        quality: 0.95,
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#ffffff",
      });

      if (!dataUrl || dataUrl.length < 1000)
        throw new Error("Image data empty");

      // 5. Konversi ke PDF
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgProps = pdf.getImageProperties(dataUrl);
      const imgHeightInMm = (imgProps.height * pdfWidth) / imgProps.width;

      let heightLeft = imgHeightInMm;
      let position = 0;

      pdf.addImage(dataUrl, "PNG", 0, position, pdfWidth, imgHeightInMm);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeightInMm;
        pdf.addPage();
        pdf.addImage(dataUrl, "PNG", 0, position, pdfWidth, imgHeightInMm);
        heightLeft -= pdfHeight;
      }

      pdf.save(`CV_${data.name.replace(/\s+/g, "_")}.pdf`);
    } catch (error) {
      console.error("Gagal mendownload PDF:", error);
      alert("Terjadi kesalahan. Pastikan Anda menggunakan Chrome/Edge.");
    } finally {
      // Sembunyikan kembali
      element.style.display = "none";
      setIsDownloading(false);
    }
  };
  const followingList = allUsers.filter((u) =>
    data?.connectionList?.includes(u.id)
  );

  const UserListModal = ({ title, users }) => (
    <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-center border-b pb-4">{title}</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        {users.length > 0 ? (
          users.map((user) => (
            <Link
              key={user.id}
              href={`/anggota/${slugify(user.name)}/${user.id}`}
              className="flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar} className="object-cover" />
                  <AvatarFallback>
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-bold group-hover:text-orange-600 transition-colors">
                    {user.name}
                  </span>
                  <span className="text-xs text-gray-500 line-clamp-1">
                    {user.role_display || user.headline}
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-center text-sm text-gray-500 py-10">
            Tidak ada data ditemukan.
          </p>
        )}
      </div>
    </DialogContent>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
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
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
        {/* === LEFT COLUMN === */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="border-none shadow-sm overflow-hidden bg-white dark:bg-gray-900 pt-0 gap-0">
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>
            <div
              className="h-40 bg-cover bg-center"
              style={{
                backgroundImage: `url(${
                  data.bannerUrl ||
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073"
                })`,
              }}
            >
              <div className="w-full h-full bg-black/20 backdrop-blur-[2px]"></div>
            </div>

            <div className="px-8 pb-10">
              {/* Header Profile */}
              <div className="relative md:flex-row gap-6 -mt-20 mb-8 items-end">
                <Avatar className="w-32 h-32 border-4 border-white dark:border-gray-900 shadow-lg">
                  <AvatarImage src={data.avatar} className="object-cover" />
                  <AvatarFallback className="text-2xl font-bold bg-orange-100 text-orange-600">
                    {data.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 pb-2 pt-4">
                  {/* --- SISI KIRI --- */}
                  <div className="flex-1 space-y-4">
                    {/* Nama dan Role */}
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                          {data.name}
                        </h1>

                        <BadgeCheck className="w-7 h-7 text-blue-500 fill-blue-50 dark:fill-transparent" />
                      </div>

                      <p className="text-lg font-bold text-orange-600">
                        {data.role_display || data.headline}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-gray-500 font-medium">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {data.district ? `${data.district}, ` : ""}
                        {data.city}
                      </span>
                    </div>

                    {/* Statistik: Blog, Pengikut, Diikuti */}
                    <div className="flex gap-6 text-sm">
                      <div className="flex gap-1.5">
                        <span className="font-bold">{userBlogs.length}</span>
                        <span className="text-gray-500">Blog</span>
                      </div>

                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="flex gap-1.5 hover:underline transition-all">
                            <span className="font-bold">
                              {data.connections || 0}
                            </span>
                            <span className="text-gray-500">Pengikut</span>
                          </button>
                        </DialogTrigger>
                        <UserListModal title="Pengikut" users={suggestions} />
                      </Dialog>

                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="flex gap-1.5 hover:underline transition-all">
                            <span className="font-bold">
                              {data.connectionList?.length || 0}
                            </span>
                            <span className="text-gray-500">Diikuti</span>
                          </button>
                        </DialogTrigger>
                        <UserListModal title="Diikuti" users={followingList} />
                      </Dialog>
                    </div>

                    {/* Alamat */}

                    {/* Button Ikuti dan Kirim Pesan */}
                    <div className="flex gap-2 pt-2">
                      <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold px-6">
                        Ikuti
                      </Button>
                      <Button
                        variant="outline"
                        className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-full font-bold px-6"
                      >
                        Kirim Pesan
                      </Button>
                    </div>
                  </div>

                  {/* --- SISI KANAN --- */}
                  <div className="flex flex-col items-end gap-4 w-full md:w-auto">
                    {/* Tombol Download CV */}
                    <Button
                      onClick={downloadCV}
                      disabled={isDownloading}
                      variant="outline"
                      className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-full font-bold gap-2 w-full md:w-auto"
                    >
                      {isDownloading ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-orange-600 border-t-transparent"></div>
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                      {isDownloading ? "Generating..." : "Download CV"}
                    </Button>

                    {/* Current Organization */}
                    {data.currentOrg && (
                      <div className="flex items-center gap-2 text-sm text-black dark:text-orange-400 font-bold bg-gray-50 dark:bg-zinc-800/50 p-2 rounded-lg">
                        <img
                          src={data.currentOrg.logo}
                          alt={data.currentOrg.name}
                          className="w-[24px] h-[24px] object-contain rounded"
                        />
                        <span>{data.currentOrg.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Summary */}
              {data.about && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Summary
                    </h2>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px]">
                    {data.about}
                  </p>
                </section>
              )}

              {/* Internship Activity */}
              {data.internship_activity?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Internship Activity
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {data.internship_activity.map((intern, i) => (
                      <div
                        key={i}
                        className="flex gap-4 p-4 rounded-xl border border-orange-100 dark:border-orange-900/30 bg-orange-50/30 dark:bg-orange-950/10"
                      >
                        <Calendar className="w-5 h-5 text-orange-600 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white">
                            {intern.place}
                          </h4>
                          <p className="text-xs text-gray-500 font-medium">
                            {intern.startDate} - {intern.endDate}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Experience */}
              {data.experience?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Experience
                    </h2>
                  </div>
                  <div className="space-y-8 relative absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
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
                            {exp.organization}{" "}
                            {exp.location && `• ${exp.location}`}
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

              {/* Skills & Languages */}
              <div className="grid grid-cols-1 gap-10 mb-10">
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
                        className="flex justify-between items-center text-sm border-b border-dotted border-slate-200 dark:border-slate-700 pb-2"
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

              {/* Licenses & Certifications */}
              {data.licenses?.length > 0 && (
                <section className="mb-10">
                  {/* Header Section */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Licenses & Certifications
                    </h2>
                  </div>

                  {/* List Section (Gaya LinkedIn) */}
                  <div className="space-y-6">
                    {data.licenses.map((license, i) => (
                      <div key={i} className="flex gap-4">
                        {/* Sisi Kiri: Ikon */}
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                            <ShieldCheck className="w-7 h-7 text-green-500" />
                          </div>
                        </div>

                        {/* Sisi Kanan: Detail Konten */}
                        <div
                          className={`flex-1 ${
                            i !== data.licenses.length - 1
                              ? "border-b border-slate-100 dark:border-slate-800 pb-6"
                              : ""
                          }`}
                        >
                          <h4 className="font-bold text-gray-900 dark:text-white text-base leading-snug">
                            {license.title}
                          </h4>
                          <p className="text-gray-700 dark:text-slate-300 text-sm">
                            {license.provider}
                          </p>

                          {license.credentialId && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              ID Kredensial: {license.credentialId}
                            </p>
                          )}

                          {/* Tombol khas LinkedIn (Opsional) */}
                          <button className="mt-3 px-4 py-1 border border-slate-300 dark:border-slate-600 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            Tampilkan kredensial
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Education */}
              {data.education?.length > 0 && (
                <section className="mb-10">
                  {/* Header Section */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Education
                    </h2>
                  </div>

                  {/* List Section (Gaya LinkedIn) */}
                  <div className="space-y-8">
                    {data.education.map((edu, i) => (
                      <div key={i} className="flex gap-4">
                        {/* Sisi Kiri: Ikon/Logo */}
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                            <GraduationCap className="w-7 h-7 text-orange-600" />
                          </div>
                        </div>

                        {/* Sisi Kanan: Detail Teks */}
                        <div
                          className={`flex-1 ${
                            i !== data.education.length - 1
                              ? "border-b border-slate-100 dark:border-slate-800 pb-8"
                              : ""
                          }`}
                        >
                          <h4 className="font-bold text-gray-900 dark:text-white text-base leading-snug">
                            {edu.school}
                          </h4>
                          <p className="text-gray-700 dark:text-slate-300 text-sm">
                            {edu.degree}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {edu.year}
                          </p>

                          {edu.details && (
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                              {edu.details}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Honors & Awards */}
              {data.honors_awards?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Honors & Awards
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {data.honors_awards.map((award, i) => (
                      <div
                        key={i}
                        className="flex gap-4 p-4 rounded-xl border border-amber-100 dark:border-amber-900/30 bg-amber-50/20 dark:bg-amber-950/10"
                      >
                        <Medal className="w-6 h-6 text-amber-500 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white">
                            {award.title}
                          </h4>
                          <p className="text-xs text-amber-600 font-bold">
                            {award.issuer} • {award.date}
                          </p>
                          <p className="text-sm text-gray-500 mt-2 italic">
                            {award.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Volunteering */}
              {data.volunteering?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Volunteering
                    </h2>
                  </div>
                  <div className="space-y-6">
                    {data.volunteering.map((vol, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center flex-shrink-0">
                          <Heart className="w-5 h-5 text-rose-500" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white">
                            {vol.role}
                          </h4>
                          <p className="text-sm text-rose-600 font-semibold">
                            {vol.organization}
                          </p>
                          <p className="text-xs text-gray-400 mb-2">
                            {vol.period}
                          </p>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            {vol.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Portfolio Section */}
              {data.portfolio?.length > 0 && (
                <section className="mb-10">
                  {/* Header Section */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Portfolio / Projects
                    </h2>
                  </div>

                  {/* List Section (Gaya LinkedIn) */}
                  <div className="space-y-8">
                    {data.portfolio.map((project, i) => (
                      <div key={i} className="flex gap-4 group">
                        {/* Sisi Kiri: Ikon Proyek (Simbol External Link) */}
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                            <ExternalLink className="w-6 h-6 text-orange-600" />
                          </div>
                        </div>

                        {/* Sisi Kanan: Detail Konten */}
                        <div
                          className={`flex-1 ${
                            i !== data.portfolio.length - 1
                              ? "border-b border-slate-100 dark:border-slate-800 pb-8"
                              : ""
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-gray-900 dark:text-white text-base leading-snug group-hover:text-orange-600 transition-colors">
                              {project.title}
                            </h4>

                            {project.link && (
                              <Link
                                href={project.link}
                                target="_blank"
                                className="flex items-center gap-1 text-xs font-bold text-orange-600 hover:underline"
                              >
                                Tampilkan proyek{" "}
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            )}
                          </div>

                          {/* Deskripsi */}
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                            {project.desc}
                          </p>

                          {/* Tools/Tech Stack sebagai 'Skills' */}
                          {project.tools && project.tools.length > 0 && (
                            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">
                              <span className="text-xs font-bold text-gray-500">
                                Tools:
                              </span>
                              {project.tools.map((tool, j) => (
                                <span
                                  key={j}
                                  className="text-xs text-slate-500 dark:text-slate-400 font-medium"
                                >
                                  • {tool}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* === BAGIAN BLOG SAYA === */}
              {userBlogs.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      My Blogs
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {userBlogs.map((blog) => (
                      <Link
                        key={blog.id}
                        href={`/blog/${blog.slug || blog.id}`}
                        className="group block"
                      >
                        <div className="flex gap-4 items-start">
                          <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                            <img
                              src={blog.image || "/placeholder-blog.png"}
                              alt={blog.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>

                          <div className="flex flex-col gap-1.5 justify-center py-0.5">
                            <h4 className="font-bold text-[15px] md:text-base leading-tight text-slate-900 dark:text-slate-100 group-hover:text-orange-600 transition-colors line-clamp-2">
                              {blog.title}
                            </h4>
                            <div className="flex items-center gap-2 text-slate-400">
                              <Calendar className="w-4 h-4" />
                              <span className="text-xs font-medium">
                                {formatDate(blog.date)}
                              </span>
                            </div>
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
        <div className="lg:col-span-4 space-y-3">
          {/* Card Koneksi */}
          <Card className="border-none shadow-sm bg-white dark:bg-gray-900 overflow-hidden pb-0 pt-0">
            <CardContent className="pt-6">
              <h4 className="font-bold text-sm mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-600" />
                Koneksi
              </h4>
              <div className="flex flex-col">
                {connections.length > 0 ? (
                  <>
                    {connections.map((person) => (
                      <Link
                        key={person.id}
                        href={`/anggota/${slugify(person.name)}/${person.id}`}
                        className="group relative flex gap-3 items-start p-3 -mx-2 rounded-lg transition-all duration-200 hover:bg-orange-50 dark:hover:bg-orange-950/30 border-l-2 border-transparent hover:border-orange-500"
                      >
                        <Avatar className="w-12 h-12 flex-shrink-0 border border-gray-100 dark:border-gray-800">
                          <AvatarImage
                            src={person.avatar}
                            className="object-cover"
                          />
                          <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                            {person.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <h5 className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-orange-600 truncate">
                            {person.name}
                          </h5>
                          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5">
                            {person.role_display || person.headline}
                          </p>
                        </div>
                      </Link>
                    ))}

                    {data.connectionList?.length > 0 && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="w-full text-center mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-500 hover:text-orange-600 transition-colors">
                            Lihat semua ({data.connectionList.length})
                          </button>
                        </DialogTrigger>
                        <UserListModal title="Koneksi" users={followingList} />
                      </Dialog>
                    )}
                  </>
                ) : (
                  <div className="py-8 text-center">
                    <p className="text-xs text-gray-400 italic">
                      Belum memiliki koneksi publik.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
          </Card>

          {/* Card Talenta Serupa */}
          <Card className="border-none shadow-sm bg-white dark:bg-gray-900 overflow-hidden pb-0 pt-0">
            <CardContent className="pt-6">
              <h4 className="font-bold text-sm mb-4 text-gray-800 dark:text-gray-200">
                Kandidat lain yang serupa
              </h4>
              <div className="flex flex-col">
                {suggestions.length > 0 ? (
                  suggestions.map((person) => (
                    <Link
                      key={person.id}
                      href={`/anggota/${slugify(person.name)}/${person.id}`}
                      className="group relative flex gap-3 items-start p-3 -mx-2 rounded-lg transition-all duration-200 hover:bg-orange-50 dark:hover:bg-orange-950/30 border-l-2 border-transparent hover:border-orange-500"
                    >
                      <Avatar className="w-12 h-12 flex-shrink-0 border border-gray-100 dark:border-gray-800">
                        <AvatarImage
                          src={person.avatar}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                          {person.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h5 className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-orange-600 truncate">
                          {person.name}
                        </h5>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5">
                          {person.role_display || person.headline}
                        </p>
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
                Semua Kandidat
              </Link>
            </CardContent>
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
          </Card>
        </div>
      </div>

      {/* --- RENDER PDF (HIDDEN) --- */}
      {/* --- RENDER PDF (HIDDEN) --- */}
      <div
        id="pdf-resume-container"
        ref={resumeRef}
        style={{
          display: "none",
          width: "210mm",
          backgroundColor: "#ffffff",
          color: "#333333",
          fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            padding: "15mm",
            minHeight: "297mm",
            backgroundColor: "#ffffff",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "25px",
              alignItems: "center",
              borderBottom: "3px solid #ea580c",
              paddingBottom: "20px",
            }}
          >
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontSize: "26pt",
                  fontWeight: "900",
                  color: "#111111",
                  margin: 0,
                  letterSpacing: "-1px",
                }}
              >
                {data.name.toUpperCase()}
              </h1>
              <p
                style={{
                  fontSize: "14pt",
                  fontWeight: "bold",
                  color: "#ea580c",
                  margin: "5px 0",
                }}
              >
                {data.role_display || data.headline}
              </p>
              <div
                style={{
                  fontSize: "9pt",
                  color: "#666666",
                  marginTop: "10px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <span>
                  📍 {data.district ? `${data.district}, ` : ""}
                  {data.city}
                </span>
                <span>| ✉️ {data.email || "N/A"}</span>
                {data.portfolio_url && <span>| 🔗 {data.portfolio_url}</span>}
              </div>
            </div>

            {/* FOTO PROFIL */}
            <div
              style={{
                width: "35mm",
                height: "35mm",
                borderRadius: "12px",
                overflow: "hidden",
                border: "3px solid #ea580c",
                marginLeft: "20px",
              }}
            >
              <img
                id="pdf-avatar"
                src={data.avatar}
                alt="Avatar"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "10mm" }}>
            {/* --- KOLOM KIRI (UTAMA) --- */}
            <div style={{ width: "125mm" }}>
              {/* SUMMARY */}
              {data.about && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "11pt",
                      fontWeight: "bold",
                      color: "#ea580c",
                      borderBottom: "1px solid #eee",
                      paddingBottom: "3px",
                      marginBottom: "8px",
                    }}
                  >
                    PROFESSIONAL SUMMARY
                  </h2>
                  <p
                    style={{
                      fontSize: "9pt",
                      lineHeight: "1.5",
                      textAlign: "justify",
                      margin: 0,
                    }}
                  >
                    {data.about}
                  </p>
                </div>
              )}

              {/* EXPERIENCE */}
              {data.experience?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "11pt",
                      fontWeight: "bold",
                      color: "#ea580c",
                      borderBottom: "1px solid #eee",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    WORK EXPERIENCE
                  </h2>
                  {data.experience.map((exp, i) => (
                    <div key={i} style={{ marginBottom: "12px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyBetween: "space-between",
                          fontWeight: "bold",
                          fontSize: "10pt",
                        }}
                      >
                        <span style={{ flex: 1 }}>{exp.title}</span>
                        <span style={{ color: "#666", fontSize: "8pt" }}>
                          {exp.period}
                        </span>
                      </div>
                      <div
                        style={{
                          color: "#444",
                          fontSize: "9pt",
                          fontWeight: "600",
                          marginBottom: "3px",
                        }}
                      >
                        {exp.organization} {exp.location && `| ${exp.location}`}
                      </div>
                      <p
                        style={{
                          fontSize: "8.5pt",
                          color: "#555",
                          marginTop: "2px",
                          lineHeight: "1.4",
                        }}
                      >
                        • {exp.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* INTERNSHIP */}
              {data.internship_activity?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "11pt",
                      fontWeight: "bold",
                      color: "#ea580c",
                      borderBottom: "1px solid #eee",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    INTERNSHIP ACTIVITY
                  </h2>
                  {data.internship_activity.map((intern, i) => (
                    <div
                      key={i}
                      style={{ marginBottom: "8px", fontSize: "9pt" }}
                    >
                      <div style={{ fontWeight: "bold" }}>{intern.place}</div>
                      <div style={{ color: "#666", fontSize: "8pt" }}>
                        {intern.startDate} - {intern.endDate}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* PROJECTS / PORTFOLIO */}
              {data.portfolio?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "11pt",
                      fontWeight: "bold",
                      color: "#ea580c",
                      borderBottom: "1px solid #eee",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    PROJECTS & PORTFOLIO
                  </h2>
                  {data.portfolio.map((proj, i) => (
                    <div key={i} style={{ marginBottom: "10px" }}>
                      <div style={{ fontWeight: "bold", fontSize: "9.5pt" }}>
                        {proj.title}
                      </div>
                      <p
                        style={{
                          fontSize: "8.5pt",
                          color: "#555",
                          margin: "2px 0",
                        }}
                      >
                        {proj.desc}
                      </p>
                      {proj.tools && (
                        <div
                          style={{
                            fontSize: "7.5pt",
                            color: "#ea580c",
                            fontWeight: "bold",
                          }}
                        >
                          Tools: {proj.tools.join(", ")}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* VOLUNTEERING */}
              {data.volunteering?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "11pt",
                      fontWeight: "bold",
                      color: "#ea580c",
                      borderBottom: "1px solid #eee",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    VOLUNTEERING
                  </h2>
                  {data.volunteering.map((vol, i) => (
                    <div key={i} style={{ marginBottom: "8px" }}>
                      <div style={{ fontWeight: "bold", fontSize: "9.5pt" }}>
                        {vol.role}
                      </div>
                      <div style={{ fontSize: "8.5pt" }}>
                        {vol.organization} |{" "}
                        <span style={{ color: "#666" }}>{vol.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* --- KOLOM KANAN (SIDEBAR) --- */}
            <div
              style={{
                flex: 1,
                borderLeft: "1px solid #eee",
                paddingLeft: "10mm",
              }}
            >
              {/* SKILLS */}
              <div style={{ marginBottom: "20px" }}>
                <h2
                  style={{
                    fontSize: "10pt",
                    fontWeight: "bold",
                    color: "#111",
                    borderBottom: "1px solid #ccc",
                    paddingBottom: "3px",
                    marginBottom: "10px",
                  }}
                >
                  TECHNICAL SKILLS
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {data.skills?.map((s, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: "8pt",
                        padding: "3px 8px",
                        backgroundColor: "#f3f4f6",
                        borderRadius: "4px",
                        color: "#333",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* EDUCATION */}
              {data.education?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "10pt",
                      fontWeight: "bold",
                      color: "#111",
                      borderBottom: "1px solid #ccc",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    EDUCATION
                  </h2>
                  {data.education.map((edu, i) => (
                    <div key={i} style={{ marginBottom: "10px" }}>
                      <div
                        style={{
                          fontWeight: "bold",
                          fontSize: "9pt",
                          lineHeight: "1.2",
                        }}
                      >
                        {edu.school}
                      </div>
                      <div style={{ fontSize: "8.5pt", color: "#444" }}>
                        {edu.degree}
                      </div>
                      <div
                        style={{
                          fontSize: "8pt",
                          color: "#ea580c",
                          fontWeight: "bold",
                        }}
                      >
                        {edu.year}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* LICENSES & CERTIFICATIONS */}
              {data.licenses?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "10pt",
                      fontWeight: "bold",
                      color: "#111",
                      borderBottom: "1px solid #ccc",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    CERTIFICATIONS
                  </h2>
                  {data.licenses.map((lic, i) => (
                    <div key={i} style={{ marginBottom: "8px" }}>
                      <div style={{ fontWeight: "bold", fontSize: "8.5pt" }}>
                        {lic.title}
                      </div>
                      <div style={{ fontSize: "8pt", color: "#666" }}>
                        {lic.provider}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* AWARDS */}
              {data.honors_awards?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "10pt",
                      fontWeight: "bold",
                      color: "#111",
                      borderBottom: "1px solid #ccc",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    AWARDS
                  </h2>
                  {data.honors_awards.map((award, i) => (
                    <div key={i} style={{ marginBottom: "8px" }}>
                      <div style={{ fontWeight: "bold", fontSize: "8.5pt" }}>
                        {award.title}
                      </div>
                      <div style={{ fontSize: "8pt", color: "#666" }}>
                        {award.issuer} ({award.date})
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* LANGUAGES */}
              {data.languages?.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <h2
                    style={{
                      fontSize: "10pt",
                      fontWeight: "bold",
                      color: "#111",
                      borderBottom: "1px solid #ccc",
                      paddingBottom: "3px",
                      marginBottom: "10px",
                    }}
                  >
                    LANGUAGES
                  </h2>
                  {data.languages.map((lang, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "8.5pt",
                        marginBottom: "4px",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>{lang.name}</span>
                      <span style={{ color: "#666" }}>{lang.level}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* FOOTER */}
          <div
            style={{
              position: "absolute",
              bottom: "15mm",
              left: "15mm",
              right: "15mm",
              borderTop: "1px solid #eee",
              paddingTop: "5px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "7pt", color: "#aaa" }}>
              Generated via TalentNet Profile -{" "}
              {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
