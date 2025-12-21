import React from "react";
import Link from "next/link"; // 1. Import Link
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ==========================================
// 1. DATA DUMMY
// ==========================================
const BLOG_DATA = [
  {
    id: 1,
    title: "Menguasai Arsitektur Microservices dengan Golang",
    excerpt:
      "Panduan mendalam memecah monolit menjadi layanan mikro yang scalable dan efisien.",
    category: "Engineering",
    author: "Rian Dev",
    role: "Backend Lead",
    date: "12 Okt 2025",
    readTime: "8 min",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: 2,
    title: "Psikologi Warna dalam UI Design Modern",
    excerpt:
      "Bagaimana warna orange dan gelap mempengaruhi keputusan pengguna dalam aplikasi fintech.",
    category: "Design",
    author: "Sarah UX",
    role: "Product Designer",
    date: "10 Okt 2025",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: 3,
    title: "Masa Depan AI: Generative Models di 2026",
    excerpt:
      "Analisis tren kecerdasan buatan dan dampaknya terhadap industri kreatif global.",
    category: "Technology",
    author: "Budi AI",
    role: "Data Scientist",
    date: "08 Okt 2025",
    readTime: "10 min",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=3",
  },
  {
    id: 4,
    title: "Strategi SEO untuk Startup Tahap Awal",
    excerpt:
      "Cara mendapatkan trafik organik tanpa membakar budget marketing yang besar di tahun pertama.",
    category: "Marketing",
    author: "Diana Growth",
    role: "CMO",
    date: "05 Okt 2025",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=4",
  },
  {
    id: 5,
    title: "React Server Components: Wajib Tahu",
    excerpt:
      "Mengupas tuntas kelebihan dan kekurangan RSC untuk performa aplikasi web yang maksimal.",
    category: "Development",
    author: "Eko Frontend",
    role: "Senior Dev",
    date: "03 Okt 2025",
    readTime: "12 min",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=5",
  },
  {
    id: 6,
    title: "Manajemen Tim Remote yang Efektif",
    excerpt:
      "Tips membangun budaya kerja yang solid meskipun tim tersebar di berbagai zona waktu.",
    category: "Leadership",
    author: "Fani HR",
    role: "People Ops",
    date: "01 Okt 2025",
    readTime: "7 min",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=6",
  },
  {
    id: 7,
    title: "Cybersecurity: Zero Trust Architecture",
    excerpt:
      "Mengapa model keamanan tradisional sudah usang dan bagaimana menerapkan Zero Trust.",
    category: "Security",
    author: "Guntur Sec",
    role: "Security Analyst",
    date: "28 Sep 2025",
    readTime: "9 min",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=7",
  },
  {
    id: 8,
    title: "Membangun Brand Identity yang Kuat",
    excerpt:
      "Studi kasus rebranding perusahaan teknologi besar dan pelajaran yang bisa diambil.",
    category: "Branding",
    author: "Hana Brand",
    role: "Art Director",
    date: "25 Sep 2025",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=8",
  },
  {
    id: 9,
    title: "Internet of Things di Smart City",
    excerpt:
      "Penerapan sensor IoT untuk tata kota yang lebih baik di Jakarta dan Surabaya.",
    category: "IoT",
    author: "Indra Tech",
    role: "IoT Engineer",
    date: "22 Sep 2025",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
    authorAvatar: "https://i.pravatar.cc/150?u=9",
  },
];

// ==========================================
// 2. MAIN COMPONENT (WITH DARK MODE)
// ==========================================
export default function BlogList() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-[1600px] mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Insight & <span className="text-orange-500">Stories</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
            Kumpulan artikel terbaru seputar teknologi, desain, dan bisnis.
            Dikurasi untuk profesional masa depan.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {BLOG_DATA.map((post) => (
            // 2. Wrap Card dengan Link
            // Class 'group' dipindahkan ke Link agar efek hover tetap jalan
            <Link
              href={`/blog/${post.id}`}
              key={post.id}
              className="group block h-full"
            >
              <Card
                className="flex flex-col h-full border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 
                  group-hover:border-orange-200 dark:group-hover:border-orange-500/50 
                  group-hover:shadow-xl group-hover:shadow-orange-500/10 dark:group-hover:shadow-orange-900/20 
                  transition-all duration-300 overflow-hidden"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute top-4 left-4 z-10">
                    <Badge className="bg-slate-900/80 dark:bg-black/60 hover:bg-orange-500 text-white backdrop-blur-sm border-none transition-colors">
                      {post.category}
                    </Badge>
                  </div>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content Header */}
                <CardHeader className="pt-5 pb-2 px-5">
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-orange-500" />
                      <span className="text-orange-600 dark:text-orange-400 font-medium">
                        {post.readTime} read
                      </span>
                    </div>
                  </div>

                  {/* 3. Menghapus <a> di dalam <h3> karena sudah dibungkus Link */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </CardHeader>

                {/* Content Body */}
                <CardContent className="px-5 py-2 flex-grow">
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </CardContent>

                {/* Content Footer (Author) */}
                <CardFooter className="px-5 pb-5 pt-4 mt-auto border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 border border-slate-200 dark:border-slate-700">
                      <AvatarImage src={post.authorAvatar} />
                      <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                        {post.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                        {post.author}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-500">
                        {post.role}
                      </p>
                    </div>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="rounded-full text-slate-400 dark:text-slate-500 group-hover:text-orange-500 group-hover:bg-orange-50 dark:group-hover:bg-orange-900/30"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-16 flex justify-center">
          <Button
            size="lg"
            className="bg-slate-900 text-white hover:bg-orange-600 dark:bg-slate-800 dark:hover:bg-orange-600 px-8 rounded-full transition-all"
          >
            Muat Lebih Banyak
          </Button>
        </div>
      </div>
    </div>
  );
}
