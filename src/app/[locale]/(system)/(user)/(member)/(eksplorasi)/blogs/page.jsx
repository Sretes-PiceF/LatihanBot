"use client";

import React, { useState, useEffect, useCallback } from "react";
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
  LayoutGrid,
  List,
  ChevronDown, // Tambahan untuk loader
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

// --- HELPER UNTUK PAGINATION ---
const getPaginationStatus = (currentPage, totalPages) => {
  return {
    hasMore: currentPage < totalPages,
  };
};

// --- KOMPONEN INFINITE LOADER (SESUAI REQUEST) ---
function InfiniteLoader({
  currentPage,
  totalPages,
  totalItems,
  currentLoaded,
  onLoadMore,
  loading,
}) {
  if (totalItems === 0) return null;

  const { hasMore } = getPaginationStatus(currentPage, totalPages);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 w-full border-t border-slate-100 dark:border-slate-800 mt-4">
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-slate-600 dark:text-slate-400">
          Menampilkan{" "}
          <span className="font-medium text-slate-900 dark:text-white">
            {currentLoaded}
          </span>{" "}
          dari{" "}
          <span className="font-medium text-slate-900 dark:text-white">
            {totalItems}
          </span>{" "}
          data
        </span>

        <div className="w-64 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="bg-orange-600 h-full transition-all duration-500"
            style={{ width: `${(currentLoaded / totalItems) * 100}%` }}
          />
        </div>
      </div>

      {hasMore ? (
        <Button
          variant="outline"
          size="lg"
          className="mt-2 border-orange-600 text-orange-600 hover:bg-orange-50 hover:text-orange-700 font-medium px-8 h-11"
          onClick={onLoadMore}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Memuat...
            </>
          ) : (
            <>
              <ChevronDown className="mr-2 h-4 w-4" />
              Muat Lebih Banyak
            </>
          )}
        </Button>
      ) : (
        <p className="text-sm text-slate-400 italic mt-2">
          Semua data telah ditampilkan
        </p>
      )}
    </div>
  );
}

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
  const [loadingMore, setLoadingMore] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  // --- PAGINATION STATES ---
  const [page, setPage] = useState(1);
  const [paginationInfo, setPaginationInfo] = useState({
    totalPages: 1,
    totalItems: 0,
  });

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

  // --- FETCHING LOGIC ---
  const fetchBlogs = useCallback(
    async (pageNum, isLoadMore = false) => {
      if (isLoadMore) setLoadingMore(true);
      else setLoading(true);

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
          page: pageNum.toString(),
          limit: "8", // Kamu bisa atur limitnya di sini
        });

        const res = await fetch(`/${locale}/api/blog?${params.toString()}`);
        const result = await res.json();

        if (result.status === "success") {
          if (isLoadMore) {
            setPosts((prev) => [...prev, ...result.data]);
          } else {
            setPosts(result.data);
          }

          setPaginationInfo({
            totalPages: result.pagination?.totalPages || 1,
            totalItems: result.pagination?.totalItems || 0,
          });
        }
      } catch (error) {
        console.error("Gagal mengambil data blog:", error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [
      searchQuery,
      selectedCategories,
      selectedMonth,
      selectedYear,
      sortBy,
      locale,
    ],
  );

  // Effect saat filter berubah (Reset ke page 1)
  useEffect(() => {
    setPage(1);
    const timeoutId = setTimeout(() => {
      fetchBlogs(1, false);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [
    searchQuery,
    selectedCategories,
    selectedMonth,
    selectedYear,
    sortBy,
    fetchBlogs,
  ]);

  // Function Load More
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchBlogs(nextPage, true);
  };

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
        : [...prev, category],
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedMonth("all");
    setSelectedYear("all");
    setSortBy("newest");
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-left">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
              Insight & <span className="text-orange-600">Stories</span>
            </h2>
            <p className="text-gray-500 text-sm md:text-base max-w-xl">
              Temukan artikel terbaru seputar teknologi, desain, dan
              pengembangan diri.
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
            <div className="flex flex-col lg:flex-row items-stretch gap-3 flex-grow">
              <div className="relative w-full lg:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Cari artikel..."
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
                      className="w-full sm:w-auto sm:min-w-[130px] h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 justify-between font-medium"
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
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-all",
                            selectedCategories.includes(cat)
                              ? "bg-orange-50 text-orange-600 font-semibold"
                              : "hover:bg-gray-100 dark:hover:bg-slate-800",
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
                  <SelectTrigger className="w-full sm:w-auto sm:min-w-[110px] h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium text-xs sm:text-sm">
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
                  <SelectTrigger className="w-full sm:w-auto sm:min-w-[100px] h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium text-xs sm:text-sm">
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
                  <SelectTrigger className="w-full sm:w-auto sm:min-w-[120px] h-10 bg-white dark:bg-slate-900 border-none shadow-sm px-3 font-medium text-xs sm:text-sm">
                    <ArrowUpDown className="w-4 h-4 mr-2 text-orange-600 shrink-0" />
                    <SelectValue placeholder="Urut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Terbaru</SelectItem>
                    <SelectItem value="oldest">Terlama</SelectItem>
                    <SelectItem value="title-az">Judul A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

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
                      : "text-gray-400",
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
                      : "text-gray-400",
                  )}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        {loading && page === 1 ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="w-10 h-10 text-orange-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Memuat konten...</p>
          </div>
        ) : posts.length > 0 ? (
          <>
            <div
              className={cn(
                "gap-4 sm:gap-6 transition-all duration-300",
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "flex flex-col",
              )}
            >
              {posts.map((post) => (
                <Link
                  href={`/blogs/${slugify(post.title)}`}
                  key={post.id}
                  className="group block"
                  prefetch={false}
                >
                  <Card
                    className={cn(
                      "flex border-none bg-white dark:bg-gray-900 group-hover:shadow-md transition-all duration-300 overflow-hidden shadow-sm pt-0 pb-0 gap-0",
                      viewMode === "grid"
                        ? "flex-col h-full"
                        : "flex-col sm:flex-row h-auto sm:h-44 md:h-48",
                    )}
                  >
                    <div
                      className={cn(
                        "bg-gradient-to-r from-orange-600 to-amber-400",
                        viewMode === "grid"
                          ? "h-1 w-full"
                          : "w-1.5 sm:h-full shrink-0",
                      )}
                    />
                    <div
                      className={cn(
                        "relative overflow-hidden shrink-0",
                        viewMode === "grid"
                          ? "h-48 w-full"
                          : "h-44 sm:h-full sm:w-48 md:w-64 lg:w-72",
                      )}
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col flex-grow min-w-0">
                      <CardHeader
                        className={cn(
                          "px-4 py-3 space-y-1.5",
                          viewMode === "list" && "sm:pt-4",
                        )}
                      >
                        <div className="flex flex-wrap gap-1">
                          {(Array.isArray(post.categories)
                            ? post.categories
                            : [post.category]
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
                            <Calendar className="w-3 h-3 text-orange-500" />
                            {formatDate(post.date)}
                          </div>
                          <h3
                            className={cn(
                              "font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight",
                              viewMode === "grid"
                                ? "text-base"
                                : "text-base md:text-lg",
                            )}
                          >
                            {post.title}
                          </h3>
                        </div>
                      </CardHeader>

                      <CardContent
                        className={cn(
                          "px-4 flex-grow",
                          viewMode === "list" ? "py-0" : "py-1",
                        )}
                      >
                        <p
                          className={cn(
                            "text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed",
                            viewMode === "grid"
                              ? "line-clamp-2"
                              : "line-clamp-1 md:line-clamp-2",
                          )}
                        >
                          {post.subtitle || post.excerpt}
                        </p>
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {post.tags.slice(0, 3).map((tag, idx) => (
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

                      <CardFooter
                        className={cn(
                          "px-4 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between mt-auto",
                          viewMode === "list" ? "py-4" : "py-4",
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 sm:h-7 sm:w-7 border border-gray-100">
                            <AvatarImage
                              src={post.author?.avatar}
                              className="object-cover"
                            />
                            <AvatarFallback className="bg-orange-100 text-orange-600 text-[8px] font-bold">
                              {post.author?.name?.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-gray-900 dark:text-white line-clamp-1">
                              {post.author?.name}
                            </span>
                            <span className="text-[8px] text-gray-500 line-clamp-1">
                              {post.author?.role}
                            </span>
                          </div>
                        </div>
                        <div className="p-1.5 rounded-full bg-gray-50 dark:bg-slate-800 text-gray-400 group-hover:bg-orange-600 group-hover:text-white transition-all">
                          <Bookmark className="w-3.5 h-3.5" />
                        </div>
                      </CardFooter>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {/* INTEGRASI INFINITE LOADER DISINI */}
            <InfiniteLoader
              currentPage={page}
              totalPages={paginationInfo.totalPages}
              totalItems={paginationInfo.totalItems}
              currentLoaded={posts.length}
              onLoadMore={handleLoadMore}
              loading={loadingMore}
            />
          </>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200">
            <Search className="w-8 h-8 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Tidak ada artikel
            </h3>
            <Button
              onClick={resetFilters}
              className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6 font-bold mt-2"
            >
              Lihat Semua
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
