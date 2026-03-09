"use client";

import { useState, useEffect } from "react";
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
  Copy,
  Check,
  Send,
  Search, // Tambahan icon
  Loader2, // Tambahan icon
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area"; // Pastikan sudah install scroll-area

// --- DATA HELPERS & HOOKS ---
import { BLOG_POSTS } from "@/data/blog";
import { useDateFormatter } from "@/utils/formatDate";
import { notFound, useParams } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

export default function BlogDetailPage() {
  const params = useParams();
  const rawSlug = params.slug;
  const { formatDate } = useDateFormatter();
  const { locale } = useLang();

  const [authorData, setAuthorData] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [user, setUserId] = useState(null);

  // --- STATE TAMBAHAN UNTUK SHARE MEMBER ---
  const [friends, setFriends] = useState([]);
  const [searchFriend, setSearchFriend] = useState("");
  const [isFetchingFriends, setIsFetchingFriends] = useState(false);
  const [sentFriends, setSentFriends] = useState([]); // Track ID yang sudah dikirim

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
  useEffect(() => {
    const sessionData = localStorage.getItem("session_user");
    if (sessionData) {
      try {
        const user = JSON.parse(sessionData);
        setUserId(user.id);
      } catch (e) {
        console.error(e);
      }
    } else {
      setLoading(false);
    }
  }, []);

  // --- FETCH FRIENDS (DIPANGGIL SAAT DIALOG DIBUKA) ---
  const handleOpenShare = (open) => {
    if (open && friends.length === 0) {
      setIsFetchingFriends(true);
      // Menggunakan post.authorId sebagai contoh userId yang login
      fetch(`/${locale}/api/friend/${user}`)
        .then((res) => res.json())
        .then((data) => {
          setFriends(data);
          setIsFetchingFriends(false);
        })
        .catch(() => setIsFetchingFriends(false));
    }
  };

  // --- LOGIC KIRIM ---
  const handleSendToFriend = (friendId) => {
    setSentFriends((prev) => [...prev, friendId]);
    // Logic kirim pesan/notifikasi bisa ditambahkan di sini
  };

  const filteredFriends = friends.filter((f) =>
    f.name?.toLowerCase().includes(searchFriend.toLowerCase()),
  );

  if (!post) {
    notFound();
    return null;
  }

  // --- SHARE HANDLERS ---
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const shareLinks = [
    {
      name: "WhatsApp",
      icon: "https://cdn-icons-png.flaticon.com/512/3670/3670051.png",
      url: `https://wa.me/?text=${encodeURIComponent(post.title + " " + currentUrl)}`,
      color: "hover:bg-green-50",
    },
    {
      name: "X (Twitter)",
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968830.png",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(currentUrl)}`,
      color: "hover:bg-slate-100",
    },
    {
      name: "Facebook",
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      color: "hover:bg-blue-50",
    },
    {
      name: "LinkedIn",
      icon: "https://cdn-icons-png.flaticon.com/512/3536/3536505.png",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
      color: "hover:bg-blue-100",
    },
  ];

  const relatedByTags = BLOG_POSTS.filter((p) => {
    if (slugify(p.title) === slug) return false;
    return p.tags.some((tag) => post.tags?.includes(tag));
  });

  const otherRandomBlogs = [...relatedByTags]
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans transition-colors duration-300 pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        <nav className="flex items-center gap-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-8 overflow-hidden whitespace-nowrap">
          <Link
            href={`/${locale}/blogs`}
            className="hover:text-orange-600 transition-colors shrink-0"
            prefetch={false}
          >
            Blog
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
          <span className="truncate font-medium text-slate-900 dark:text-white">
            {post.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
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
                    className="h-9 w-9 text-slate-500 hover:text-orange-600"
                  >
                    <Bookmark className="w-5 h-5" />
                  </Button>

                  {/* --- DIALOG SHARE --- */}
                  <Dialog onOpenChange={handleOpenShare}>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-slate-500 hover:text-orange-600"
                      >
                        <Share2 className="w-5 h-5" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 p-0 overflow-hidden">
                      <DialogHeader className="p-6 pb-0">
                        <DialogTitle className="text-xl font-bold">
                          Bagikan Artikel
                        </DialogTitle>
                        <DialogDescription>
                          Bagikan wawasan ini ke teman atau media sosial kamu.
                        </DialogDescription>
                      </DialogHeader>

                      <div className="p-6 pt-4 space-y-6">
                        {/* Social Icons Grid */}
                        <div className="grid grid-cols-4 gap-4">
                          {shareLinks.map((link) => (
                            <a
                              key={link.name}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${link.color}`}
                            >
                              <img
                                src={link.icon}
                                alt={link.name}
                                className="w-10 h-10 object-contain"
                              />
                              <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                                {link.name}
                              </span>
                            </a>
                          ))}
                        </div>

                        {/* Copy Link Section */}
                        <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-900 p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                          <Input
                            readOnly
                            value={currentUrl}
                            className="h-9 border-none bg-transparent focus-visible:ring-0 text-xs text-slate-500"
                          />
                          <Button
                            size="sm"
                            className="h-8 px-3 bg-orange-600 hover:bg-orange-700 text-white gap-2"
                            onClick={handleCopyLink}
                          >
                            {isCopied ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                            <span className="text-xs">
                              {isCopied ? "Tersalin" : "Salin"}
                            </span>
                          </Button>
                        </div>

                        {/* Internal Share / Message Member (IG STYLE) */}
                        <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                          <div className="relative mb-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                              placeholder="Cari teman..."
                              className="pl-10 bg-slate-50 dark:bg-slate-900 border-none focus-visible:ring-1 focus-visible:ring-orange-500"
                              value={searchFriend}
                              onChange={(e) => setSearchFriend(e.target.value)}
                            />
                          </div>

                          <ScrollArea className="h-[280px] -mx-2 px-2">
                            {isFetchingFriends ? (
                              <div className="flex flex-col items-center justify-center h-full py-10 text-slate-400">
                                <Loader2 className="w-6 h-6 animate-spin mb-2 text-orange-500" />
                                <span className="text-xs">Memuat teman...</span>
                              </div>
                            ) : filteredFriends.length > 0 ? (
                              <div className="space-y-1">
                                {filteredFriends.map((friend) => (
                                  <div
                                    key={friend.id}
                                    className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                                  >
                                    <div className="flex items-center gap-3">
                                      <Avatar className="h-10 w-10 border border-slate-100 dark:border-slate-800">
                                        <AvatarImage
                                          src={friend.avatar}
                                          className="object-cover"
                                        />
                                        <AvatarFallback className="text-[10px] bg-orange-100 text-orange-600 font-bold">
                                          {friend.name
                                            ?.substring(0, 2)
                                            .toUpperCase()}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div className="flex flex-col">
                                        <span className="text-sm font-bold text-slate-900 dark:text-white leading-none mb-1">
                                          {friend.name}
                                        </span>
                                        <span className="text-[10px] text-slate-500 line-clamp-1">
                                          {friend.headline || "Member"}
                                        </span>
                                      </div>
                                    </div>
                                    <Button
                                      size="sm"
                                      disabled={sentFriends.includes(friend.id)}
                                      className={cn(
                                        "h-8 rounded-lg px-4 text-xs font-bold transition-all",
                                        sentFriends.includes(friend.id)
                                          ? "bg-slate-100 text-slate-400 dark:bg-slate-800"
                                          : "bg-orange-600 hover:bg-orange-700 text-white",
                                      )}
                                      onClick={() =>
                                        handleSendToFriend(friend.id)
                                      }
                                    >
                                      {sentFriends.includes(friend.id)
                                        ? "Terkirim"
                                        : "Kirim"}
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-center py-10 text-slate-400 text-xs italic">
                                Tidak ada teman ditemukan.
                              </div>
                            )}
                          </ScrollArea>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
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

            <div className="mt-8 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex gap-4">
                <Button variant="ghost" className="hover:text-orange-600 gap-2">
                  <ThumbsUp className="w-5 h-5" />
                  <span>{post.stats?.likes || 0}</span>
                </Button>
                <Button variant="ghost" className="hover:text-blue-600 gap-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>{post.stats?.comments || 0}</span>
                </Button>
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-5 h-5 text-slate-400" />
              </Button>
            </div>
          </article>

          <aside className="lg:col-span-3 space-y-8">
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

                <Link
                  href={`/${locale}/members/${slugify(
                    authorData?.name || "user",
                  )}/${authorData?.id || post.authorId}`}
                  className="w-full"
                  prefetch={false}
                >
                  <Button className="w-full bg-orange-500 dark:bg-orange-800 hover:bg-orange-600 dark:hover:bg-orange-900 text-white font-bold gap-2 transition-all">
                    <User className="w-4 h-4" /> Profil
                  </Button>
                </Link>
              </div>
            </div>

            {otherRandomBlogs.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight mb-5 flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-orange-500" /> Blog
                  Terkait
                </h3>
                <div className="space-y-5">
                  {otherRandomBlogs.map((item) => (
                    <Link
                      href={`/${locale}/blogs/${slugify(item.title)}`}
                      key={item.id}
                      className="group block"
                      prefetch={false}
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
