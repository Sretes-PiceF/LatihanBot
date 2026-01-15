"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  ArrowUpRight,
  Search,
  ArrowUpDown,
  Tag,
  CalendarDays,
  Loader2,
  Check,
  X,
  Bookmark,
  LayoutGrid, // Icon baru
  List, // Icon baru
} from "lucide-react";

import { useDateFormatter } from "@/utils/formatDate";
import { useLang } from "@/components/LanguageProvider";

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

export default function BlogListPage() {
  const { formatDate } = useDateFormatter();
  const { locale } = useLang();

  // --- STATES ---
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");

  // State untuk Mode Tampilan
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          q: searchQuery,
          category:
            selectedCategories.length > 0
              ? selectedCategories.join(",")
              : "all",
          month: selectedMonth,
          year: selectedYear,
          sort: sortBy,
        });

        const res = await fetch(`/${locale}/api/blog?${params.toString()}`);
        const result = await res.json();

        if (result.status === "success") {
          setPosts(result.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data blog:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchBlogs();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, selectedCategories, selectedMonth, selectedYear, sortBy]);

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

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
              Insight & <span className="text-orange-600">Stories</span>
            </h2>
            <p className="text-gray-500 font-medium">
              Temukan artikel menarik seputar teknologi dan karir.
            </p>
          </div>

          {/* TOGGLE GRID/LIST BUTTON */}
        </div>

        {/* Toolbar: Search & Filters */}
        {/* Toolbar: Search, Filters & View Toggle */}
        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 mb-8">
          {/* Left Side: Search & Filters Group */}
          <div className="flex flex-col lg:flex-row items-center gap-3 w-full xl:w-auto flex-grow">
            {/* Search Input */}
            <div className="relative w-full lg:w-[350px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Cari artikel..."
                className="pl-10 h-9 bg-white dark:bg-slate-900 border-none shadow-sm focus-visible:ring-orange-500 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filters Group */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex-1 sm:flex-none sm:min-w-[140px] h-9 bg-white dark:bg-slate-900 border-none shadow-sm px-3 justify-between font-medium"
                  >
                    <div className="flex items-center">
                      <Tag className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                      <span className="text-sm">Kategori</span>
                    </div>
                    {selectedCategories.length > 0 && (
                      <Badge className="ml-2 bg-orange-100 text-orange-600 border-none h-5 px-1.5">
                        {selectedCategories.length}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[220px] p-1.5 bg-white dark:bg-slate-900 shadow-xl border-none">
                  <div className="space-y-1">
                    {categoryOptions.map((cat) => (
                      <div
                        key={cat}
                        className={cn(
                          "flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-all",
                          selectedCategories.includes(cat)
                            ? "bg-orange-50 text-orange-600 font-semibold"
                            : "hover:bg-gray-100 dark:hover:bg-slate-800"
                        )}
                        onClick={() => toggleCategory(cat)}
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
                <SelectTrigger className="flex-1 sm:flex-none sm:min-w-[130px] h-11 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium">
                  <CalendarDays className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                  <SelectValue placeholder="Bulan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Bulan</SelectItem>
                  {MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="flex-1 sm:flex-none sm:min-w-[110px] h-11 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium">
                  <Calendar className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                  <SelectValue placeholder="Tahun" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Tahun</SelectItem>
                  {yearOptions.map((y) => (
                    <SelectItem key={y} value={y}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="flex-1 sm:flex-none sm:min-w-[130px] h-11 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium">
                  <ArrowUpDown className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Terbaru</SelectItem>
                  <SelectItem value="oldest">Terlama</SelectItem>
                  <SelectItem value="title-az">Judul (A-Z)</SelectItem>
                </SelectContent>
              </Select>

              {/* Reset Button */}
              {(searchQuery ||
                selectedCategories.length > 0 ||
                selectedMonth !== "all" ||
                selectedYear !== "all") && (
                <Button
                  variant="ghost"
                  onClick={resetFilters}
                  className="text-gray-500 hover:text-orange-600 h-11 px-4 font-bold"
                >
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Right Side: View Toggle (Grid/List) */}
          <div className="flex items-center bg-white dark:bg-slate-900 p-1 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 h-11 shrink-0 self-end xl:self-auto">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-9 w-10 p-0 rounded-lg transition-all",
                viewMode === "grid"
                  ? "bg-orange-50 text-orange-600 shadow-sm"
                  : "text-gray-400"
              )}
            >
              <LayoutGrid className="w-5 h-5" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-9 w-10 p-0 rounded-lg transition-all",
                viewMode === "list"
                  ? "bg-orange-50 text-orange-600 shadow-sm"
                  : "text-gray-400"
              )}
            >
              <List className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Blog Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="w-12 h-12 text-orange-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Memuat artikel...</p>
          </div>
        ) : posts.length > 0 ? (
          /* CONTAINER BERUBAH BERDASARKAN viewMode */
          <div
            className={cn(
              "gap-6 transition-all duration-300",
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "flex flex-col"
            )}
          >
            {posts.map((post) => (
              <Link
                href={`/blog/${slugify(post.title)}`}
                key={post.id}
                className="group block"
              >
                <Card
                  className={cn(
                    "flex border-none bg-white dark:bg-gray-900 group-hover:shadow-xl transition-all duration-300 overflow-hidden shadow-sm pt-0 pb-0 gap-0",
                    viewMode === "grid"
                      ? "flex-col h-full"
                      : "flex-col md:flex-row h-auto md:h-64"
                  )}
                >
                  {/* Dekorasi Atas (Hanya Grid) atau Samping (Hanya List) */}
                  <div
                    className={cn(
                      "bg-gradient-to-r from-orange-600 to-amber-400",
                      viewMode === "grid"
                        ? "h-1.5 w-full"
                        : "w-1.5 md:h-full shrink-0"
                    )}
                  ></div>

                  {/* Gambar */}
                  <div
                    className={cn(
                      "relative overflow-hidden shrink-0",
                      viewMode === "grid"
                        ? "h-48 w-full"
                        : "h-52 md:h-full md:w-80 lg:w-96"
                    )}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge className="absolute top-3 left-3 bg-white/90 dark:bg-black/60 text-gray-900 dark:text-white backdrop-blur border-none font-bold">
                      {post.category}
                    </Badge>
                  </div>

                  {/* Konten Text */}
                  <div className="flex flex-col flex-grow min-w-0">
                    <CardHeader
                      className={cn(
                        "p-5 pb-2",
                        viewMode === "list" && "md:pt-6"
                      )}
                    >
                      <div className="flex items-center gap-4 text-[11px] text-gray-500 tracking-wider mb-2">
                        <span className="flex items-center gap-1 font-semibold">
                          <Calendar className="w-3 h-3 text-orange-600" />
                          {formatDate(post.date)}
                        </span>
                      </div>
                      <h3
                        className={cn(
                          "font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight",
                          viewMode === "grid"
                            ? "text-lg"
                            : "text-xl md:text-2xl"
                        )}
                      >
                        {post.title}
                      </h3>
                    </CardHeader>

                    <CardContent className="px-5 py-2 flex-grow">
                      <p
                        className={cn(
                          "text-gray-600 dark:text-gray-400 text-sm leading-relaxed",
                          viewMode === "grid"
                            ? "line-clamp-3"
                            : "line-clamp-2 md:line-clamp-3"
                        )}
                      >
                        {post.subtitle || post.excerpt}
                      </p>
                    </CardContent>

                    <CardFooter className="p-5 pt-4 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8 border border-gray-100 dark:border-gray-800">
                          <AvatarImage
                            src={post.author?.avatar}
                            className="object-cover"
                          />
                          <AvatarFallback className="bg-orange-100 text-orange-600 text-[10px] font-bold">
                            {post.author?.name?.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-gray-900 dark:text-white line-clamp-1">
                            {post.author?.name}
                          </span>
                          <span className="text-[10px] text-gray-500 line-clamp-1">
                            {post.author?.role}
                          </span>
                        </div>
                      </div>
                      <div className="p-2 rounded-full bg-gray-50 dark:bg-slate-800 text-gray-400 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-sm">
                        <Bookmark className="w-4 h-4" />
                      </div>
                    </CardFooter>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white dark:bg-gray-900 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
            <Search className="w-10 h-10 text-orange-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Artikel tidak ditemukan
            </h3>
            <Button
              onClick={resetFilters}
              className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8 font-bold mt-4"
            >
              Semua Artikel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
