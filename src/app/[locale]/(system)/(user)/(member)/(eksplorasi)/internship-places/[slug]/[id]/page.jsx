"use client";

import { useEffect, useState, use, useCallback } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

// Pastikan komponen ini ada di project Anda, atau hapus jika belum ada
import { LoginDialog } from "@/components/LoginDialog";
import { useLang } from "@/components/LanguageProvider";

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Ganti spasi dengan -
    .replace(/[^\w-]+/g, "") // Hapus karakter non-word
    .replace(/--+/g, "-") // Ganti multiple - dengan single -
    .replace(/^-+/, "") // Hapus - di awal
    .replace(/-+$/, ""); // Hapus - di akhir
};

export default function CompanyDetailPage({ params }) {
  const { locale, slug, id } = use(params);

  const router = useRouter();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- STATE INTERAKSI ---
  const [isFavorited, setIsFavorited] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    role: "",
    comment: "",
    rating: 0,
  });

  // --- LOGIC GALERI GAMBAR (Dengan Title/Filename) ---
  const galleryImages = [1, 2, 3, 4, 5].map((i) => ({
    src: `https://picsum.photos/800/600?random=${parseInt(id || "0") + i}`,
    title: i % 2 !== 0 ? `Dokumentasi Kegiatan Batch ${i}` : null,
    filename: `IMG_2023_EVENT_${i}.jpg`,
  }));

  const getImageTitle = (img) => {
    return img.title || img.filename;
  };

  // --- STATE LIGHTBOX ---
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // --- STATE DIALOG ---
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  // --- AUTH CHECK ---
  const checkAuth = () => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("session_user");
      if (!user) {
        setIsLoginDialogOpen(true);
        return false;
      }
      return true;
    }
    return false;
  };

  // --- HANDLERS ---
  const handleFavorite = () => {
    if (!checkAuth()) return;
    setIsFavorited(!isFavorited);
  };

  const handleOpenContact = () => {
    if (!checkAuth()) return;
    setIsContactDialogOpen(true);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsContactDialogOpen(false);
    alert("Pesan berhasil dikirim ke tempat magang!");
  };

  const handleRate = (star) => {
    if (!checkAuth()) return;
    setReviewForm({ ...reviewForm, rating: star });
  };

  const handleViewJob = (jobSlug, jobId) => {
    router.push(`/vacancies/${jobSlug}/${jobId}`);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!checkAuth()) return;

    if (reviewForm.rating === 0) {
      alert("Mohon berikan rating bintang terlebih dahulu.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const newReview = {
      id: Date.now(),
      name: reviewForm.name || storedUser.name || "Pengguna Baru",
      role: reviewForm.role || "Magang",
      rating: reviewForm.rating,
      date: "Baru saja",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        reviewForm.name || storedUser.name || "U"
      )}&background=random`,
      comment: reviewForm.comment,
    };

    setCompany((prev) => {
      const updatedReviews = [newReview, ...prev.reviews];
      const newTotalReviews = prev.total_reviews + 1;
      const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
      const newAvgRating = (totalRating / newTotalReviews).toFixed(1);

      return {
        ...prev,
        reviews: updatedReviews,
        total_reviews: newTotalReviews,
        rating: newAvgRating,
      };
    });

    setReviewForm({ name: "", role: "", comment: "", rating: 0 });
    setHoverRating(0);
    setIsSubmitting(false);
  };

  // --- LIGHTBOX CONTROLS ---
  const openLightbox = (index) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const nextImage = useCallback(
    (e) => {
      e?.stopPropagation();
      setLightboxIndex((prev) =>
        prev === galleryImages.length - 1 ? 0 : prev + 1
      );
    },
    [galleryImages.length]
  );

  const prevImage = useCallback(
    (e) => {
      e?.stopPropagation();
      setLightboxIndex((prev) =>
        prev === 0 ? galleryImages.length - 1 : prev - 1
      );
    },
    [galleryImages.length]
  );

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, nextImage, prevImage]);

  // --- DATA FETCHING ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulasi fetch API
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

        if (jobRes.ok) {
          relatedJobs = await jobRes.json();
        }

        if (foundOrg) {
          const mappedCompany = {
            id: foundOrg.id,
            name: foundOrg.name,
            type: foundOrg.type,
            description:
              foundOrg.description ||
              `Deskripsi lengkap mengenai ${foundOrg.name} belum tersedia.`,
            logo_url:
              foundOrg.logo ||
              `https://ui-avatars.com/api/?name=${foundOrg.name}&background=random`,
            banner_url:
              foundOrg.banner ||
              "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop",
            address: foundOrg.addresses?.[0]?.detail || "Alamat belum tersedia",
            website: foundOrg.website || "#",
            is_verified: true,
            locations:
              foundOrg.addresses?.map((addr, idx) => ({
                id: idx + 1,
                name: addr.label || `Kantor ${idx + 1}`,
                address: addr.detail,
              })) || [],
            internship_stats: {
              total_alumni: foundOrg.total_alumni || 120,
              active_interns: foundOrg.total_active_interns || 15,
              total_submissions: foundOrg.total_submissions || 450,
              hiring_rate: "Tinggi",
            },
            jobs: relatedJobs.map((job, idx) => ({
              id: job.id,
              title: job.title,
              slug: slugify(job.title),
              type: job.location_type || "Onsite",
              location: job.work_location,
              salary: job.stipend || "Gaji Tidak Ditampilkan",
              posted_at: "2 hari yang lalu",
              is_hot: job.is_hot,
              is_premium: job.is_premium,
              is_hiring: job.is_hiring,
              category: job.category || "Technology",
              skills: job.skills_required || ["Skill A", "Skill B"],
              quota: 5 + idx,
              total_hired: Math.floor(Math.random() * 3),
              total_applicants: 50 + Math.floor(Math.random() * 100),
            })),
            intern_policy: {
              work_system:
                foundOrg.internship_policies?.join(" / ") || "Onsite",
              work_hours: "Fleksibel (8 Jam/hari)",
              dress_code: "Casual / Bebas Rapi",
              certificate: "Ya, Sertifikat Industri",
              min_duration: "3 - 6 Bulan",
            },
            rating: 4.8,
            total_reviews: 12,
            reviews: [
              {
                id: 1,
                name: "Budi Santoso",
                role: "Frontend Intern",
                rating: 5,
                date: "1 bulan lalu",
                avatar:
                  "https://ui-avatars.com/api/?name=Budi+S&background=random",
                comment:
                  "Mentor sangat suportif dan lingkungan kerjanya nyaman banget untuk belajar.",
              },
            ],
          };
          setCompany(mappedCompany);
        } else {
          setCompany(null);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-2">
          <div className="animate-spin w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full"></div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Memuat profil tempat magang...
          </p>
        </div>
      </div>
    );
  }

  if (!company)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-950 p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Organisasi Tidak Ditemukan
          </h2>
          <Button onClick={() => router.back()} className="mt-4">
            Kembali
          </Button>
        </div>
      </div>
    );

  const mainMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.address
  )}`;

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950 pb-20 font-sans transition-colors duration-300">
      {/* --- HERO SECTION --- */}
      <div className="relative bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800">
        <div className="h-48 md:h-64 w-full overflow-hidden relative bg-gray-200 dark:bg-gray-800">
          <img
            src={company.banner_url}
            alt="Office Banner"
            className="w-full h-full object-cover opacity-90"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row items-start gap-6 -mt-16 md:-mt-20 mb-6">
            <div className="relative z-10 p-1 bg-white dark:bg-slate-900 rounded-xl shadow-lg transition-colors duration-300">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-white dark:bg-slate-950 border border-gray-100 dark:border-gray-800 flex items-center justify-center transition-colors duration-300">
                <img
                  src={company.logo_url}
                  alt={company.name}
                  className="w-full h-full object-contain p-2"
                  onError={(e) => {
                    e.target.src = "/images/company.png";
                    e.target.onerror = null;
                  }}
                />
              </div>
            </div>

            <div className="flex-1 pt-2 md:pt-24 min-w-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50">
                      {company.name}
                    </h1>
                    {company.is_verified && (
                      <CheckCircle2
                        className="text-blue-500 fill-blue-500 text-white dark:text-slate-900 w-6 h-6"
                        strokeWidth={2}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 text-sm md:text-base">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" /> {company.type}
                    </span>
                    <span className="flex items-center gap-1 text-orange-500 dark:text-orange-400 font-medium">
                      <Star className="w-4 h-4 fill-orange-500 dark:fill-orange-400" />{" "}
                      {company.rating} ({company.total_reviews} Ulasan)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white dark:bg-transparent dark:hover:bg-gray-800"
                    title="Bagikan"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleFavorite}
                    className={`border-gray-300 dark:border-gray-700 transition-all duration-300 ${
                      isFavorited
                        ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/50 text-red-500 dark:text-red-400"
                        : "text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 dark:bg-transparent dark:hover:bg-gray-800"
                    }`}
                    title={
                      isFavorited ? "Hapus dari Favorit" : "Tambah ke Favorit"
                    }
                  >
                    <Bookmark
                      className={`w-5 h-5 ${
                        isFavorited ? "fill-red-500 dark:fill-red-400" : ""
                      }`}
                    />
                  </Button>
                  <Button
                    onClick={handleOpenContact}
                    className="bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 text-white font-semibold shadow-sm border-0"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Hubungi Kami
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto pb-4 md:pb-6 gap-6 md:gap-12 text-sm border-t border-gray-100 dark:border-gray-800 pt-4 scrollbar-hide">
            <a
              href={mainMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer group"
            >
              <MapPin className="w-4 h-4 text-orange-500 dark:text-orange-400 group-hover:animate-bounce" />
              <span className="underline decoration-dotted underline-offset-4 decoration-gray-300 dark:decoration-gray-600 group-hover:decoration-orange-500 dark:group-hover:decoration-orange-400">
                {company.address}
              </span>
            </a>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 whitespace-nowrap">
              <Globe className="w-4 h-4 text-blue-500 dark:text-blue-400" />
              <Link
                href={company.website}
                target="_blank"
                className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
              >
                Website Resmi
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="jobs" className="w-full">
              <TabsList className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-1 w-full md:w-auto h-auto rounded-lg mb-6 flex flex-wrap transition-colors">
                <TabsTrigger
                  value="about"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400 rounded-md px-6 py-2 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Tentang Kami
                </TabsTrigger>
                <TabsTrigger
                  value="jobs"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400 rounded-md px-6 py-2 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Lowongan
                  <Badge className="ml-2 bg-orange-500 hover:bg-orange-600 text-white text-[10px] px-1.5 h-4">
                    {company.jobs.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-950/30 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400 rounded-md px-6 py-2 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Ulasan
                  <Badge className="ml-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 text-[10px] px-1.5 h-4">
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
                    <CardTitle className="text-xl text-gray-800 dark:text-gray-100">
                      Deskripsi
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm md:prose-base text-gray-600 dark:text-gray-300 max-w-none whitespace-pre-line leading-relaxed dark:prose-invert">
                      {company.description}
                    </div>
                  </CardContent>
                </Card>

                {company.locations.length > 0 && (
                  <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
                    <CardHeader>
                      <CardTitle className="text-xl text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        Lokasi Kantor
                        <Badge
                          variant="outline"
                          className="font-normal text-xs dark:border-gray-600 dark:text-gray-300"
                        >
                          {company.locations.length} Cabang
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {company.locations.map((loc, index) => {
                        const locationMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          loc.address
                        )}`;
                        return (
                          <div
                            key={loc.id}
                            className={`flex flex-col md:flex-row gap-4 ${
                              index !== company.locations.length - 1
                                ? "pb-4 border-b border-gray-100 dark:border-gray-800"
                                : ""
                            }`}
                          >
                            <div className="w-full md:w-48 h-32 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0 relative group">
                              <iframe
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                                  loc.address
                                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                className="w-full h-full grayscale-[0.2] dark:grayscale-[0.5] dark:invert-[0.9] dark:contrast-[0.85]"
                              ></iframe>
                              <a
                                href={locationMapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute top-2 right-2 bg-white/90 dark:bg-slate-800/90 p-1.5 rounded-full shadow-sm hover:bg-white dark:hover:bg-slate-700 transition-colors z-10"
                                title="Buka di Google Maps"
                              >
                                <ExternalLink className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                              </a>
                            </div>

                            <div className="flex-1 space-y-2">
                              <h4 className="font-bold text-gray-800 dark:text-gray-100 text-base flex items-center justify-between">
                                {loc.name}
                                {index === 0 && (
                                  <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 border-0 text-[10px]">
                                    Utama
                                  </Badge>
                                )}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                {loc.address}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                )}

                {/* GALERI */}
                <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-800 dark:text-gray-100">
                      Galeri Kegiatan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      {galleryImages.map((imgItem, index) => (
                        <div
                          key={index}
                          className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden relative group cursor-pointer"
                          onClick={() => openLightbox(index)}
                        >
                          <img
                            src={imgItem.src}
                            alt={getImageTitle(imgItem)}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 hover:opacity-100"
                          />
                          {/* OVERLAY DENGAN JUDUL SAAT HOVER */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                            <ExternalLink className="w-8 h-8 text-white mb-2 drop-shadow-md" />
                            <div className="absolute bottom-0 left-0 w-full p-3 text-left">
                              <p className="text-white text-xs md:text-sm font-medium line-clamp-2 drop-shadow-md">
                                {getImageTitle(imgItem)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* TAB: JOBS */}
              <TabsContent
                value="jobs"
                className="space-y-4 animate-in fade-in-50 duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">
                    Lowongan Tersedia
                  </h3>
                </div>
                {company.jobs.length > 0 ? (
                  company.jobs.map((job) => (
                    <Link
                      key={job.id}
                      href={`/vacancies/${job.slug}/${job.id}`}
                      rel="noopener noreferrer"
                    >
                      <Card className="group relative border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden bg-white dark:bg-slate-900">
                        {/* Left Accent Border */}
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500 dark:bg-orange-600 rounded-l-lg"></div>

                        <CardContent className="p-5 pl-7">
                          {/* Header: Category & Salary */}
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                              {job.category}
                            </span>
                            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">
                              {job.salary}
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="font-bold text-xl text-gray-900 dark:text-gray-100 mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                            {job.title}
                          </h4>

                          {/* Badges Row */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {job.is_premium && (
                              <Badge className="bg-[#FFF8E1] dark:bg-yellow-900/30 hover:bg-[#FFF8E1] dark:hover:bg-yellow-900/40 text-[#F59E0B] dark:text-yellow-400 border border-[#F59E0B]/30 dark:border-yellow-700/50 rounded-md font-medium text-xs px-2 py-0.5">
                                Premium
                              </Badge>
                            )}

                            <Badge className="bg-[#ECFDF5] dark:bg-emerald-900/30 hover:bg-[#ECFDF5] dark:hover:bg-emerald-900/40 text-[#10B981] dark:text-emerald-400 border border-[#10B981]/30 dark:border-emerald-700/50 rounded-md font-medium text-xs px-2 py-0.5 flex items-center gap-1">
                              <Laptop className="w-3 h-3" /> {job.type}
                            </Badge>

                            {job.skills &&
                              job.skills.slice(0, 3).map((skill, i) => (
                                <Badge
                                  key={i}
                                  variant="outline"
                                  className="text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-md font-normal text-xs"
                                >
                                  {skill}
                                </Badge>
                              ))}
                          </div>

                          <Separator className="bg-gray-100 dark:bg-gray-800 mb-3" />

                          {/* Footer Card */}
                          <div className="flex justify-between items-center mt-3">
                            <div className="flex flex-wrap items-center gap-2 justify-between">
                              {/* --- STATISTIK PELAMAR (HOVER BADGE) --- */}
                              {job.quota !== undefined && (
                                <div className="group/stats relative flex items-center justify-center">
                                  {/* Tampilan Angka Sederhana */}
                                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 dark:text-gray-400 cursor-help hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
                                    <Users className="w-3 h-3" />
                                    <span>
                                      {job.total_applicants} / {job.total_hired}{" "}
                                      / {job.quota}
                                    </span>
                                  </div>

                                  {/* Badge Detail (Muncul saat Hover) */}
                                  <div className="absolute bottom-full left-0 mb-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in zoom-in-95 duration-200">
                                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-3 text-xs space-y-2">
                                      <h4 className="font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-1 mb-2">
                                        Statistik Kandidat
                                      </h4>

                                      <div className="flex justify-between items-center">
                                        <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                          <Users className="w-3 h-3 text-blue-500" />{" "}
                                          Sedang Proses
                                        </span>
                                        <span className="font-bold text-gray-900 dark:text-gray-100">
                                          {job.total_applicants}
                                        </span>
                                      </div>

                                      <div className="flex justify-between items-center">
                                        <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                          <UserCheck className="w-3 h-3 text-green-500" />{" "}
                                          Sudah Diterima
                                        </span>
                                        <span className="font-bold text-gray-900 dark:text-gray-100">
                                          {job.total_hired}
                                        </span>
                                      </div>

                                      <div className="flex justify-between items-center">
                                        <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                          <Target className="w-3 h-3 text-orange-500" />{" "}
                                          Kuota
                                        </span>
                                        <span className="font-bold text-gray-900 dark:text-gray-100">
                                          {job.quota}
                                        </span>
                                      </div>

                                      {/* Progress Bar Sederhana */}
                                      <div className="pt-1">
                                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5">
                                          <div
                                            className="bg-green-500 h-1.5 rounded-full"
                                            style={{
                                              width: `${Math.min(
                                                ((job.total_hired || 0) /
                                                  (job.quota || 1)) *
                                                  100,
                                                100
                                              )}%`,
                                            }}
                                          ></div>
                                        </div>
                                        <p className="text-[10px] text-right text-gray-400 mt-1">
                                          {job.quota - job.total_hired > 0
                                            ? `${
                                                job.quota - job.total_hired
                                              } slot tersisa`
                                            : "Kuota Penuh"}
                                        </p>
                                      </div>
                                    </div>
                                    {/* Segitiga Panah Tooltip */}
                                    <div className="w-2.5 h-2.5 bg-white dark:bg-slate-900 border-r border-b border-gray-200 dark:border-gray-700 transform rotate-45 absolute left-4 -bottom-1"></div>
                                  </div>
                                </div>
                              )}
                              {/* ------------------------------------------- */}

                              {job.is_hiring && (
                                <div className="hidden sm:flex items-center gap-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/50 px-2 py-0.5 rounded-sm text-[10px] font-bold">
                                  <ClipboardList className="w-3 h-3" />
                                  <span>Aktif</span>
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-[10px] md:text-[11px] text-gray-400 dark:text-gray-500 font-medium">
                                {job.posted_at}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 p-0 rounded-full transition-colors"
                              >
                                <Bookmark className="w-5 h-5" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-10 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">
                      Belum ada lowongan yang tersedia saat ini.
                    </p>
                  </div>
                )}
              </TabsContent>

              {/* TAB: REVIEWS */}
              <TabsContent
                value="reviews"
                className="space-y-6 animate-in fade-in-50 duration-300"
              >
                <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-100 dark:border-orange-900/30">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                      <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                        Rating
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Berdasarkan ulasan siswa magang sebelumnya
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-5xl font-bold text-orange-500">
                        {company.rating}
                      </div>
                      <div className="flex flex-col">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                star <= Math.round(company.rating)
                                  ? "fill-orange-400 text-orange-400"
                                  : "text-gray-300 dark:text-gray-700"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {company.total_reviews} Ulasan
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200 dark:border-gray-800 shadow-sm border-l-4 border-l-orange-500 dark:border-l-orange-500 bg-white dark:bg-slate-900">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-gray-100">
                      <PenLine className="w-5 h-5 text-gray-500 dark:text-gray-400" />{" "}
                      Tulis Pengalaman Magang Kamu
                    </CardTitle>
                    <CardDescription className="dark:text-gray-400">
                      Bagikan pengalamanmu agar membantu siswa lain.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                          Beri Rating
                        </Label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-8 h-8 cursor-pointer transition-colors duration-200 ${
                                star <= (hoverRating || reviewForm.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-200 dark:text-gray-700"
                              }`}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              onClick={() => handleRate(star)}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="comment"
                          className="text-xs text-gray-600 dark:text-gray-300"
                        >
                          Ulasan
                        </Label>
                        <Textarea
                          id="comment"
                          placeholder="Ceritakan bagaimana lingkungan kerja, mentor, dan ilmu yang didapat..."
                          value={reviewForm.comment}
                          onChange={(e) =>
                            setReviewForm({
                              ...reviewForm,
                              comment: e.target.value,
                            })
                          }
                          className="bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-gray-100 min-h-[100px]"
                        />
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          disabled={
                            isSubmitting ||
                            reviewForm.rating === 0 ||
                            !reviewForm.comment
                          }
                          className="bg-orange-600 hover:bg-orange-700 text-white"
                        >
                          {isSubmitting ? (
                            <>Mengirim...</>
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" /> Kirim Ulasan
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                <Separator className="my-6 dark:bg-gray-800" />

                <div className="space-y-4">
                  <h3 className="font-bold text-gray-800 dark:text-gray-100">
                    Ulasan Terbaru
                  </h3>
                  {company.reviews.map((review) => (
                    <Card
                      key={review.id}
                      className="border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:bg-gray-50/50 dark:hover:bg-slate-800/50 bg-white dark:bg-slate-900"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10 border border-gray-100 dark:border-gray-700">
                              <AvatarImage src={review.avatar} />
                              <AvatarFallback>
                                {review.name.substring(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-bold text-sm text-gray-900 dark:text-gray-100">
                                {review.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {review.role}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs text-gray-400 dark:text-gray-500">
                            {review.date}
                          </span>
                        </div>
                        <div className="flex gap-1 mb-2">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3 h-3 ${
                                s <= review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-200 dark:text-gray-700"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {review.comment}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
              <CardHeader className="border-b border-gray-100 dark:border-gray-800">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Trophy className="w-4 h-4 text-orange-500" /> Riwayat
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-4 grid grid-cols-3 gap-3">
                {/* Pengajuan */}
                <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    {company.internship_stats.total_submissions}
                  </div>
                  <div className="text-[10px] text-blue-700 dark:text-blue-300 uppercase font-medium">
                    Pengajuan
                  </div>
                </div>

                {/* Sedang Magang */}
                <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-xl font-bold text-green-600 dark:text-green-400">
                    {company.internship_stats.active_interns}
                  </div>
                  <div className="text-[10px] text-green-700 dark:text-green-300 uppercase font-medium">
                    Magang
                  </div>
                </div>

                {/* Alumni */}
                <div className="text-center p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <div className="text-xl font-bold text-gray-800 dark:text-gray-200">
                    {company.internship_stats.total_alumni}
                  </div>
                  <div className="text-[10px] text-gray-600 dark:text-gray-400 uppercase font-medium">
                    Alumni
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
              <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                <CardTitle className="text-sm font-bold text-gray-800 dark:text-gray-100">
                  Kebijakan
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Sistem Kerja
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {company.intern_policy.work_system}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Jam Kerja
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {company.intern_policy.work_hours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-pink-50 dark:bg-pink-900/20 p-2 rounded-lg text-pink-600 dark:text-pink-400">
                    <Shirt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Dress Code
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {company.intern_policy.dress_code}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Sertifikat
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {company.intern_policy.certificate}
                    </p>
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
          {/* HEADER LIGHTBOX: JUDUL & TOMBOL CLOSE */}
          <div className="absolute top-0 left-0 w-full p-4 z-50 flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
            <div className="pointer-events-auto pl-2">
              <h3 className="text-white font-bold text-lg md:text-xl drop-shadow-lg leading-tight">
                {getImageTitle(galleryImages[lightboxIndex])}
              </h3>
              <p className="text-gray-300 text-xs mt-0.5">
                {galleryImages[lightboxIndex].title
                  ? "Judul Galeri"
                  : "Nama File"}
              </p>
            </div>

            <button
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors pointer-events-auto"
              onClick={closeLightbox}
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          <div className="flex-1 relative flex items-center justify-center w-full h-full overflow-hidden">
            <button
              className="absolute left-4 z-50 p-3 rounded-full bg-black/40 text-white hover:bg-white/20 hover:scale-110 transition-all"
              onClick={prevImage}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="relative w-full h-full p-4 md:p-12 flex items-center justify-center">
              <img
                src={galleryImages[lightboxIndex].src}
                alt={getImageTitle(galleryImages[lightboxIndex])}
                className="max-w-full max-h-full object-contain rounded-sm shadow-2xl animate-in zoom-in-95 duration-300 select-none"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <button
              className="absolute right-4 z-50 p-3 rounded-full bg-black/40 text-white hover:bg-white/20 hover:scale-110 transition-all"
              onClick={nextImage}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          <div
            className="h-24 md:h-28 w-full bg-black/80 flex items-center justify-center gap-2 overflow-x-auto px-4 py-2 shrink-0 scrollbar-hide border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {galleryImages.map((imgItem, idx) => (
              <div
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                className={`relative h-16 w-24 md:h-20 md:w-32 flex-shrink-0 cursor-pointer rounded-md overflow-hidden transition-all duration-300 ${
                  idx === lightboxIndex
                    ? "ring-2 ring-orange-500 scale-105 opacity-100"
                    : "opacity-50 hover:opacity-100 hover:scale-105"
                }`}
              >
                <img
                  src={imgItem.src}
                  alt={getImageTitle(imgItem)}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- DIALOGS --- */}
      <LoginDialog
        open={isLoginDialogOpen}
        onOpenChange={setIsLoginDialogOpen}
      />

      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white dark:bg-slate-900 border dark:border-gray-800 text-gray-900 dark:text-gray-100">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-orange-500" />
              Hubungi {company.name}
            </DialogTitle>
            <DialogDescription className="text-gray-500 dark:text-gray-400">
              Kirimkan pertanyaan atau pesan Anda kepada pihak perusahaan.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSendMessage} className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="subject" className="dark:text-gray-200">
                Subjek
              </Label>
              <Input
                id="subject"
                placeholder="Contoh: Pertanyaan Magang Frontend"
                required
                className="dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder:text-gray-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="message" className="dark:text-gray-200">
                Pesan
              </Label>
              <Textarea
                id="message"
                placeholder="Tulis pesan Anda di sini..."
                className="min-h-[120px] dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder:text-gray-500"
                required
              />
            </div>
            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsContactDialogOpen(false)}
                className="dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-orange-600 hover:bg-orange-700 text-white"
              >
                {isSubmitting ? (
                  "Mengirim..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" /> Kirim Pesan
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
