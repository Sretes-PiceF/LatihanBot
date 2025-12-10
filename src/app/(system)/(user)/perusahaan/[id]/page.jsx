"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Globe,
  Mail,
  Phone,
  CheckCircle2,
  Briefcase,
  Users,
  Building2,
  ArrowUpRight,
  Clock,
  Calendar,
  Share2,
  MoreHorizontal,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CompanyDetailPage({ params }) {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // MOCK DATA FETCHING
  useEffect(() => {
    // Simulasi fetch data berdasarkan ID
    const fetchData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800)); // Fake delay

      // Data Mockup: Profil Perusahaan Glints
      setCompany({
        id: "1",
        name: "Glints",
        type: "Teknologi & Rekrutmen",
        description:
          "Glints adalah platform pengembangan karir dan rekrutmen terkemuka di Asia Tenggara. Misi kami adalah membantu 120 juta profesional di Asia Tenggara untuk mengembangkan karir mereka dan membantu organisasi menemukan talenta terbaik yang tepat.\n\nKami menyediakan ekosistem talenta yang komprehensif, mulai dari job marketplace, pengembangan keterampilan melalui Glints Academy, hingga solusi rekrutmen terkelola untuk perusahaan (Glints Recruitment). Saat ini kami beroperasi di Indonesia, Singapura, Vietnam, Malaysia, dan Taiwan.",
        logo_url: "/images/glints.png", // Pastikan file ini ada di folder public/images
        banner_url:
          "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2301&auto=format&fit=crop", // Gambar suasana kantor modern
        address:
          "Menara Standard Chartered, Jl. Prof. Dr. Satrio No.164, Jakarta Selatan",
        website: "https://glints.com/id",
        email: "hello@glints.com",
        phone: "+62 21-5082-0000",
        is_verified: true,
        founded_year: "2013",
        company_size: "501-1000 Karyawan",
        socials: {
          linkedin: "https://www.linkedin.com/company/glints",
          instagram: "https://www.instagram.com/glintsid",
        },
        members: [
          {
            id: 1,
            name: "Oswald Yeo",
            role: "Co-Founder & CEO",
            avatar:
              "https://ui-avatars.com/api/?name=Oswald+Yeo&background=random",
          },
          {
            id: 2,
            name: "Seah Ying Cong",
            role: "Co-Founder & CTO",
            avatar:
              "https://ui-avatars.com/api/?name=Seah+Ying+Cong&background=random",
          },
          {
            id: 3,
            name: "Puput Hidayat",
            role: "Country Manager Indonesia",
            avatar:
              "https://ui-avatars.com/api/?name=Puput+Hidayat&background=random",
          },
          {
            id: 4,
            name: "Steve Sutanto",
            role: "VP of Operations",
            avatar:
              "https://ui-avatars.com/api/?name=Steve+Sutanto&background=random",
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
            id: 102,
            title: "Business Development Associate",
            type: "Full Time",
            location: "Batam",
            salary: "Kompetitif",
            posted_at: "1 hari yang lalu",
            is_hot: false,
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

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 font-sans">
      {/* --- HERO SECTION --- */}
      <div className="relative bg-white border-b border-gray-200">
        {/* Banner Image */}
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
            {/* Logo */}
            <div className="relative z-10 p-1 bg-white rounded-xl shadow-lg">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-white border border-gray-100 flex items-center justify-center">
                <img
                  src={company.logo_url}
                  alt={company.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>

            {/* Info Header */}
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
                  <p className="text-gray-500 text-base flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> {company.type}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="gap-2 border-gray-300">
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                  <Button className="bg-gradient-to-r from-orange-500 to-amber-400 hover:opacity-90 border-0 text-white font-semibold px-6">
                    Ikuti Perusahaan
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Bar (Scrollable on mobile) */}
          <div className="flex overflow-x-auto pb-4 md:pb-6 gap-6 md:gap-12 text-sm border-t border-gray-100 pt-4 scrollbar-hide">
            <div className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
              <MapPin className="w-4 h-4 text-orange-500" />
              <span>{company.address}</span>
            </div>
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
            <div className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
              <Users className="w-4 h-4 text-green-600" />
              <span>{company.company_size}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-purple-500" />
              <span>Sejak {company.founded_year}</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN (2/3) */}
          <div className="lg:col-span-2 space-y-8">
            {/* TABS NAVIGATION */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="bg-white border border-gray-200 p-1 w-full md:w-auto h-auto rounded-lg mb-6">
                <TabsTrigger
                  value="about"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 data-[state=active]:shadow-none rounded-md px-6 py-2"
                >
                  Tentang Kami
                </TabsTrigger>
                <TabsTrigger
                  value="jobs"
                  className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 data-[state=active]:shadow-none rounded-md px-6 py-2"
                >
                  Lowongan Pekerjaan{" "}
                  <Badge className="ml-2 bg-orange-500 hover:bg-orange-600 text-white text-[10px] px-1.5 h-4">
                    {company.jobs.length}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              {/* TAB CONTENT: ABOUT */}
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

                {/* Gallery / Photos (Optional Placeholder) */}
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

              {/* TAB CONTENT: JOBS */}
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
                    className="group relative border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer"
                  >
                    {/* Orange Side Line */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    <CardContent className="p-5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-lg text-gray-800 group-hover:text-orange-600 transition-colors">
                            {job.title}
                          </h4>
                          {job.is_hot && (
                            <Badge className="bg-red-100 text-red-600 hover:bg-red-200 border-0 text-[10px] px-2">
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
                        <Button className="bg-white border border-orange-500 text-orange-600 hover:bg-orange-50 font-medium text-sm h-9">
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
            </Tabs>
          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Card */}
            <Card className="border-gray-200 shadow-sm sticky top-4">
              <CardHeader className="pb-3 border-b border-gray-100">
                <CardTitle className="text-base font-bold text-gray-800">
                  Kontak & Informasi
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                {/* Map Placeholder */}
                <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 mb-4 text-gray-400 text-xs">
                  <MapPin className="w-4 h-4 mr-1" /> Lokasi Peta
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 font-medium">Email</p>
                      <a
                        href={`mailto:${company.email}`}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        {company.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 font-medium">
                        Telepon
                      </p>
                      <p className="text-sm text-gray-700">{company.phone}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="text-xs text-gray-400 font-medium mb-3">
                    Anggota Organisasi
                  </p>
                  <div className="space-y-3">
                    {company.members.map((member) => (
                      <div key={member.id} className="flex items-center gap-3">
                        <Avatar className="w-9 h-9 border border-gray-200">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>
                            {member.name.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {member.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {member.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full mt-3 text-xs text-gray-500 h-8"
                  >
                    Lihat Semua Anggota{" "}
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Additional Widget (e.g. Benefits) */}
            <Card className="bg-gradient-to-br from-orange-50 to-white border-orange-100">
              <CardContent className="p-5">
                <h4 className="font-bold text-gray-800 text-sm mb-2">
                  Mengapa bergabung dengan kami?
                </h4>
                <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4">
                  <li>Lingkungan kerja kolaboratif</li>
                  <li>Proyek skala internasional</li>
                  <li>Asuransi kesehatan & bonus</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
