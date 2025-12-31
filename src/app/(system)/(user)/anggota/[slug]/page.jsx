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
  Users,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useDateFormatter } from "@/utils/formatDate";
// Tambahan komponen Dialog (Asumsi Anda menggunakan struktur Shadcn UI)
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ProfileDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const slug = params.slug; // Mengubah dari params.id ke params.slug
  const { formatDate } = useDateFormatter();

  const [data, setData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [connections, setConnections] = useState([]);
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // State tambahan untuk menyimpan semua user (untuk keperluan list di modal)
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        // Fetch user berdasarkan slug
        const userRes = await fetch(`/api/users/${slug}`);
        const userResult = await userRes.json();

        if (userResult.status === "success") {
          const currentUser = userResult.data;
          setData(currentUser);

          const blogRes = await fetch(`/api/blog`);
          const blogResult = await blogRes.json();
          if (blogResult.status === "success") {
            // Filter blog berdasarkan authorId yang sesuai dengan ID (bukan slug) user ini
            const filteredBlogs = blogResult.data.filter(
              (b) => String(b.authorId) === String(currentUser.id)
            );
            setUserBlogs(filteredBlogs);
          }

          const allRes = await fetch(`/api/users`);
          const allResult = await allRes.json();

          if (allResult.status === "success") {
            const usersData = allResult.data;
            setAllUsers(usersData); // Simpan semua data user

            const pool = usersData.filter(
              (u) =>
                u.id !== currentUser.id &&
                u.isPublic === true &&
                u.role &&
                u.role.includes("member")
            );

            const scoredPool = pool.map((u) => {
              let score = 0;
              if (u.role_display === currentUser.role_display) score += 5;
              if (u.category === currentUser.category) score += 3;
              if (u.institution === currentUser.institution) score += 2;

              const commonSkills = u.skills?.filter((s) =>
                currentUser.skills?.includes(s)
              );
              score += commonSkills?.length || 0;

              return { ...u, score };
            });

            const finalSuggestions = scoredPool
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
              .sort(() => Math.random() - 0.5)
              .slice(0, 5);

            setSuggestions(finalSuggestions);

            if (
              currentUser.connectionList &&
              currentUser.connectionList.length > 0
            ) {
              const matchedConnections = usersData.filter((u) =>
                currentUser.connectionList.includes(u.id)
              );
              const finalConnections = matchedConnections
                .sort(() => Math.random() - 0.5)
                .slice(0, 5);
              setConnections(finalConnections);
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
  }, [slug]);

  // Helper untuk mendapatkan list user Diikuti
  const followingList = allUsers.filter((u) =>
    data?.connectionList?.includes(u.id)
  );

  // Komponen list user untuk di dalam Dialog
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
              href={`/anggota/${user.username || user.id}`}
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
      <div className="max-w-6xl mx-auto py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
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
                <div className="flex-1 pb-2 pt-4">
                  <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                    {data.name}
                  </h1>
                  <p className="text-lg font-bold text-orange-600">
                    {data.role_display || data.headline}
                  </p>

                  {/* Statistik: Blog, Pengikut, Diikuti */}
                  <div className="flex gap-6 mt-4 mb-4 text-sm">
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
                      {/* Menggunakan sugesti sebagai simulasi list pengikut jika tidak ada field followersList */}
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

                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {data.city}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pb-2">
                  <Button
                    size="sm"
                    className="rounded-full bg-orange-600 hover:bg-orange-700 font-bold"
                  >
                    Ikuti
                  </Button>
                  <Button
                    size="sm"
                    className="rounded-full bg-orange-600 hover:bg-orange-700 font-bold"
                  >
                    Kirim Pesan
                  </Button>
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

              {/* Experience */}
              {data.experience?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Experience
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

              {/* Education */}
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

              {/* Portfolio Section */}
              {data.portfolio?.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Portfolio
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.portfolio.map((project, i) => (
                      <div
                        key={i}
                        className="group p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 hover:border-orange-200 transition-colors"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-gray-900 dark:text-white leading-tight">
                            {project.title}
                          </h4>
                          {project.link && (
                            <Link
                              href={project.link}
                              target="_blank"
                              className="text-orange-600 hover:text-orange-700 transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2 italic">
                          {project.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools?.map((tool, j) => (
                            <span
                              key={j}
                              className="text-[10px] font-bold px-2 py-0.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-400 rounded"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* === BAGIAN BLOG SAYA (DIBAWAH EDUCATION) === */}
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
                        href={`/blog/${blog.slug || blog.id}`} // Navigasi blog menggunakan slug jika tersedia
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
                        href={`/anggota/${
                          person.username || person.slug || person.id
                        }`} // Menggunakan slug untuk link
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

                    {/* Tombol Lihat Semua Koneksi */}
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

          {/* Card Talenta Serupa tetap sama... */}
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
                      href={`/anggota/${
                        person.username || person.slug || person.id
                      }`}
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
    </div>
  );
}
