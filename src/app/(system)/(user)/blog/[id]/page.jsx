import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Bookmark,
  Twitter,
  Linkedin,
  Facebook,
  MoreHorizontal,
  ThumbsUp,
  MessageSquare,
} from "lucide-react";

// --- UI COMPONENTS ---
// Pastikan path import sesuai struktur project Anda
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

// ==========================================
// 1. DATA DUMMY (DETAIL & RELATED)
// ==========================================
const GET_BLOG_DETAIL = (id) => {
  // Simulasi data detail artikel berdasarkan ID
  return {
    id: id,
    title: "Menguasai Arsitektur Microservices dengan Golang",
    subtitle:
      "Panduan komprehensif untuk memecah aplikasi monolitik menjadi layanan mikro yang scalable, maintainable, dan high-performance menggunakan Go.",
    category: "Engineering",
    author: {
      name: "Rian Dev",
      role: "Backend Lead at TechCorp",
      avatar: "https://i.pravatar.cc/150?u=1",
      bio: "Software Engineer dengan 10+ tahun pengalaman di distributed systems. Suka kopi hitam dan clean code.",
    },
    date: "12 Okt 2025",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    tags: ["Golang", "Microservices", "Backend", "System Design", "Docker"],
    stats: {
      likes: 1240,
      comments: 45,
    },
  };
};

const RELATED_POSTS = [
  {
    id: 2,
    title: "Optimasi Query PostgreSQL untuk High Traffic",
    date: "15 Okt 2025",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Docker vs Podman: Mana yang Lebih Aman?",
    date: "18 Okt 2025",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=400&auto=format&fit=crop",
  },
];

// ==========================================
// 2. MAIN PAGE COMPONENT
// ==========================================
export default async function BlogDetailPage({ params }) {
  // Handle Params for Next.js 15 (Async params)
  const { id } = await params;
  const post = GET_BLOG_DETAIL(id);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans transition-colors duration-300 pb-20">
      {/* --- NAVIGATION BAR (Simplified) --- */}
      <div className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/blog"
            className="flex items-center text-sm font-medium text-slate-600 hover:text-orange-600 dark:text-slate-400 dark:hover:text-orange-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Blog
          </Link>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="dark:text-slate-400 hover:text-orange-600"
            >
              <Bookmark className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="dark:text-slate-400 hover:text-orange-600"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* ================= LEFT CONTENT (ARTICLE) ================= */}
          <article className="lg:col-span-8">
            {/* Header Section */}
            <div className="mb-8">
              <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 border-none mb-4 px-3 py-1 text-sm">
                {post.category}
              </Badge>

              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
                {post.title}
              </h1>

              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {post.subtitle}
              </p>

              {/* Author Meta (Mobile & Desktop) */}
              <div className="flex items-center justify-between border-y border-slate-100 dark:border-slate-800 py-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-slate-200 dark:border-slate-700">
                    <AvatarImage src={post.author.avatar} />
                    <AvatarFallback>RD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {post.author.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="flex items-center text-orange-600 dark:text-orange-400">
                        <Clock className="w-3 h-3 mr-1" /> {post.readTime}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Share (Desktop only) */}
                <div className="hidden sm:flex gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 rounded-full border-slate-200 dark:border-slate-800 text-slate-500 hover:text-[#1DA1F2] dark:hover:bg-slate-800"
                  >
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 rounded-full border-slate-200 dark:border-slate-800 text-slate-500 hover:text-[#0A66C2] dark:hover:bg-slate-800"
                  >
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 rounded-full border-slate-200 dark:border-slate-800 text-slate-500 hover:text-[#1877F2] dark:hover:bg-slate-800"
                  >
                    <Facebook className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl mb-10 shadow-lg dark:shadow-none bg-slate-100 dark:bg-slate-800">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Body (Simulated Rich Text with Typography Plugin classes) */}
            {/* Note: Pastikan @tailwindcss/typography terinstall untuk class 'prose' bekerja optimal */}
            <div className="prose prose-lg md:prose-xl prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
              <p className="mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-orange-600 first-letter:mr-1 first-letter:float-left">
                Microservices telah menjadi standar industri untuk membangun
                aplikasi skala besar. Namun, transisi dari monolit ke
                microservices bukanlah perjalanan yang mudah. Banyak tim gagal
                karena over-engineering atau salah memilih tools.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">
                Mengapa Golang?
              </h2>
              <p className="mb-4">
                Go (Golang) didesain oleh Google untuk menangani skalabilitas.
                Sifatnya yang <em>statistically typed</em> namun mudah dibaca
                menjadikannya kandidat sempurna untuk layanan mikro.
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-orange-500">
                <li>
                  <strong>Concurrency:</strong> Goroutines sangat ringan
                  dibandingkan thread OS.
                </li>
                <li>
                  <strong>Performance:</strong> Mendekati C++ namun dengan
                  produktivitas seperti Python.
                </li>
                <li>
                  <strong>Simplicity:</strong> Kode yang mudah dibaca dan
                  dimaintain tim besar.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">
                Struktur Project
              </h2>
              <p className="mb-4">
                Salah satu arsitektur populer di Go adalah{" "}
                <strong>Clean Architecture</strong>. Berikut contoh struktur
                foldernya:
              </p>

              {/* Code Block Simulation */}
              <div className="bg-slate-900 rounded-lg p-4 mb-8 overflow-x-auto border border-slate-800 shadow-inner">
                <pre className="text-sm font-mono text-blue-100">
                  {`├── cmd
│   └── main.go
├── internal
│   ├── core
│   │   ├── domain
│   │   └── ports
│   ├── handlers
│   └── repositories
├── pkg
│   └── logger
└── go.mod`}
                </pre>
              </div>

              <blockquote className="border-l-4 border-orange-500 pl-4 py-2 my-8 italic bg-orange-50 dark:bg-orange-900/10 text-slate-700 dark:text-slate-200 rounded-r-lg">
                "Premature optimization is the root of all evil. Mulailah dengan
                modular monolith sebelum memecah menjadi microservices."
              </blockquote>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">
                Kesimpulan
              </h2>
              <p>
                Golang memberikan toolset yang kuat, tetapi arsitektur yang baik
                tetaplah kunci. Pastikan Anda memahami domain bisnis sebelum
                menulis baris kode pertama.
              </p>
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-sm rounded-full cursor-pointer hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Engagement Action */}
            <div className="mt-8 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex gap-4">
                <Button
                  variant="ghost"
                  className="hover:text-orange-600 dark:text-slate-300 gap-2"
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span>{post.stats.likes} Suka</span>
                </Button>
                <Button
                  variant="ghost"
                  className="hover:text-blue-600 dark:text-slate-300 gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>{post.stats.comments} Komentar</span>
                </Button>
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-5 h-5 text-slate-400" />
              </Button>
            </div>
          </article>

          {/* ================= RIGHT SIDEBAR ================= */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Author Card (Sticky) */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                Tentang Penulis
              </h3>
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-20 w-20 mb-4 border-2 border-white dark:border-slate-800 shadow-md">
                  <AvatarImage src={post.author.avatar} />
                  <AvatarFallback>RD</AvatarFallback>
                </Avatar>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {post.author.name}
                </h4>
                <p className="text-sm text-orange-600 dark:text-orange-400 mb-3">
                  {post.author.role}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  {post.author.bio}
                </p>
                <Button className="w-full bg-slate-900 text-white hover:bg-orange-600 dark:bg-slate-800 dark:text-white dark:hover:bg-orange-600 transition-colors">
                  Favorit
                </Button>
              </div>
            </div>

            {/* Related Posts */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-orange-500 rounded-full block"></span>
                Artikel Terkait
              </h3>
              <div className="space-y-4">
                {RELATED_POSTS.map((rel) => (
                  <Link
                    href={`/blog/${rel.id}`}
                    key={rel.id}
                    className="group block"
                  >
                    <Card className="flex gap-3 p-3 items-center border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all shadow-none">
                      <div className="h-16 w-20 flex-shrink-0 overflow-hidden rounded-md bg-slate-200">
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-orange-600 transition-colors">
                          {rel.title}
                        </h5>
                        <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                          <Calendar className="w-3 h-3" /> {rel.date}
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-xl p-6 border border-orange-100 dark:border-orange-900/20">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                Weekly Newsletter
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                Dapatkan update teknologi terbaru langsung ke inbox Anda setiap
                Senin.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email Anda"
                  className="w-full px-3 py-2 text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900 dark:text-white"
                />
                <Button
                  size="sm"
                  className="bg-orange-600 hover:bg-orange-700 text-white"
                >
                  Join
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
