"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Search,
  ArrowUpDown,
  Tag,
  CalendarDays,
  Loader2,
  Check,
  Bookmark,
  LayoutGrid,
  List,
  ArrowLeft,
} from "lucide-react";

import { useDateFormatter } from "@/utils/formatDate";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const MONTHS = [
  { label: "Januari", value: "0" },
  { label: "Februari", value: "1" },
  { label: "Maret", value: "2" },
  { label: "April", value: "3" },
  { label: "Mei", value: "4" },
  { label: "Juni", value: "5" },
  { label: "Juli", value: "6" },
  { label: "Agustus", value: "7" },
  { label: "September", value: "8" },
  { label: "Oktober", value: "9" },
  { label: "November", value: "10" },
  { label: "Desember", value: "11" },
];

export default function MemberBlogListPage({ params: paramsPromise }) {
  const params = React.use(paramsPromise);
  const { locale, slug, id } = params;
  const { formatDate } = useDateFormatter();

  // --- STATES ---
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const slugify = (text) => {
    return text
      ?.toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

  // 1. Ambil data User (untuk Header Profile)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`/${locale}/api/users/${id}`);
        const result = await res.json();
        if (result.status === "success") setUser(result.data);
      } catch (e) {
        console.error("Gagal mengambil data user:", e);
      }
    };
    fetchUser();
  }, [id, locale]);

  // 2. Ambil data Blog Member (dengan filter pencarian, kategori, dll)
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          authorId: id, // Filter di API
          q: searchQuery,
          category:
            selectedCategories.length > 0
              ? selectedCategories.join(",")
              : "all",
          month: selectedMonth,
          year: selectedYear,
          sort: sortBy,
        });

        const res = await fetch(
          `/${locale}/api/blog?${queryParams.toString()}`
        );
        const result = await res.json();

        if (result.status === "success") {
          // FILTER KETAT CLIENT-SIDE: Hanya post yang authorId-nya SAMA dengan ID member ini
          const memberOnlyPosts = result.data.filter(
            (post) => String(post.authorId) === String(id)
          );
          setPosts(memberOnlyPosts);
        }
      } catch (error) {
        console.error("Gagal mengambil data blog:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchBlogs, 300);
    return () => clearTimeout(timeoutId);
  }, [
    searchQuery,
    selectedCategories,
    selectedMonth,
    selectedYear,
    sortBy,
    id,
    locale,
  ]);

  const categoryOptions = [
    "Engineering",
    "Design",
    "Technology",
    "Marketing",
    "Game Dev",
    "Career",
    "Education",
    "UIUX",
  ];
  const yearOptions = ["2024", "2025", "2026"];

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedMonth("all");
    setSelectedYear("all");
    setSortBy("newest");
  };

  if (!user && !loading)
    return (
      <div className="text-center py-20 font-bold">User tidak ditemukan</div>
    );

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section dengan Info Member */}
        <div className="mb-8">
          <Link
            href={`/${locale}/members/${slug}/${id}`}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-orange-600 mb-6 transition-colors w-fit group" prefetch={false}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />{" "}
            Kembali ke Profil
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
                Insight & <span className="text-orange-600">Stories</span>
              </h2>
              <p className="text-gray-500 text-sm md:text-base max-w-xl">
                Kumpulan artikel asli yang ditulis oleh{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  {user?.name}
                </span>
              </p>
            </div>

            {user && (
              <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-orange-100 dark:border-slate-800">
                <Avatar className="h-14 w-14 border-2 border-orange-500">
                  <AvatarImage src={user.avatar} className="object-cover" />
                  <AvatarFallback className="font-bold">
                    {user.name?.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-base font-black text-gray-900 dark:text-white">
                    {user.name}
                  </span>
                  <span className="text-xs text-orange-600 font-bold uppercase tracking-wider">
                    {user.role_display || "Member"}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Toolbar (Search & Filters) */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
            <div className="flex flex-col lg:flex-row items-stretch gap-3 flex-grow">
              <div className="relative w-full lg:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Cari di artikel member ini..."
                  className="pl-10 h-10 bg-white dark:bg-slate-900 border-none shadow-sm focus-visible:ring-orange-500 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 justify-between font-medium"
                    >
                      <div className="flex items-center">
                        <Tag className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                        <span className="text-xs sm:text-sm">Kategori</span>
                      </div>
                      {selectedCategories.length > 0 && (
                        <Badge className="ml-1 bg-orange-100 text-orange-600 border-none h-5 px-1.5 text-[10px]">
                          {selectedCategories.length}
                        </Badge>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[220px] p-1.5 bg-white dark:bg-slate-900 shadow-xl border-none">
                    <div className="max-h-[300px] overflow-y-auto space-y-1">
                      {categoryOptions.map((cat) => (
                        <div
                          key={cat}
                          onClick={() => toggleCategory(cat)}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-all",
                            selectedCategories.includes(cat)
                              ? "bg-orange-50 text-orange-600 font-semibold"
                              : "hover:bg-gray-100 dark:hover:bg-slate-800"
                          )}
                        >
                          <span className="text-sm">{cat}</span>
                          {selectedCategories.includes(cat) && (
                            <Check className="w-4 h-4" />
                          )}
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>

                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-full sm:w-auto h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium text-xs sm:text-sm">
                    <CalendarDays className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                    <SelectValue placeholder="Bulan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Bulan</SelectItem>
                    {MONTHS.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-full sm:w-auto h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium text-xs sm:text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                    <SelectValue placeholder="Tahun" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tahun</SelectItem>
                    {yearOptions.map((y) => (
                      <SelectItem key={y} value={y}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-auto h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium text-xs sm:text-sm">
                    <ArrowUpDown className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                    <SelectValue placeholder="Urutkan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Terbaru</SelectItem>
                    <SelectItem value="oldest">Terlama</SelectItem>
                    <SelectItem value="title-az">Judul A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* View Mode & Reset */}
            <div className="flex items-center justify-between xl:justify-end gap-3">
              {(searchQuery ||
                selectedCategories.length > 0 ||
                selectedMonth !== "all" ||
                selectedYear !== "all") && (
                <Button
                  variant="ghost"
                  onClick={resetFilters}
                  className="text-gray-500 hover:text-orange-600 h-10 px-3 font-bold text-sm"
                >
                  Reset
                </Button>
              )}
              <div className="flex items-center bg-white dark:bg-slate-900 p-1 rounded-lg shadow-sm border border-gray-100 dark:border-slate-800">
                <Button
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "h-8 w-9 p-0",
                    viewMode === "grid"
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-400"
                  )}
                >
                  <LayoutGrid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "h-8 w-9 p-0",
                    viewMode === "list"
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-400"
                  )}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Post Grid/List Section */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="w-10 h-10 text-orange-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">
              Memuat artikel member...
            </p>
          </div>
        ) : posts.length > 0 ? (
          <div
            className={cn(
              "gap-4 sm:gap-6 transition-all duration-300",
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "flex flex-col"
            )}
          >
            {posts.map((post) => (
              <Link
                href={`/${locale}/blog/${post.slug || post.id}`}
                key={post.id}
                className="group block" prefetch={false}
              >
                <Card
                  className={cn(
                    "flex border-none bg-white dark:bg-gray-900 group-hover:shadow-md transition-all duration-300 overflow-hidden shadow-sm pt-0 pb-0 gap-0",
                    viewMode === "grid"
                      ? "flex-col h-full"
                      : "flex-col sm:flex-row h-auto sm:h-44 md:h-48"
                  )}
                >
                  {/* Decorative line */}
                  <div
                    className={cn(
                      "bg-gradient-to-r from-orange-600 to-amber-400",
                      viewMode === "grid"
                        ? "h-1 w-full"
                        : "w-1.5 sm:h-full shrink-0"
                    )}
                  />

                  {/* Post Image */}
                  <div
                    className={cn(
                      "relative overflow-hidden shrink-0",
                      viewMode === "grid"
                        ? "h-48 w-full"
                        : "h-44 sm:h-full sm:w-48 md:w-64 lg:w-72"
                    )}
                  >
                    <img
                      src={post.image || "/placeholder-blog.webp"}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col flex-grow min-w-0">
                    <CardHeader
                      className={cn(
                        "px-4 py-3 space-y-1.5",
                        viewMode === "list" && "sm:pt-4"
                      )}
                    >
                      <div className="flex flex-wrap gap-1">
                        {(Array.isArray(post.categories)
                          ? post.categories
                          : [post.category || "General"]
                        ).map((cat, idx) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border-none text-[8px] font-bold uppercase tracking-tighter px-1.5 h-4"
                          >
                            {cat}
                          </Badge>
                        ))}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-1">
                          <Calendar className="w-3 h-3 text-orange-500" />{" "}
                          {formatDate(post.date)}
                        </div>
                        <h3
                          className={cn(
                            "font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight",
                            viewMode === "grid"
                              ? "text-base"
                              : "text-base md:text-lg"
                          )}
                        >
                          {post.title}
                        </h3>
                      </div>
                    </CardHeader>

                    <CardContent
                      className={cn(
                        "px-4 flex-grow",
                        viewMode === "list" ? "py-0" : "py-1"
                      )}
                    >
                      <p
                        className={cn(
                          "text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed",
                          viewMode === "grid"
                            ? "line-clamp-2"
                            : "line-clamp-1 md:line-clamp-2"
                        )}
                      >
                        {post.subtitle || post.excerpt}
                      </p>

                      {/* --- TAGS SECTION (Sesuai Permintaan) --- */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {post.tags.map((tag, idx) => (
                            <div
                              key={idx}
                              className="flex items-center text-[10px] text-gray-400 italic"
                            >
                              <Tag className="w-3 h-3 mr-1" />#{tag}
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>

                    <CardFooter className="px-4 py-4 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6 border border-gray-100">
                          <AvatarImage
                            src={user?.avatar}
                            className="object-cover"
                          />
                          <AvatarFallback className="text-[8px] font-bold">
                            {user?.name?.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-[10px] font-bold text-gray-900 dark:text-white">
                          {user?.name}
                        </span>
                      </div>
                      <Bookmark className="w-3.5 h-3.5 text-gray-300" />
                    </CardFooter>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200">
            <Search className="w-8 h-8 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Tidak Ada Artikel
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              Member ini belum memiliki artikel yang sesuai dengan filter Anda.
            </p>
            <Button
              onClick={resetFilters}
              className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6 font-bold"
            >
              Reset Semua Filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
