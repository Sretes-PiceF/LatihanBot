"use client";

import { useEffect, useState, use, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Globe,
  CheckCircle2,
  Briefcase,
  Users,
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
  Heart,
  MessageCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Zap, // Icon baru untuk "Aktif Merekrut"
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

// Import Component Dialog Login
import { LoginDialog } from "@/components/LoginDialog";

export default function CompanyDetailPage({ params }) {
  const { id } = use(params);

  const router = useRouter();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // STATE INTERAKSI
  const [isFavorited, setIsFavorited] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    role: "",
    comment: "",
    rating: 0,
  });

  // STATE SLIDESHOW / LIGHTBOX
  const galleryImages = [1, 2, 3, 4, 5].map(
    (i) => `https://picsum.photos/800/600?random=${parseInt(id || "0") + i}`
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // STATE DIALOG
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  // --- LOGIKA AUTENTIKASI ---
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

  // HANDLER: FAVORIT / LIKE
  const handleFavorite = () => {
    if (!checkAuth()) return;
    setIsFavorited(!isFavorited);
  };

  // HANDLER: BUKA DIALOG HUBUNGI KAMI
  const handleOpenContact = () => {
    if (!checkAuth()) return;
    setIsContactDialogOpen(true);
  };

  // HANDLER: KIRIM PESAN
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

  const handleViewJob = (jobId) => {
    router.push(`/lowongan/${jobId}`);
  };

  // --- LOGIKA SLIDESHOW ---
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
      name: reviewForm.name || storedUser.name || "Pengguna",
      role: reviewForm.role || "Magang",
      rating: reviewForm.rating,
      date: "Baru saja",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        reviewForm.name || storedUser.name || "A"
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

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [orgRes, jobRes] = await Promise.all([
          fetch("/api/organization"),
          fetch(`/api/interships?organization_id=${id}`),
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
              `Deskripsi lengkap mengenai ${foundOrg.name} belum tersedia saat ini.`,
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
              total_alumni: foundOrg.total_alumni || 0,
              active_interns: foundOrg.total_active_interns || 0,
              total_submissions: foundOrg.total_submissions || 0,
              hiring_rate: "Tinggi",
            },
            jobs: relatedJobs.map((job) => ({
              id: job.id,
              title: job.title,
              type: job.location_type || "Onsite",
              location: job.work_location,
              salary: job.stipend || "Gaji Tidak Ditampilkan",
              posted_at: "11 jam yang lalu", // Hardcoded untuk simulasi visual sesuai gambar
              is_hot: job.is_hot,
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
                name: "Alumni Magang 1",
                role: "Bekas Magang",
                rating: 5,
                date: "1 bulan lalu",
                avatar:
                  "https://ui-avatars.com/api/?name=Alumni+1&background=random",
                comment:
                  "Pengalaman yang sangat berharga magang di sini. Mentor sangat membantu.",
              },
            ],
          };
          setCompany(mappedCompany);
        } else {
          setCompany(null);
        }
      } catch (err) {
        console.error("Error fetching company details:", err);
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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-2">
          <div className="animate-spin w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full"></div>
          <p className="text-gray-500 text-sm">
            Memuat profil tempat magang...
          </p>
        </div>
      </div>
    );
  }

  if (!company)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">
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
    <div className="min-h-screen bg-gray-50/50 pb-20 font-sans">
      {/* --- HERO SECTION --- */}
      <div className="relative bg-white border-b border-gray-200">
        <div className="h-48 md:h-64 w-full overflow-hidden relative bg-gray-200">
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
            <div className="relative z-10 p-1 bg-white rounded-xl shadow-lg">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-white border border-gray-100 flex items-center justify-center">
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
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {company.name}
                    </h1>
                    {company.is_verified && (
                      <CheckCircle2
                        className="text-blue-500 fill-blue-500 text-white w-6 h-6"
                        strokeWidth={2}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 text-sm md:text-base">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" /> {company.type}
                    </span>
                    <span className="flex items-center gap-1 text-orange-500 font-medium">
                      <Star className="w-4 h-4 fill-orange-500" />{" "}
                      {company.rating} ({company.total_reviews} Ulasan)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-300 text-gray-600 hover:text-gray-900"
                    title="Bagikan"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleFavorite}
                    className={`border-gray-300 transition-all duration-300 ${
                      isFavorited
                        ? "bg-red-50 border-red-200 text-red-500"
                        : "text-gray-600 hover:text-red-500"
                    }`}
                    title={
                      isFavorited ? "Hapus dari Favorit" : "Tambah ke Favorit"
                    }
                  >
                    <Bookmark
                      className={`w-5 h-5 ${isFavorited ? "fill-red-500" : ""}`}
                    />
                  </Button>
                  <Button
                    onClick={handleOpenContact}
                    className="bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 text-white font-semibold shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Hubungi Kami
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto pb-4 md:pb-6 gap-6 md:gap-12 text-sm border-t border-gray-100 pt-4 scrollbar-hide">
            <a
              href={mainMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 whitespace-nowrap hover:text-orange-600 transition-colors cursor-pointer group"
            >
              <MapPin className="w-4 h-4 text-orange-500 group-hover:animate-bounce" />
              <span className="underline decoration-dotted underline-offset-4 decoration-gray-300 group-hover:decoration-orange-500">
                {company.address}
              </span>
            </a>
            <div className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
              <Globe className="w-4 h-4 text-blue-500" />
              <Link
                href={company.website}
                target="_blank"
                className="hover:text-blue-600 hover:underline"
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
              <TabsList className="bg-white border border-gray-200 p-1 w-full md:w-auto h-auto rounded-lg mb-6 flex flex-wrap">
                <TabsTrigger
                  value="about"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 rounded-md px-6 py-2"
                >
                  Tentang Kami
                </TabsTrigger>
                <TabsTrigger
                  value="jobs"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 rounded-md px-6 py-2"
                >
                  Lowongan
                  <Badge className="ml-2 bg-orange-500 hover:bg-orange-600 text-[10px] px-1.5 h-4">
                    {company.jobs.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 rounded-md px-6 py-2"
                >
                  Ulasan
                  <Badge className="ml-2 bg-gray-200 text-gray-700 hover:bg-gray-300 text-[10px] px-1.5 h-4">
                    {company.total_reviews}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              {/* TAB: ABOUT */}
              <TabsContent
                value="about"
                className="space-y-6 animate-in fade-in-50 duration-300"
              >
                <Card className="border-gray-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-800">
                      Deskripsi
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm md:prose-base text-gray-600 max-w-none whitespace-pre-line leading-relaxed">
                      {company.description}
                    </div>
                  </CardContent>
                </Card>

                {company.locations.length > 0 && (
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-xl text-gray-800 flex items-center gap-2">
                        Lokasi Kantor
                        <Badge
                          variant="outline"
                          className="font-normal text-xs"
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
                                ? "pb-4 border-b border-gray-100"
                                : ""
                            }`}
                          >
                            <div className="w-full md:w-48 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative group">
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
                                className="w-full h-full"
                              ></iframe>
                              <a
                                href={locationMapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-sm hover:bg-white transition-colors z-10"
                                title="Buka di Google Maps"
                              >
                                <ExternalLink className="w-3 h-3 text-gray-600" />
                              </a>
                            </div>

                            <div className="flex-1 space-y-2">
                              <h4 className="font-bold text-gray-800 text-base flex items-center justify-between">
                                {loc.name}
                                {index === 0 && (
                                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-0 text-[10px]">
                                    Utama
                                  </Badge>
                                )}
                              </h4>
                              <p className="text-sm text-gray-600 leading-relaxed">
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
                <Card className="border-gray-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-800">
                      Galeri Kegiatan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      {galleryImages.map((imgSrc, index) => (
                        <div
                          key={index}
                          className="aspect-video bg-gray-100 rounded-md overflow-hidden relative group cursor-pointer"
                          onClick={() => openLightbox(index)}
                        >
                          <img
                            src={imgSrc}
                            alt={`Gallery ${index}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ExternalLink className="w-6 h-6 text-white drop-shadow-md" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* TAB: JOBS (YANG DIPERBARUI SESUAI GAMBAR) */}
              <TabsContent
                value="jobs"
                className="space-y-4 animate-in fade-in-50 duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-800">
                    Lowongan Tersedia
                  </h3>
                </div>
                {company.jobs.length > 0 ? (
                  company.jobs.map((job) => (
                    <Card
                      key={job.id}
                      onClick={() => handleViewJob(job.id)}
                      className="group relative border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden"
                    >
                      {/* Left Accent Border (Optional, like Glints usually has) */}
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500 rounded-l-lg"></div>

                      <CardContent className="p-5 pl-7">
                        {/* Header: Category & Salary */}
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                            TECHNOLOGY
                          </span>
                          <span className="text-sm font-semibold text-gray-400">
                            {job.salary}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                          {job.title}
                        </h4>

                        {/* Badges Row */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {/* Premium Badge (Yellow) */}
                          <Badge className="bg-[#FFF8E1] hover:bg-[#FFF8E1] text-[#F59E0B] border border-[#F59E0B]/30 rounded-md font-medium text-xs px-2 py-0.5">
                            Premium
                          </Badge>

                          {/* Onsite Badge (Green) */}
                          <Badge className="bg-[#ECFDF5] hover:bg-[#ECFDF5] text-[#10B981] border border-[#10B981]/30 rounded-md font-medium text-xs px-2 py-0.5 flex items-center gap-1">
                            <BookIconWrapper /> {job.type}
                          </Badge>

                          {/* Skill Badges (Gray) */}
                          <Badge
                            variant="outline"
                            className="text-gray-500 bg-gray-50 border-gray-200 rounded-md font-normal text-xs"
                          >
                            REST API
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-gray-500 bg-gray-50 border-gray-200 rounded-md font-normal text-xs"
                          >
                            +4
                          </Badge>
                        </div>

                        {/* Company Info Row */}
                        {/* <div className="flex items-center gap-3 mb-6">
                          <Avatar className="h-10 w-10 rounded-lg border border-gray-100">
                            <AvatarImage src={company.logo_url} />
                            <AvatarFallback>CO</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-sm text-gray-900">
                                {company.name}
                              </span>
                              {company.is_verified && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-white" />
                              )}
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              {job.location}
                            </div>
                          </div>
                        </div> */}

                        <Separator className="bg-gray-100 mb-3" />

                        {/* Footer: Hot, Aktif, Time, Bookmark */}
                        <div className="flex items-center justify-end">
                          {/* <div className="flex items-center gap-3">
                            {job.is_hot && (
                              <Badge className="bg-red-50 text-red-500 hover:bg-red-50 border-0 rounded-sm font-bold text-[10px] px-1.5">
                                HOT
                              </Badge>
                            )}
                            <Badge className="bg-green-50 text-green-700 hover:bg-green-50 border border-green-200 rounded-md font-semibold text-[11px] px-2 py-0.5 flex items-center gap-1">
                              <Zap className="w-3 h-3 fill-green-700" /> Aktif
                              Merekrut
                            </Badge>
                          </div> */}
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-gray-400 font-medium">
                              {job.posted_at}
                            </span>
                            <Bookmark className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
                    <p className="text-gray-500">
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
                <Card className="bg-orange-50 border-orange-100">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                      <h3 className="text-lg font-bold text-gray-800">
                        Rating
                      </h3>
                      <p className="text-sm text-gray-600">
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
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 mt-1">
                          {company.total_reviews} Ulasan
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200 shadow-sm border-l-4 border-l-orange-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <PenLine className="w-5 h-5 text-gray-500" /> Tulis
                      Pengalaman Magang Kamu
                    </CardTitle>
                    <CardDescription>
                      Bagikan pengalamanmu agar membantu siswa lain.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-xs font-semibold text-gray-600">
                          Beri Rating
                        </Label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-8 h-8 cursor-pointer transition-colors duration-200 ${
                                star <= (hoverRating || reviewForm.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-200"
                              }`}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              onClick={() => handleRate(star)}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="comment" className="text-xs">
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
                          className="bg-gray-50 min-h-[100px]"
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

                <Separator className="my-6" />

                <div className="space-y-4">
                  <h3 className="font-bold text-gray-800">Ulasan Terbaru</h3>
                  {company.reviews.map((review) => (
                    <Card
                      key={review.id}
                      className="border-gray-100 shadow-sm transition-all hover:bg-gray-50/50"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10 border border-gray-100">
                              <AvatarImage src={review.avatar} />
                              <AvatarFallback>
                                {review.name.substring(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-bold text-sm text-gray-900">
                                {review.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {review.role}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs text-gray-400">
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
                                  : "text-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          "{review.comment}"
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
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-orange-500" /> Riwayat
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-4 grid grid-cols-3 gap-3">
                {/* Pengajuan */}
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-xl font-bold text-blue-600">
                    {company.internship_stats.total_submissions}
                  </div>
                  <div className="text-[10px] text-blue-700 uppercase font-medium">
                    Pengajuan
                  </div>
                </div>

                {/* Sedang Magang */}
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-600">
                    {company.internship_stats.active_interns}
                  </div>
                  <div className="text-[10px] text-green-700 uppercase font-medium">
                    Magang
                  </div>
                </div>

                {/* Alumni */}
                <div className="text-center p-3 bg-gray-100 rounded-lg">
                  <div className="text-xl font-bold text-gray-800">
                    {company.internship_stats.total_alumni}
                  </div>
                  <div className="text-[10px] text-gray-600 uppercase font-medium">
                    Alumni
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <CardTitle className="text-sm font-bold text-gray-800">
                  Kebijakan
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Sistem Kerja</p>
                    <p className="text-sm font-medium text-gray-800">
                      {company.intern_policy.work_system}
                    </p>
                  </div>
                </div>
                {/* Sisanya kebijakan lainnya... */}
                <div className="flex items-start gap-3">
                  <div className="bg-purple-50 p-2 rounded-lg text-purple-600">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Jam Kerja</p>
                    <p className="text-sm font-medium text-gray-800">
                      {company.intern_policy.work_hours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-pink-50 p-2 rounded-lg text-pink-600">
                    <Shirt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Dress Code</p>
                    <p className="text-sm font-medium text-gray-800">
                      {company.intern_policy.dress_code}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-50 p-2 rounded-lg text-amber-600">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Sertifikat</p>
                    <p className="text-sm font-medium text-gray-800">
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
          <div className="absolute top-4 right-4 z-50">
            <button
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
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
                src={galleryImages[lightboxIndex]}
                alt={`View ${lightboxIndex}`}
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
            {galleryImages.map((img, idx) => (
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
                  src={img}
                  alt={`Thumb ${idx}`}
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
        <DialogContent className="sm:max-w-[500px] bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-orange-500" />
              Hubungi {company.name}
            </DialogTitle>
            <DialogDescription>
              Kirimkan pertanyaan atau pesan Anda kepada pihak perusahaan.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSendMessage} className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="subject">Subjek</Label>
              <Input
                id="subject"
                placeholder="Contoh: Pertanyaan Magang Frontend"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="message">Pesan</Label>
              <Textarea
                id="message"
                placeholder="Tulis pesan Anda di sini..."
                className="min-h-[120px]"
                required
              />
            </div>
            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsContactDialogOpen(false)}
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

// Komponen Kecil untuk Icon Buku (Opsional)
function BookIconWrapper() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}
