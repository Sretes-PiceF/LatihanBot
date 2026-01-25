"use client";

import { useEffect, useState, use, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Globe,
  CheckCircle2,
  Building2,
  Share2,
  Clock,
  Star,
  Send,
  Trophy,
  UserCheck,
  Laptop,
  Shirt,
  Award,
  ExternalLink,
  PenLine,
  X,
  MessageCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Users,
  Target,
  ClipboardList,
  Save,
  Plus,
  Trash2,
  Camera,
  ImagePlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};

export default function OrganizationOwnerProfilePage({ params }) {
  const { locale, slug, id } = use(params);
  const router = useRouter();

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Refs untuk ganti gambar
  const bannerRef = useRef(null);
  const logoRef = useRef(null);

  // --- STATE LIGHTBOX (Sama Persis) ---
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // --- DATA FETCHING ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [orgRes, jobRes] = await Promise.all([
          fetch(`/${locale}/api/organization`),
          fetch(`/${locale}/api/interships?organization_id=${id}`),
        ]);

        let foundOrg = null;
        let relatedJobs = [];

        if (orgRes.ok) {
          const allOrgs = await orgRes.json();
          foundOrg = allOrgs.find((o) => o.id === parseInt(id));
        }
        if (jobRes.ok) relatedJobs = await jobRes.json();

        if (foundOrg) {
          setCompany({
            ...foundOrg,
            logo_url:
              foundOrg.logo ||
              `https://ui-avatars.com/api/?name=${foundOrg.name}`,
            banner_url:
              foundOrg.banner ||
              "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301",
            address: foundOrg.addresses?.[0]?.detail || "Alamat belum tersedia",
            website: foundOrg.website || "#",
            locations:
              foundOrg.addresses?.map((a, i) => ({
                id: i,
                name: a.label || `Kantor ${i + 1}`,
                address: a.detail,
              })) || [],
            internship_stats: {
              total_alumni: foundOrg.total_alumni || 120,
              active_interns: foundOrg.total_active_interns || 15,
              total_submissions: foundOrg.total_submissions || 450,
            },
            intern_policy: {
              work_system:
                foundOrg.internship_policies?.join(" / ") || "Onsite",
              work_hours: "Fleksibel (8 Jam/hari)",
              dress_code: "Casual / Bebas Rapi",
              certificate: "Ya, Sertifikat Industri",
            },
            gallery: [
              {
                id: 1,
                src: "https://picsum.photos/800/600?random=11",
                title: "Dokumentasi 1",
              },
              {
                id: 2,
                src: "https://picsum.photos/800/600?random=12",
                title: "Dokumentasi 2",
              },
            ],
            jobs: relatedJobs.map((job) => ({
              ...job,
              slug: slugify(job.title),
              salary: job.stipend || "Gaji Tidak Ditampilkan",
              posted_at: "Baru saja",
              quota: 10,
              total_hired: 2,
              total_applicants: 45,
              skills: job.skills_required || ["React", "Tailwind"],
            })),
            reviews: [
              {
                id: 1,
                name: "Budi Santoso",
                role: "Frontend Intern",
                rating: 5,
                date: "1 bulan lalu",
                avatar: "https://ui-avatars.com/api/?name=Budi+S",
                comment: "Mentor sangat suportif.",
              },
            ],
            rating: 4.8,
            total_reviews: 1,
          });
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, locale]);

  // --- HANDLERS ---
  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSaving(false);
    alert("Profil Berhasil Disimpan!");
  };

  const handleImageChange = (e, target) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCompany((prev) => ({ ...prev, [target]: url }));
    }
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };
  const closeLightbox = () => setIsLightboxOpen(false);
  const nextImage = useCallback(
    () =>
      setLightboxIndex((p) => (p === company.gallery.length - 1 ? 0 : p + 1)),
    [company?.gallery],
  );
  const prevImage = useCallback(
    () =>
      setLightboxIndex((p) => (p === 0 ? company.gallery.length - 1 : p - 1)),
    [company?.gallery],
  );

  if (loading || !company) return null;

  // LOGIKA FILTER: Cek apakah tipe adalah 'pendidikan'
  const isEducation = Array.isArray(company.status)
    ? company.status.length > 0 &&
      company.status.every(
        (t) =>
          String(t || "")
            .toLowerCase()
            .trim() === "pendidikan",
      )
    : String(company.status || "")
        .toLowerCase()
        .trim() === "pendidikan";

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950 pb-20 font-sans transition-colors duration-300">
      {/* --- HERO SECTION (100% PERSIS) --- */}
      <div className="relative bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800">
        <div className="h-48 md:h-64 w-full overflow-hidden relative bg-gray-200 dark:bg-gray-800 group">
          <img
            src={company.banner_url}
            className="w-full h-full object-cover opacity-90"
            alt="Banner"
          />
          <div
            className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
            onClick={() => bannerRef.current.click()}
          >
            <Camera className="w-8 h-8 text-white" />
          </div>
          <input
            type="file"
            ref={bannerRef}
            className="hidden"
            onChange={(e) => handleImageChange(e, "banner_url")}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row items-start gap-6 -mt-16 md:-mt-20 mb-6">
            <div className="relative z-10 p-1 bg-white dark:bg-slate-900 rounded-xl shadow-lg group">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-white dark:bg-slate-950 border border-gray-100 dark:border-gray-800 flex items-center justify-center relative transition-colors">
                <img
                  src={company.logo_url}
                  className="w-full h-full object-contain p-2"
                  alt="Logo"
                />
                <div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  onClick={() => logoRef.current.click()}
                >
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
              <input
                type="file"
                ref={logoRef}
                className="hidden"
                onChange={(e) => handleImageChange(e, "logo_url")}
              />
            </div>

            <div className="flex-1 pt-2 md:pt-24 min-w-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <input
                      className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 bg-transparent border-none p-0 focus:ring-0 w-full"
                      value={company.name}
                      onChange={(e) =>
                        setCompany({ ...company, name: e.target.value })
                      }
                    />
                    {company.is_verified && (
                      <CheckCircle2
                        className="text-blue-500 fill-blue-500 text-white dark:text-slate-900 w-6 h-6 shrink-0"
                        strokeWidth={2}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 text-sm md:text-base">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <input
                        className="bg-transparent border-none p-0 focus:ring-0 w-32"
                        value={company.type}
                        onChange={(e) =>
                          setCompany({ ...company, type: e.target.value })
                        }
                      />
                    </span>
                    <span className="flex items-center gap-1 text-orange-500 dark:text-orange-400 font-medium">
                      <Star className="w-4 h-4 fill-orange-500 dark:fill-orange-400" />{" "}
                      {company.rating} ({company.total_reviews} Ulasan)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-gradient-to-r from-orange-500 to-amber-400 text-white font-semibold shadow-sm border-0"
                  >
                    <Save className="w-4 h-4 mr-2" />{" "}
                    {isSaving ? "Menyimpan..." : "Simpan"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto pb-4 md:pb-6 gap-6 md:gap-12 text-sm border-t border-gray-100 dark:border-gray-800 pt-4 scrollbar-hide">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap group">
              <MapPin className="w-4 h-4 text-orange-500 dark:text-orange-400 shrink-0" />
              <input
                className="bg-transparent border-none p-0 focus:ring-0 text-sm w-64 underline decoration-dotted underline-offset-4 decoration-gray-300"
                value={company.address}
                onChange={(e) =>
                  setCompany({ ...company, address: e.target.value })
                }
              />
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap">
              <Globe className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0" />
              <input
                className="bg-transparent border-none p-0 focus:ring-0 text-sm w-48"
                value={company.website}
                onChange={(e) =>
                  setCompany({ ...company, website: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Tambahkan 'key' agar komponen Tabs reset saat isEducation berubah */}
            <Tabs
              key={isEducation ? "edu" : "non-edu"}
              defaultValue={isEducation ? "about" : "jobs"}
              className="w-full"
            >
              <TabsList className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-1 w-full md:w-auto h-auto rounded-lg mb-6 flex flex-wrap transition-colors">
                <TabsTrigger
                  value="about"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 px-6 py-2"
                >
                  Tentang Kami
                </TabsTrigger>

                {/* FILTER TAB TRIGGER LOWONGAN */}
                {!isEducation && (
                  <TabsTrigger
                    value="jobs"
                    className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 px-6 py-2"
                  >
                    Lowongan{" "}
                    <Badge className="ml-2 bg-orange-500 text-white text-[10px] h-4">
                      {company.jobs.length}
                    </Badge>
                  </TabsTrigger>
                )}

                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 px-6 py-2"
                >
                  Ulasan{" "}
                  <Badge className="ml-2 bg-gray-200 text-[10px] h-4 text-gray-700">
                    {company.total_reviews}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              {/* TAB: ABOUT */}
              <TabsContent
                value="about"
                className="space-y-6 animate-in fade-in-50 duration-300"
              >
                <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
                  <CardHeader>
                    <CardTitle className="text-xl">Deskripsi</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <textarea
                      className="w-full min-h-[200px] bg-transparent border-none p-0 focus:ring-0 text-gray-600 dark:text-gray-300 leading-relaxed resize-none"
                      value={company.description}
                      onChange={(e) =>
                        setCompany({ ...company, description: e.target.value })
                      }
                    />
                  </CardContent>
                </Card>

                <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-xl">Lokasi Kantor</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-orange-600"
                      onClick={() =>
                        setCompany({
                          ...company,
                          locations: [
                            ...company.locations,
                            { id: Date.now(), name: "", address: "" },
                          ],
                        })
                      }
                    >
                      <Plus className="w-4 h-4 mr-1" /> Tambah
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {company.locations.map((loc, index) => (
                      <div
                        key={loc.id}
                        className={`flex flex-col md:flex-row gap-4 ${index !== company.locations.length - 1 ? "pb-4 border-b border-gray-100 dark:border-gray-800" : ""}`}
                      >
                        <div className="w-full md:w-48 h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed relative">
                          <MapPin className="w-8 h-8 text-gray-300" />
                          <button
                            className="absolute top-2 right-2 p-1 text-red-500"
                            onClick={() =>
                              setCompany({
                                ...company,
                                locations: company.locations.filter(
                                  (l) => l.id !== loc.id,
                                ),
                              })
                            }
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex-1 space-y-2">
                          <input
                            className="w-full font-bold bg-transparent border-none p-0 focus:ring-0 text-base"
                            value={loc.name}
                            onChange={(e) => {
                              const n = [...company.locations];
                              n[index].name = e.target.value;
                              setCompany({ ...company, locations: n });
                            }}
                            placeholder="Nama Kantor"
                          />
                          <textarea
                            className="w-full text-sm bg-transparent border-none p-0 focus:ring-0 resize-none h-12"
                            value={loc.address}
                            onChange={(e) => {
                              const n = [...company.locations];
                              n[index].address = e.target.value;
                              setCompany({ ...company, locations: n });
                            }}
                            placeholder="Alamat lengkap..."
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-xl">Galeri</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-orange-600"
                    >
                      <ImagePlus className="w-4 h-4 mr-1" /> Upload
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      {company.gallery.map((img, idx) => (
                        <div
                          key={img.id}
                          className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden relative group cursor-pointer"
                          onClick={() => openLightbox(idx)}
                        >
                          <img
                            src={img.src}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90"
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              className="p-2 bg-red-500 text-white rounded-full"
                              onClick={(e) => {
                                e.stopPropagation();
                                setCompany({
                                  ...company,
                                  gallery: company.gallery.filter(
                                    (g) => g.id !== img.id,
                                  ),
                                });
                              }}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* FILTER TAB CONTENT LOWONGAN */}
              {!isEducation && (
                <TabsContent
                  value="jobs"
                  className="space-y-4 animate-in fade-in-50 duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">Lowongan Tersedia</h3>
                    <Button className="bg-orange-600 text-white">
                      <Plus className="w-4 h-4 mr-2" /> Buat Lowongan
                    </Button>
                  </div>
                  {company.jobs.map((job) => (
                    <Card
                      key={job.id}
                      className="group relative border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 overflow-hidden"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500 rounded-l-lg"></div>
                      <CardContent className="p-5 pl-7">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[11px] font-bold text-gray-400 uppercase">
                            {job.category || "General"}
                          </span>
                          <div className="flex gap-2">
                            <span className="text-sm font-semibold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">
                              {job.salary}
                            </span>
                            <button className="text-red-500 hover:bg-red-50 p-1 rounded-md">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <h4 className="font-bold text-xl text-gray-900 dark:text-gray-100 mb-3 group-hover:text-orange-600 transition-colors">
                          {job.title}
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 flex items-center gap-1 border-none">
                            <Laptop className="w-3 h-3" />{" "}
                            {job.location_type || "Onsite"}
                          </Badge>
                          {job.skills.map((s, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="text-gray-500 font-normal"
                            >
                              {s}
                            </Badge>
                          ))}
                        </div>
                        <Separator className="bg-gray-100 dark:bg-gray-800 mb-3" />
                        <div className="flex justify-between items-center mt-3">
                          <div className="group/stats relative flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 cursor-help">
                            <Users className="w-3 h-3" />
                            <span>
                              {job.total_applicants} / {job.total_hired} /{" "}
                              {job.quota}
                            </span>
                            <div className="absolute bottom-full left-0 mb-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in zoom-in-95 duration-200">
                              <div className="bg-white dark:bg-slate-900 border border-gray-200 p-3 rounded-lg shadow-xl space-y-2 text-[10px]">
                                <p className="font-bold border-b pb-1">
                                  Statistik Kandidat
                                </p>
                                <div className="flex justify-between">
                                  <span>Sedang Proses</span>
                                  <b>{job.total_applicants}</b>
                                </div>
                                <div className="flex justify-between">
                                  <span>Diterima</span>
                                  <b>{job.total_hired}</b>
                                </div>
                                <div className="flex justify-between">
                                  <span>Kuota</span>
                                  <b>{job.quota}</b>
                                </div>
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] text-gray-400">
                            {job.posted_at}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              )}

              {/* TAB: REVIEWS */}
              <TabsContent
                value="reviews"
                className="space-y-6 animate-in fade-in-50 duration-300"
              >
                <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-100">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                      <h3 className="text-lg font-bold">Rating Organisasi</h3>
                      <p className="text-sm text-gray-600">
                        Dilihat oleh calon pemagang
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-5xl font-bold text-orange-500">
                        {company.rating}
                      </div>
                      <div className="flex flex-col">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className="w-5 h-5 fill-orange-400 text-orange-400"
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">
                          {company.total_reviews} Ulasan
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {company.reviews.map((r) => (
                  <Card
                    key={r.id}
                    className="border-gray-100 bg-white dark:bg-slate-900"
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={r.avatar} />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold text-sm">{r.name}</p>
                            <p className="text-xs text-gray-500">{r.role}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-500 text-xs"
                        >
                          <MessageCircle className="w-3 h-3 mr-1" /> Balas
                        </Button>
                      </div>
                      <div className="flex gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${s <= r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {r.comment}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
              <CardHeader className="border-b border-gray-100 dark:border-gray-800">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Trophy className="w-4 h-4 text-orange-500" /> Riwayat
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    {company.internship_stats.total_submissions}
                  </div>
                  <div className="text-[10px] text-blue-700 uppercase font-medium">
                    Pengajuan
                  </div>
                </div>
                <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-xl font-bold text-green-600 dark:text-green-400">
                    {company.internship_stats.active_interns}
                  </div>
                  <div className="text-[10px] text-green-700 uppercase font-medium">
                    Magang
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <div className="text-xl font-bold text-gray-800 dark:text-gray-200">
                    {company.internship_stats.total_alumni}
                  </div>
                  <div className="text-[10px] text-gray-600 uppercase font-medium">
                    Alumni
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
              <CardHeader className="pb-3 border-b border-gray-100">
                <CardTitle className="text-sm font-bold text-gray-800">
                  Kebijakan
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg text-blue-600 shrink-0">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">
                      Sistem Kerja
                    </p>
                    <Input
                      className="h-6 text-sm font-medium p-0 border-none bg-transparent focus-visible:ring-0"
                      value={company.intern_policy.work_system}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          intern_policy: {
                            ...company.intern_policy,
                            work_system: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-purple-50 p-2 rounded-lg text-purple-600 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">
                      Jam Kerja
                    </p>
                    <Input
                      className="h-6 text-sm font-medium p-0 border-none bg-transparent focus-visible:ring-0"
                      value={company.intern_policy.work_hours}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          intern_policy: {
                            ...company.intern_policy,
                            work_hours: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-pink-50 p-2 rounded-lg text-pink-600 shrink-0">
                    <Shirt className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">
                      Dress Code
                    </p>
                    <Input
                      className="h-6 text-sm font-medium p-0 border-none bg-transparent focus-visible:ring-0"
                      value={company.intern_policy.dress_code}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          intern_policy: {
                            ...company.intern_policy,
                            dress_code: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-50 p-2 rounded-lg text-amber-600 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">
                      Sertifikat
                    </p>
                    <Input
                      className="h-6 text-sm font-medium p-0 border-none bg-transparent focus-visible:ring-0"
                      value={company.intern_policy.certificate}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          intern_policy: {
                            ...company.intern_policy,
                            certificate: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* --- LIGHTBOX --- */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col bg-black/95 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          <div className="absolute top-0 left-0 w-full p-4 z-50 flex justify-between items-start pointer-events-none text-white">
            <div className="pointer-events-auto pl-2">
              <h3 className="font-bold text-lg md:text-xl drop-shadow-lg">
                {company.gallery[lightboxIndex].title}
              </h3>
            </div>
            <button
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors pointer-events-auto"
              onClick={closeLightbox}
            >
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="flex-1 relative flex items-center justify-center w-full h-full overflow-hidden">
            <button
              className="absolute left-4 z-50 p-3 rounded-full bg-black/40 text-white"
              onClick={prevImage}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <div className="relative w-full h-full p-4 md:p-12 flex items-center justify-center">
              <img
                src={company.gallery[lightboxIndex].src}
                className="max-w-full max-h-full object-contain shadow-2xl animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            <button
              className="absolute right-4 z-50 p-3 rounded-full bg-black/40 text-white"
              onClick={nextImage}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
