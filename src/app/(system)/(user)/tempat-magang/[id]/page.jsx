"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // IMPORT ROUTER
import {
  MapPin,
  Globe,
  CheckCircle2,
  Briefcase,
  Users,
  Building2,
  Calendar,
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
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function CompanyDetailPage({ params }) {
  const router = useRouter(); // INISIALISASI ROUTER
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // STATE INTERAKSI
  const [isFollowing, setIsFollowing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    role: "",
    comment: "",
    rating: 0,
  });

  // --- LOGIKA AUTENTIKASI ---
  const checkAuth = () => {
    // Cek apakah ada data user di localStorage
    const user = localStorage.getItem("user");

    if (!user) {
      // Jika tidak ada, redirect ke halaman login
      // Opsional: Anda bisa mengirim parameter returnUrl agar user kembali ke sini setelah login
      // router.push(`/login?returnUrl=/company/${params.id}`);
      router.push("/signin");
      return false;
    }
    return true;
  };

  // HANDLER: FOLLOW PERUSAHAAN
  const handleFollow = () => {
    if (!checkAuth()) return;

    // Logika Follow (Mock)
    setIsFollowing(!isFollowing);
  };

  // HANDLER: LAMAR PEKERJAAN
  const handleApply = (jobTitle) => {
    if (!checkAuth()) return;

    // Logika Melamar (Mock)
    alert(`Berhasil melamar untuk posisi: ${jobTitle}`);
  };

  // HANDLER: KIRIM PESAN (SIDEBAR)
  const handleSendMessage = () => {
    if (!checkAuth()) return;

    // Logika Kirim Pesan (Mock)
    alert("Pesan berhasil dikirim ke perusahaan!");
  };

  // HANDLER: SUBMIT REVIEW
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    // CEK AUTH SEBELUM PROSES
    if (!checkAuth()) return;

    if (reviewForm.rating === 0) {
      alert("Mohon berikan rating bintang terlebih dahulu.");
      return;
    }

    setIsSubmitting(true);

    // Simulasi delay server
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Ambil nama dari localStorage user (opsional, jika ingin otomatis)
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    const newReview = {
      id: Date.now(),
      // Gunakan nama dari form atau nama user login
      name: reviewForm.name || storedUser.name || "Pengguna",
      role: reviewForm.role || "Magang",
      rating: reviewForm.rating,
      date: "Baru saja",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        reviewForm.name || storedUser.name || "A"
      )}&background=random`,
      comment: reviewForm.comment,
    };

    // Update State Company
    setCompany((prev) => {
      const updatedReviews = [newReview, ...prev.reviews];
      const newTotalReviews = prev.total_reviews + 1;

      // Hitung rata-rata rating baru
      const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
      const newAvgRating = (totalRating / newTotalReviews).toFixed(1);

      return {
        ...prev,
        reviews: updatedReviews,
        total_reviews: newTotalReviews,
        rating: newAvgRating,
      };
    });

    // Reset Form
    setReviewForm({ name: "", role: "", comment: "", rating: 0 });
    setHoverRating(0);
    setIsSubmitting(false);
  };

  // MOCK DATA FETCHING
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      setCompany({
        id: "1",
        name: "Glints",
        type: "Teknologi & Rekrutmen",
        description:
          "Glints adalah platform pengembangan karir dan rekrutmen terkemuka di Asia Tenggara. Misi kami adalah membantu 120 juta profesional di Asia Tenggara untuk mengembangkan karir mereka dan membantu organisasi menemukan talenta terbaik yang tepat.\n\nKami menyediakan ekosistem talenta yang komprehensif, mulai dari job marketplace, pengembangan keterampilan melalui Glints Academy, hingga solusi rekrutmen terkelola untuk perusahaan (Glints Recruitment).",
        logo_url: "/images/glints.png",
        banner_url:
          "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2301&auto=format&fit=crop",
        address:
          "Menara Standard Chartered, Jl. Prof. Dr. Satrio No.164, Jakarta Selatan",
        website: "https://glints.com/id",
        is_verified: true,
        founded_year: "2013",
        company_size: "501-1000 Karyawan",
        locations: [
          {
            id: 1,
            name: "Kantor Pusat (HQ)",
            address:
              "Menara Standard Chartered Lt. 16, Jl. Prof. Dr. Satrio No.164, Jakarta Selatan, DKI Jakarta",
            map_image:
              "https://assets.website-files.com/5e832e12eb7ca02ee9064d42/5f7db426b676b95755fb2844_Google-Maps-Platform.jpg",
          },
          {
            id: 2,
            name: "Glints Academy Bandung",
            address: "Jl. Dago No. 12, Coblong, Bandung, Jawa Barat",
            map_image:
              "https://assets.website-files.com/5e832e12eb7ca02ee9064d42/5f7db426b676b95755fb2844_Google-Maps-Platform.jpg",
          },
          {
            id: 3,
            name: "Hub Surabaya",
            address:
              "Spazio Tower, Jl. Mayjend Yono Soewoyo, Surabaya, Jawa Timur",
            map_image:
              "https://assets.website-files.com/5e832e12eb7ca02ee9064d42/5f7db426b676b95755fb2844_Google-Maps-Platform.jpg",
          },
        ],
        internship_stats: {
          total_alumni: 450,
          active_interns: 24,
          hiring_rate: "85%",
          avg_duration: "3 - 6 Bulan",
        },
        rating: 4.8,
        total_reviews: 128,
        reviews: [
          {
            id: 1,
            name: "Andi Pratama",
            role: "Magang Frontend Dev",
            rating: 5,
            date: "2 minggu lalu",
            avatar:
              "https://ui-avatars.com/api/?name=Andi+Pratama&background=random",
            comment:
              "Lingkungan kerjanya sangat suportif untuk pemula. Mentor selalu siap membantu dan tech stack yang digunakan sangat modern.",
          },
          {
            id: 2,
            name: "Siti Rahma",
            role: "Magang HR",
            rating: 4,
            date: "1 bulan lalu",
            avatar:
              "https://ui-avatars.com/api/?name=Siti+Rahma&background=random",
            comment:
              "Budaya kerjanya asik, fast-paced tapi menyenangkan. Hanya saja uang sakunya standar.",
          },
          {
            id: 3,
            name: "Budi Santoso",
            role: "Magang Data Analyst",
            rating: 5,
            date: "3 bulan lalu",
            avatar:
              "https://ui-avatars.com/api/?name=Budi+Santoso&background=random",
            comment:
              "Sangat direkomendasikan! Banyak ilmu baru dan kesempatan untuk handle real project.",
          },
        ],
        jobs: [
          {
            id: 101,
            title: "Senior Backend Engineer (GoLang)",
            type: "Full Time",
            location: "Jakarta Selatan (Hybrid)",
            salary: "Kompetitif",
            posted_at: "Baru saja",
            is_hot: true,
          },
          {
            id: 103,
            title: "Talent Acquisition Intern",
            type: "Magang",
            location: "Remote",
            salary: "Uang Saku",
            posted_at: "3 hari yang lalu",
            is_hot: true,
          },
        ],
        intern_policy: {
          work_system: "Hybrid (3 Hari WFO)",
          work_hours: "Fleksibel (8 Jam/hari)",
          dress_code: "Casual / Bebas Rapi",
          certificate: "Ya, Sertifikat Industri",
          min_duration: "3 - 6 Bulan",
        },
      });
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-2">
          <div className="animate-spin w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full"></div>
          <p className="text-gray-500 text-sm">Memuat profil perusahaan...</p>
        </div>
      </div>
    );
  }

  if (!company) return <div>Data tidak ditemukan</div>;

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

                <div className="flex gap-3">
                  <Button variant="outline" className="gap-2 border-gray-300">
                    <Share2 className="w-4 h-4" /> Share
                  </Button>

                  {/* TOMBOL FOLLOW dengan AUTH CHECK */}
                  <Button
                    onClick={handleFollow}
                    className={`border-0 text-white font-semibold px-6 transition-all duration-300 ${
                      isFollowing
                        ? "bg-gray-500 hover:bg-gray-600"
                        : "bg-gradient-to-r from-orange-500 to-amber-400 hover:opacity-90"
                    }`}
                  >
                    {isFollowing ? "Mengikuti" : "Ikuti Perusahaan"}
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
          {/* LEFT COLUMN (2/3) */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="about" className="w-full">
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
                  Lowongan{" "}
                  <Badge className="ml-2 bg-orange-500 hover:bg-orange-600 text-[10px] px-1.5 h-4">
                    {company.jobs.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 rounded-md px-6 py-2"
                >
                  Ulasan Magang{" "}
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
                      Deskripsi Perusahaan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm md:prose-base text-gray-600 max-w-none whitespace-pre-line leading-relaxed">
                      {company.description}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-800 flex items-center gap-2">
                      Lokasi Kantor
                      <Badge variant="outline" className="font-normal text-xs">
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
                          <div className="w-full md:w-48 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative group cursor-pointer">
                            <img
                              src={loc.map_image}
                              alt="Map Preview"
                              className="w-full h-full object-cover"
                            />
                            <a
                              href={locationMapLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="absolute inset-0 bg-black/10 group-hover:bg-black/20 flex items-center justify-center transition-all"
                            >
                              <MapPin className="text-red-500 w-8 h-8 drop-shadow-md group-hover:scale-110 transition-transform" />
                            </a>
                          </div>

                          <div className="flex-1 space-y-2">
                            <h4 className="font-bold text-gray-800 text-base flex items-center justify-between">
                              {loc.name}
                              {index === 0 && (
                                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-0 text-[10px]">
                                  HQ
                                </Badge>
                              )}
                            </h4>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {loc.address}
                            </p>
                            <Button
                              asChild
                              variant="outline"
                              size="sm"
                              className="text-orange-600 border-orange-200 hover:bg-orange-50 h-8 text-xs mt-2"
                            >
                              <a
                                href={locationMapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="w-3 h-3 mr-2" />
                                Lihat di Google Maps
                              </a>
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <Card className="border-gray-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-800">
                      Galeri Kegiatan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="aspect-video bg-gray-100 rounded-md overflow-hidden relative group cursor-pointer"
                        >
                          <img
                            src={`https://picsum.photos/400/300?random=${i}`}
                            alt="Gallery"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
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
                  <h3 className="font-bold text-lg text-gray-800">
                    Lowongan Tersedia
                  </h3>
                </div>
                {company.jobs.map((job) => (
                  <Card
                    key={job.id}
                    // Klik card juga bisa ditrigger authnya jika mau, tapi disini kita fokus tombol lamar
                    className="group relative border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <CardContent className="p-5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-lg text-gray-800 group-hover:text-orange-600 transition-colors">
                            {job.title}
                          </h4>
                          {job.is_hot && (
                            <Badge className="bg-red-100 text-red-600 border-0 text-[10px] px-2">
                              HOT
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-500 mt-2">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" /> {job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {job.location}
                          </span>
                          <span className="flex items-center gap-1 text-green-600 font-medium">
                            Rp {job.salary}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 min-w-max">
                        {/* TOMBOL LAMAR DENGAN AUTH CHECK */}
                        <Button
                          onClick={() => handleApply(job.title)}
                          className="bg-white border border-orange-500 text-orange-600 hover:bg-orange-50 font-medium text-sm h-9"
                        >
                          Lamar Sekarang
                        </Button>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {job.posted_at}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* TAB: REVIEWS */}
              <TabsContent
                value="reviews"
                className="space-y-6 animate-in fade-in-50 duration-300"
              >
                {/* 1. Rating Summary */}
                <Card className="bg-orange-50 border-orange-100">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                      <h3 className="text-lg font-bold text-gray-800">
                        Rating Tempat Magang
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

                {/* 2. Form Tulis Ulasan (AUTH CHECKED DI ONSUBMIT) */}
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
                      {/* Rating Selection */}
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
                              onClick={() =>
                                setReviewForm({ ...reviewForm, rating: star })
                              }
                            />
                          ))}
                        </div>
                        {reviewForm.rating > 0 && (
                          <span className="text-xs text-orange-600 font-medium animate-in fade-in">
                            {reviewForm.rating === 5
                              ? "Luar Biasa!"
                              : reviewForm.rating === 4
                              ? "Sangat Bagus"
                              : reviewForm.rating === 3
                              ? "Cukup Bagus"
                              : reviewForm.rating === 2
                              ? "Kurang"
                              : "Sangat Kurang"}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="name" className="text-xs">
                            Nama (Opsional)
                          </Label>
                          <Input
                            id="name"
                            placeholder="Contoh: Budi Santoso"
                            value={reviewForm.name}
                            onChange={(e) =>
                              setReviewForm({
                                ...reviewForm,
                                name: e.target.value,
                              })
                            }
                            className="bg-gray-50"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="role" className="text-xs">
                            Posisi Magang
                          </Label>
                          <Input
                            id="role"
                            placeholder="Contoh: Frontend Engineer"
                            value={reviewForm.role}
                            onChange={(e) =>
                              setReviewForm({
                                ...reviewForm,
                                role: e.target.value,
                              })
                            }
                            className="bg-gray-50"
                          />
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

                {/* 3. Reviews List */}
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

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-orange-500" /> Riwayat Magang
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 grid grid-cols-2 gap-4">
                <div className="text-center p-2 bg-gray-50 rounded-lg">
                  <div className="text-xl font-bold text-gray-800">
                    {company.internship_stats.total_alumni}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase font-medium">
                    Total Alumni
                  </div>
                </div>
                <div className="text-center p-2 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-600">
                    {company.internship_stats.active_interns}
                  </div>
                  <div className="text-[10px] text-green-700 uppercase font-medium">
                    Sedang Magang
                  </div>
                </div>
                <div className="text-center p-2 bg-blue-50 rounded-lg col-span-2 flex items-center justify-between px-4">
                  <div className="text-left">
                    <div className="text-lg font-bold text-blue-600">
                      {company.internship_stats.hiring_rate}
                    </div>
                    <div className="text-[10px] text-blue-700 uppercase font-medium">
                      Direkrut Full-time
                    </div>
                  </div>
                  <UserCheck className="w-8 h-8 text-blue-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <CardTitle className="text-sm font-bold text-gray-800">
                  Kebijakan Magang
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

            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100 bg-gray-50/50">
                <CardTitle className="text-sm font-bold text-gray-800">
                  Hubungi Perusahaan
                </CardTitle>
                <CardDescription className="text-xs">
                  Kirim pesan untuk pertanyaan magang.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="subject" className="text-xs text-gray-600">
                    Subjek
                  </Label>
                  <Input
                    id="subject"
                    placeholder="Misal: Pertanyaan Magang Frontend"
                    className="h-8 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="message" className="text-xs text-gray-600">
                    Pesan
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tulis pesan Anda..."
                    className="text-sm min-h-[80px]"
                  />
                </div>
                {/* TOMBOL KIRIM PESAN DENGAN AUTH CHECK */}
                <Button
                  onClick={handleSendMessage}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-9 text-xs"
                >
                  <Send className="w-3 h-3 mr-2" /> Kirim Pesan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
