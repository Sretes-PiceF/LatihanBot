"use client";

import { useState, useEffect } from "react"; // Tambahkan ini
import Link from "next/link";
import {
  Calendar,
  Clock,
  ChevronRight,
  Bookmark,
  Share2,
  ThumbsUp,
  MessageSquare,
  MoreHorizontal,
  LayoutGrid,
  User,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// --- DATA HELPERS & HOOKS ---
import { BLOG_POSTS } from "@/data/blog";
import { useDateFormatter } from "@/utils/formatDate";
import { notFound, useParams } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";

export default function BlogDetailPage() {
  const params = useParams();
  const rawSlug = params.slug; // Ambil slug asli dari URL
  const { formatDate } = useDateFormatter();

  // --- STATE UNTUK MENAMPUNG DATA PENULIS ---
  const [authorData, setAuthorData] = useState(null);

  // --- HELPER: MENGUBAH TITLE MENJADI SLUG SECARA OTOMATIS ---
  const slugify = (text) => {
    if (!text) return "";
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-") // Ganti spasi dengan -
      .replace(/[^\w-]+/g, "") // Hapus karakter non-word
      .replace(/--+/g, "-"); // Ganti multiple - dengan single -
  };

  // --- SOLUSI: DEKODE SLUG DARI URL AGAR COCOK DENGAN FORMAT SLUGIFY ---
  const slug = typeof rawSlug === "string" ? decodeURIComponent(rawSlug) : "";

  // 1. CARI DATA BERDASARKAN JUDUL YANG DI-SLUGIFY
  const post = BLOG_POSTS.find((p) => slugify(p.title) === slug);

  const { locale } = useLang();

  // --- FETCH DATA PENULIS BERDASARKAN authorId ---
  useEffect(() => {
    if (post?.authorId) {
      fetch(`/${locale}/api/users/${post.authorId}`)
        .then((res) => res.json())
        .then((result) => {
          if (result.status === "success") {
            setAuthorData(result.data);
          }
        })
        .catch((err) => console.error("Gagal mengambil data penulis:", err));
    }
  }, [post?.authorId, locale]);

  if (!post) {
    notFound();
    return null; // Tambahkan return null agar render berhenti jika tidak ada post
  }

  // 2. LOGIKA FILTER BLOG TERKAIT (Berdasarkan tags)
  const relatedByTags = BLOG_POSTS.filter((p) => {
    // Jangan tampilkan post yang sedang dibaca
    if (slugify(p.title) === slug) return false;
    return p.tags.some((tag) => post.tags?.includes(tag));
  });

  // 3. Acak hasil filter dan ambil 5 data
  const otherRandomBlogs = [...relatedByTags]
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans transition-colors duration-300 pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        {/* ================= BREADCRUMB ================= */}
        <nav className="flex items-center gap-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-8 overflow-hidden whitespace-nowrap">
          <Link
            href="/blog"
            className="hover:text-orange-600 transition-colors shrink-0"
          >
            Blog
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
          <span className="truncate font-medium text-slate-900 dark:text-white">
            {post.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* ================= LEFT CONTENT (ARTICLE) ================= */}
          <article className="lg:col-span-8">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-none px-3 py-1 text-sm font-bold uppercase tracking-wider">
                  {post.category}
                </Badge>

                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                  >
                    <Bookmark className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
                {post.title}
              </h1>

              <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-500" />
                  {post.readTime}
                </span>
              </div>

              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {post.subtitle || post.excerpt}
              </p>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl mb-10 shadow-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg md:prose-xl prose-slate dark:prose-invert max-w-none">
              <div className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-medium rounded-full hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Reactions */}
            <div className="mt-8 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex gap-4">
                <Button variant="ghost" className="hover:text-orange-600 gap-2">
                  <ThumbsUp className="w-5 h-5" />{" "}
                  <span>{post.stats?.likes || 0}</span>
                </Button>
                <Button variant="ghost" className="hover:text-blue-600 gap-2">
                  <MessageSquare className="w-5 h-5" />{" "}
                  <span>{post.stats?.comments || 0}</span>
                </Button>
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-5 h-5 text-slate-400" />
              </Button>
            </div>
          </article>

          {/* ================= RIGHT SIDEBAR ================= */}
          <aside className="lg:col-span-4 space-y-8">
            {/* 1. AUTHOR CARD - SEKARANG MENGAMBIL DARI authorData */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                Penulis
              </h3>
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 ring-4 ring-orange-500/10 shadow-lg">
                  <AvatarImage
                    src={authorData?.avatar}
                    className="object-cover"
                  />
                  <AvatarFallback>
                    {authorData?.name?.substring(0, 2).toUpperCase() || "..."}
                  </AvatarFallback>
                </Avatar>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                  {authorData?.name || "Memuat..."}
                </h4>
                <p className="text-sm text-orange-600 dark:text-orange-400 font-bold mb-4 uppercase tracking-tight">
                  {authorData?.role_display || authorData?.headline || "..."}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 italic">
                  "{authorData?.about || authorData?.bio || "..."}"
                </p>
                <Link
                  href={`/members/${authorData?.id || post.authorId}`}
                  className="w-full"
                >
                  <Button className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-orange-600 dark:hover:bg-orange-600 text-white font-bold gap-2 transition-all">
                    <User className="w-4 h-4" /> Lihat Profil
                  </Button>
                </Link>
              </div>
            </div>

            {/* 2. BLOG TERKAIT */}
            {otherRandomBlogs.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight mb-5 flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-orange-500" />
                  Blog Terkait
                </h3>
                <div className="space-y-5">
                  {otherRandomBlogs.map((item) => (
                    <Link
                      href={`/blog/${slugify(item.title)}`}
                      key={item.id}
                      className="group block"
                    >
                      <div className="flex gap-3">
                        <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100 border border-slate-200 dark:border-slate-800">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform group-hover:scale-110"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug">
                            {item.title}
                          </h5>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 font-medium">
                            <Calendar className="w-2.5 h-2.5" />{" "}
                            {formatDate(item.date)}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
