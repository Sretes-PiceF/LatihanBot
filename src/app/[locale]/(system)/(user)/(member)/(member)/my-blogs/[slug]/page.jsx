"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ChevronRight,
  Share2,
  ThumbsUp,
  MessageSquare,
  MoreHorizontal,
  LayoutGrid,
  Eye,
  Edit3,
  Trash2,
  Globe,
  Lock,
  AlertCircle,
  BarChart3,
  Settings2,
  ExternalLink,
  ChevronLeft,
  Image as ImageIcon,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// --- DATA HELPERS & HOOKS ---
import { BLOG_POSTS } from "@/data/blog";
import { useDateFormatter } from "@/utils/formatDate";
import { notFound, useParams, useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";

export default function AuthorBlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rawSlug = params.slug;
  const { formatDate } = useDateFormatter();
  const { locale } = useLang();

  const slugify = (text) => {
    if (!text) return "";
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

  const slug = typeof rawSlug === "string" ? decodeURIComponent(rawSlug) : "";
  const post = BLOG_POSTS.find((p) => slugify(p.title) === slug);

  if (!post) {
    notFound();
    return null;
  }

  // Helper untuk mendapatkan gaya status
  const getStatusInfo = (status) => {
    switch (status?.toLowerCase()) {
      case "public":
        return {
          label: "Public",
          icon: <Globe className="w-3 h-3" />,
          color:
            "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200",
        };
      case "private":
        return {
          label: "Private",
          icon: <Lock className="w-3 h-3" />,
          color:
            "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200",
        };
      case "pending":
        return {
          label: "Pending",
          icon: <AlertCircle className="w-3 h-3" />,
          color:
            "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200",
        };
      default:
        return {
          label: "Draft",
          icon: <Clock className="w-3 h-3" />,
          color:
            "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200",
        };
    }
  };

  const status = getStatusInfo(post.status || "public");

  const relatedByTags = BLOG_POSTS.filter((p) => {
    if (slugify(p.title) === slug) return false;
    return p.tags.some((tag) => post.tags?.includes(tag));
  });

  const otherRandomBlogs = [...relatedByTags]
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans transition-colors duration-300 pb-20">
      {/* TOP CONTROL BAR (Sticky) */}
      <div className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="text-slate-500 hover:text-orange-600"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Kembali
            </Button>
            <div className="hidden md:flex items-center gap-2">
              <Badge
                variant="outline"
                className={`${status.color} gap-1.5 py-1`}
              >
                {status.icon} {status.label}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex gap-2"
              asChild
            >
              <Link
                href={`/${locale}/blogs/${slugify(post.title)}`}
                target="_blank" prefetch={false}
              >
                <ExternalLink className="w-4 h-4" /> Pratinjau
              </Link>
            </Button>
            <Button
              size="sm"
              className="bg-orange-600 hover:bg-orange-700 text-white gap-2"
              asChild
            >
              {/* Gunakan komentar seperti ini jika di dalam JSX atau hapus saja // */}
              <Link href={`/${locale}/my-blogs/${slug}/${post.id}/edit`} prefetch={false}>
                <Edit3 className="w-4 h-4" /> Edit Artikel
              </Link>
            </Button>
            <AlertDialog>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Hapus Artikel?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Tindakan ini permanen. Artikel "
                    <strong>{post.title}</strong>" tidak dapat dikembalikan
                    setelah dihapus.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Batal</AlertDialogCancel>
                  <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                    Hapus Permanen
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        <nav className="flex items-center gap-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-8">
          <Link
            href={`/${locale}/my-blogs`}
            className="hover:text-orange-600 transition-colors" prefetch={false}
          >
            My Blogs
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className="truncate font-medium text-slate-900 dark:text-white">
            {post.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* ARTICLE CONTENT */}
          <article className="lg:col-span-8">
            <div className="mb-8">
              <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-none px-3 py-1 text-sm font-bold uppercase tracking-wider mb-4">
                {post.category}
              </Badge>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-500" />{" "}
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-500" /> {post.readTime}
                </span>
              </div>
              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-6 border-l-4 border-orange-500 pl-4">
                {post.subtitle || post.excerpt}
              </p>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl mb-10 shadow-xl border border-slate-200 dark:border-slate-800">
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

            <div className="mt-8 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <ThumbsUp className="w-5 h-5" />{" "}
                  <span>{post.stats?.likes || 0} Likes</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <MessageSquare className="w-5 h-5" />{" "}
                  <span>{post.stats?.comments || 0} Comments</span>
                </div>
              </div>
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="lg:col-span-4 space-y-8">
            {/* STATS CARD */}
            <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-tighter">
                  <BarChart3 className="w-4 h-4 text-orange-500" /> Performa
                  Artikel
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">
                      Total Views
                    </p>
                    <div className="flex items-center gap-2 font-black text-xl">
                      <Eye className="w-4 h-4 text-blue-500" />{" "}
                      {post.views || 0}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">
                      Word Count
                    </p>
                    <div className="flex items-center gap-2 font-black text-xl">
                      <ImageIcon className="w-4 h-4 text-orange-500" />{" "}
                      {post.content.split(" ").length}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* QUICK SETTINGS */}
            <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-tighter">
                  <Settings2 className="w-4 h-4 text-orange-500" /> Pengaturan
                  Cepat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-500">Izinkan Komentar</span>
                  <div className="w-8 h-4 bg-orange-500 rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-500">Tampilkan di Feed</span>
                  <div className="w-8 h-4 bg-orange-500 rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* RELATED BLOGS */}
            {otherRandomBlogs.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight mb-5 flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-orange-500" /> Blog
                  Terkait Lainnya
                </h3>
                <div className="space-y-5">
                  {otherRandomBlogs.map((item) => (
                    <Link
                      href={`/${locale}/blog/${slugify(item.title)}`}
                      key={item.id}
                      className="group block" prefetch={false}
                    >
                      <div className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-14 w-14 object-cover rounded-lg border dark:border-slate-800"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug">
                            {item.title}
                          </h5>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1">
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
