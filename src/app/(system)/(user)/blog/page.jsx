"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Search,
  ArrowUpDown,
  Tag,
  CalendarDays,
} from "lucide-react";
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

const BLOG_DATA = [
  {
    id: 1,
    title: "Menguasai Arsitektur Microservices dengan Golang",
    excerpt:
      "Panduan mendalam memecah monolit menjadi layanan mikro yang scalable dan efisien.",
    category: "Engineering",
    author: "Rian Dev",
    date: "2025-10-12",
    readTime: "8 min",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000",
    authorAvatar: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: 2,
    title: "Psikologi Warna dalam UI Design Modern",
    excerpt:
      "Bagaimana warna orange dan gelap mempengaruhi keputusan pengguna dalam aplikasi fintech.",
    category: "Design",
    author: "Sarah UX",
    date: "2025-05-10",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000",
    authorAvatar: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: 3,
    title: "Masa Depan AI: Generative Models di 2026",
    excerpt:
      "Analisis tren kecerdasan buatan dan dampaknya terhadap industri kreatif global.",
    category: "Technology",
    author: "Budi AI",
    date: "2026-01-08",
    readTime: "10 min",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000",
    authorAvatar: "https://i.pravatar.cc/150?u=3",
  },
  {
    id: 4,
    title: "Strategi SEO untuk Startup Tahap Awal",
    excerpt:
      "Cara mendapatkan trafik organik tanpa membakar budget marketing yang besar di tahun pertama.",
    category: "Marketing",
    author: "Diana Growth",
    date: "2024-12-05",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=1000",
    authorAvatar: "https://i.pravatar.cc/150?u=4",
  },
];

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

export default function BlogList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedMonth, setSelectedMonth] = useState("all"); // State filter bulan
  const [selectedYear, setSelectedYear] = useState("all"); // State filter tahun

  // Mendapatkan list tahun unik dari data blog secara dinamis
  const years = useMemo(() => {
    const rawYears = BLOG_DATA.map((item) =>
      new Date(item.date).getFullYear().toString()
    );
    return Array.from(new Set(rawYears)).sort((a, b) => b - a);
  }, []);

  const categories = useMemo(() => {
    const rawCategories = BLOG_DATA.map((item) => item.category);
    return Array.from(new Set(rawCategories));
  }, []);

  // Logika Filtering & Sorting
  const filteredPosts = useMemo(() => {
    let result = BLOG_DATA.filter((post) => {
      const postDate = new Date(post.date);

      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        activeCategory === "all" || post.category === activeCategory;

      const matchesMonth =
        selectedMonth === "all" ||
        postDate.getMonth().toString() === selectedMonth;

      const matchesYear =
        selectedYear === "all" ||
        postDate.getFullYear().toString() === selectedYear;

      return matchesSearch && matchesCategory && matchesMonth && matchesYear;
    });

    return result.sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortBy === "title-az") return a.title.localeCompare(b.title);
      return 0;
    });
  }, [searchQuery, activeCategory, sortBy, selectedMonth, selectedYear]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setSelectedMonth("all");
    setSelectedYear("all");
    setSortBy("newest");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Insight & <span className="text-orange-500">Stories</span>
          </h2>
        </div>
        {/* Toolbar: Search, Category, Month, Year, Sort */}
        <div className="rounded-2xl mb-5 flex flex-col lg:flex-row gap-3 items-center">
          {/* Search Input tetap sama */}
          <div className="relative w-full lg:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Cari artikel..."
              className="pl-10 h-11 bg-white dark:bg-slate-950 border-none focus-visible:ring-orange-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {/* Filter Kategori - Diubah ke min-w agar tidak terpotong */}
            <Select value={activeCategory} onValueChange={setActiveCategory}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[180px] h-11 bg-white dark:bg-slate-950 border-none px-3">
                <Tag className="w-4 h-4 mr-2 text-orange-500 shrink-0" />
                <div className="truncate flex-1 text-left">
                  <SelectValue placeholder="Kategori" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filter Bulan - Diubah ke min-w */}
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[160px] h-11 bg-white dark:bg-slate-950 border-none px-3">
                <CalendarDays className="w-4 h-4 mr-2 text-orange-500 shrink-0" />
                <div className="truncate flex-1 text-left">
                  <SelectValue placeholder="Bulan" />
                </div>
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

            {/* Filter Tahun - Lebar disesuaikan */}
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[130px] h-11 bg-white dark:bg-slate-950 border-none px-3">
                <Calendar className="w-4 h-4 mr-2 text-orange-500 shrink-0" />
                <div className="truncate flex-1 text-left">
                  <SelectValue placeholder="Tahun" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Tahun</SelectItem>
                {years.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort Filter - Lebar disesuaikan */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-auto sm:min-w-[140px] h-11 bg-white dark:bg-slate-950 border-none px-3">
                <ArrowUpDown className="w-4 h-4 mr-2 text-orange-500 shrink-0" />
                <div className="truncate flex-1 text-left">
                  <SelectValue placeholder="Urutkan" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="oldest">Terlama</SelectItem>
                <SelectItem value="title-az">Judul (A-Z)</SelectItem>
              </SelectContent>
            </Select>

            {/* Reset Button */}
            {(searchQuery ||
              activeCategory !== "all" ||
              selectedMonth !== "all" ||
              selectedYear !== "all" ||
              sortBy !== "newest") && (
              <Button
                variant="ghost"
                onClick={resetFilters}
                className="text-slate-400 hover:text-orange-500 h-11 px-3"
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Grid Layout */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredPosts.map((post) => (
              <Link
                href={`/blog/${post.id}`}
                key={post.id}
                className="group block h-full"
              >
                <Card className="flex flex-col h-full border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 group-hover:border-orange-500/50 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-orange-500/5 pt-0 pb-0 gap-0">
                  <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white backdrop-blur border-none font-bold">
                      {post.category}
                    </Badge>
                  </div>
                  <CardHeader className="p-5 pb-2">
                    <div className="flex items-center gap-4 text-[11px] text-slate-400 uppercase tracking-wider mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-orange-500" />
                        {new Date(post.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      {/* <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-orange-500" />{" "}
                        {post.readTime}
                      </span> */}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-orange-500 transition-colors line-clamp-2 leading-tight">
                      {post.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="px-5 py-2 flex-grow">
                    <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="p-5 pt-4 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-7 w-7 border border-slate-100 dark:border-slate-800">
                        <AvatarImage src={post.authorAvatar} />
                        <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {post.author}
                      </span>
                    </div>
                    <div className="p-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-orange-500 group-hover:text-white transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-50 dark:bg-orange-900/20 mb-6">
              <Search className="w-10 h-10 text-orange-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Oops! Tidak ditemukan
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-8">
              Kami tidak bisa menemukan artikel dengan kriteria tersebut.
            </p>
            <Button
              onClick={resetFilters}
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8"
            >
              Tampilkan Semua Artikel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
