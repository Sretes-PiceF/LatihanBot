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
} from "lucide-react";

// --- IMPORT HOOK DATE FORMATTER ANDA ---
import { useDateFormatter } from "@/utils/formatDate"; // Pastikan path ini benar

// --- UI COMPONENTS ---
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
  // --- INISIALISASI FORMATTER ANDA ---
  const { formatDate } = useDateFormatter();

  // --- STATES ---
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");

  // --- FETCH DATA FROM API ---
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

        const res = await fetch(`/api/blog?${params.toString()}`);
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

  // --- HANDLERS ---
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
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            Insight & <span className="text-orange-600">Stories</span>
          </h2>
        </div>

        {/* Toolbar: Search & Filters */}
        <div className="rounded-2xl mb-6 flex flex-col lg:flex-row gap-3 items-center">
          <div className="relative w-full lg:w-[400px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Cari artikel berdasarkan judul atau konten..."
              className="pl-10 h-9 bg-white dark:bg-slate-900 border-none shadow-sm focus-visible:ring-orange-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {/* MULTI-SELECT CATEGORY POPOVER */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto sm:min-w-[180px] h-9 bg-white dark:bg-slate-900 border-none shadow-sm px-3 justify-between font-medium"
                >
                  <div className="flex items-center overflow-hidden">
                    <Tag className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                    <span className="truncate text-sm">
                      {selectedCategories.length === 0
                        ? "Semua Kategori"
                        : selectedCategories.join(", ")}
                    </span>
                  </div>
                  {selectedCategories.length > 0 && (
                    <Badge
                      variant="secondary"
                      className="ml-2 bg-orange-100 text-orange-600 border-none h-5 px-1.5"
                    >
                      {selectedCategories.length}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-[220px] p-1.5 bg-white dark:bg-slate-900 shadow-xl border-none"
                align="start"
              >
                <div className="space-y-1">
                  {categoryOptions.map((cat) => {
                    const isActive = selectedCategories.includes(cat);
                    return (
                      <div
                        key={cat}
                        className={cn(
                          "flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-all duration-200",
                          isActive
                            ? "bg-orange-50 text-orange-600 dark:bg-orange-950/40 font-semibold"
                            : "hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300"
                        )}
                        onClick={() => toggleCategory(cat)}
                      >
                        <span className="text-sm">{cat}</span>
                        {isActive && (
                          <Check className="w-4 h-4 text-orange-600 animate-in zoom-in-50 duration-200" />
                        )}
                      </div>
                    );
                  })}
                </div>
                {selectedCategories.length > 0 && (
                  <div className="pt-1.5 mt-1.5 border-t border-gray-100 dark:border-slate-800">
                    <Button
                      variant="ghost"
                      className="w-full h-8 text-[11px] text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 font-bold"
                      onClick={() => setSelectedCategories([])}
                    >
                      Hapus Semua Pilihan
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>

            {/* Bulan */}
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[150px] h-11 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium">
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

            {/* Tahun */}
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[120px] h-11 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium">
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

            {/* Urutkan */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[140px] h-11 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium">
                <ArrowUpDown className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="oldest">Terlama</SelectItem>
                <SelectItem value="title-az">Judul (A-Z)</SelectItem>
              </SelectContent>
            </Select>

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

        {/* Info Chip Filter Aktif */}
        {selectedCategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedCategories.map((cat) => (
              <Badge
                key={cat}
                className="bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-none shadow-sm flex items-center gap-1.5 px-3 py-1.5 pr-1"
              >
                {cat}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleCategory(cat);
                  }}
                  className="p-0.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors group/x"
                >
                  <X className="w-3.5 h-3.5 text-gray-400 group-hover/x:text-orange-600" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Blog Grid Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="w-12 h-12 text-orange-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Memuat artikel...</p>
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {posts.map((post) => (
              <Link
                href={`/blog/${post.id}`}
                key={post.id}
                className="group block h-full"
              >
                <Card className="flex flex-col h-full border-none bg-white dark:bg-gray-900 group-hover:shadow-xl transition-all duration-300 overflow-hidden shadow-sm pt-0 pb-0 gap-0">
                  <div className="h-1.5 w-full bg-gradient-to-r from-orange-600 to-amber-400"></div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge className="absolute top-3 left-3 bg-white/90 dark:bg-black/60 text-gray-900 dark:text-white backdrop-blur border-none font-bold">
                      {post.category}
                    </Badge>
                  </div>
                  <CardHeader className="p-5 pb-2">
                    <div className="flex items-center gap-4 text-[11px] text-gray-500 tracking-wider mb-2">
                      <span className="flex items-center gap-1 font-semibold">
                        <Calendar className="w-3 h-3 text-orange-600" />
                        {/* --- MENGGUNAKAN FORMAT DATE ANDA --- */}
                        {formatDate(post.date)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight">
                      {post.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="px-5 py-2 flex-grow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 leading-relaxed">
                      {post.subtitle || post.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="p-5 pt-4 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8 border border-gray-100 dark:border-gray-800">
                        <AvatarImage src={post.author?.avatar} />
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
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white dark:bg-gray-900 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-50 dark:bg-orange-900/20 mb-6">
              <Search className="w-10 h-10 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Artikel tidak ditemukan
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-8 text-sm">
              Kami tidak dapat menemukan artikel yang sesuai dengan kriteria
              filter Anda saat ini.
            </p>
            <Button
              onClick={resetFilters}
              className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8 font-bold"
            >
              Lihat Semua Artikel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
