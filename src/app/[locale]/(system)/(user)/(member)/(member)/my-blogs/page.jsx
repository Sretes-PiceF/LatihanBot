"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Edit2,
  Calendar,
  Tag,
  ArrowUpDown,
  ChevronDown,
  ShieldCheck,
  Check,
  Loader2,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";

export default function MyBlogPage() {
  const { locale } = useLang();
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  // Filters State
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [monthFilter, setMonthFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const tabs = [
    { id: "all", label: "Semua" },
    { id: "public", label: "Aktif" },
    { id: "private", label: "Nonaktif" },
    { id: "pending", label: "Dalam Review" },
    { id: "draft", label: "Draft" },
  ];

  useEffect(() => {
    const session = localStorage.getItem("session_user");
    if (session) {
      try {
        setCurrentUser(JSON.parse(session));
      } catch (err) {
        console.error("Gagal parse session_user:", err);
      }
    }

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/${locale}/api/blog`);
        if (!response.ok) throw new Error("Gagal mengambil data blog");
        const json = await response.json();
        setBlogs(json.data || json);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [locale]);

  // Extract filters options
  const categories = useMemo(() => {
    const cats = blogs.map((b) => b.category).filter(Boolean);
    return Array.from(new Set(cats));
  }, [blogs]);

  const years = useMemo(() => {
    const yrs = blogs.map((b) => new Date(b.date || b.createdAt).getFullYear());
    return Array.from(new Set(yrs)).sort((a, b) => b - a);
  }, [blogs]);

  const months = [
    { val: "0", label: "Januari" },
    { val: "1", label: "Februari" },
    { val: "2", label: "Maret" },
    { val: "3", label: "April" },
    { val: "4", label: "Mei" },
    { val: "5", label: "Juni" },
    { val: "6", label: "Juli" },
    { val: "7", label: "Agustus" },
    { val: "8", label: "September" },
    { val: "9", label: "Oktober" },
    { val: "10", label: "November" },
    { val: "11", label: "Desember" },
  ];

  const filteredBlogs = useMemo(() => {
    return blogs
      .filter((blog) => {
        const isOwner = blog.authorId === currentUser?.id;
        if (!isOwner) return false;

        const dateObj = new Date(blog.date || blog.createdAt);
        const matchesSearch = blog.title
          ?.toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus =
          statusFilter === "all" ||
          blog.status?.toLowerCase() === statusFilter.toLowerCase();
        const matchesCategory =
          selectedCategories.length === 0 ||
          selectedCategories.includes(blog.category);
        const matchesMonth =
          monthFilter === "all" ||
          dateObj.getMonth().toString() === monthFilter;
        const matchesYear =
          yearFilter === "all" ||
          dateObj.getFullYear().toString() === yearFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesCategory &&
          matchesMonth &&
          matchesYear
        );
      })
      .sort((a, b) => {
        const dateA = new Date(a.date || a.createdAt);
        const dateB = new Date(b.date || b.createdAt);
        return sortBy === "newest" ? dateB - dateA : dateA - dateB;
      });
  }, [
    blogs,
    currentUser,
    search,
    statusFilter,
    selectedCategories,
    monthFilter,
    yearFilter,
    sortBy,
  ]);

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  return (
    <div className="max-w-[1400px] mx-auto p-6 space-y-6 bg-[#fcfdfe] min-h-screen">
      {/* FILTER BAR SECTION */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          {/* Search */}
          <div className="relative w-full md:w-[260px]">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={16}
            />
            <Input
              placeholder="Cari artikel..."
              className="pl-9 h-10 bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="h-10 border-dashed justify-start bg-white"
              >
                <Tag className="mr-2 h-4 w-4 text-orange-500" />
                <span>Kategori</span>
                {selectedCategories.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {selectedCategories.length}
                  </Badge>
                )}
                <ChevronDown className="ml-auto h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0" align="start">
              <Command>
                <CommandInput placeholder="Cari kategori..." />
                <CommandList>
                  <CommandEmpty>Tidak ada hasil.</CommandEmpty>
                  <CommandGroup>
                    {categories.map((cat) => (
                      <CommandItem
                        key={cat}
                        onSelect={() => toggleCategory(cat)}
                      >
                        <div
                          className={cn(
                            "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                            selectedCategories.includes(cat)
                              ? "bg-primary text-primary-foreground"
                              : "opacity-50 [&_svg]:invisible",
                          )}
                        >
                          <Check className="h-4 w-4" />
                        </div>
                        <span>{cat}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* Date & Sort Filters */}
          <Select value={monthFilter} onValueChange={setMonthFilter}>
            <SelectTrigger className="h-10 w-fit min-w-[130px] bg-white">
              <Calendar className="mr-2 h-4 w-4 text-orange-500" />
              <SelectValue placeholder="Bulan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Bulan</SelectItem>
              {months.map((m) => (
                <SelectItem key={m.val} value={m.val}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={yearFilter} onValueChange={setYearFilter}>
            <SelectTrigger className="h-10 w-fit min-w-[110px] bg-white">
              <Calendar className="mr-2 h-4 w-4 text-orange-500" />
              <SelectValue placeholder="Tahun" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Tahun</SelectItem>
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="h-10 w-fit min-w-[120px] bg-white">
              <ArrowUpDown className="mr-2 h-4 w-4 text-orange-500" />
              <SelectValue placeholder="Urutkan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Terbaru</SelectItem>
              <SelectItem value="oldest">Terlama</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          asChild
          className="bg-[#F04E30] hover:bg-[#d63d22] shrink-0 font-bold"
        >
          <Link href={`/${locale}/my-blogs/create`}>
            <Plus className="mr-2 h-4 w-4" /> TAMBAH ARTIKEL
          </Link>
        </Button>
      </div>

      {/* TABS SECTION */}
      <div className="border-b border-gray-200">
        <div className="flex gap-8 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "pb-3 px-1 text-sm font-bold transition-all relative whitespace-nowrap",
                statusFilter === tab.id
                  ? "text-[#F04E30]"
                  : "text-gray-500 hover:text-gray-700",
              )}
            >
              {tab.label}
              {statusFilter === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F04E30] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* BLOG LIST (IMAGE CARDS) */}
      <div className="space-y-5">
        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        ) : filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="flex flex-col md:flex-row bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all group relative"
            >
              {/* Image Section */}
              <div className="w-full md:w-[320px] lg:w-[400px] h-56 md:h-auto overflow-hidden">
                <img
                  src={blog.image || "/placeholder-blog.jpg"}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content Section */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#F04E30] text-[13px] font-semibold mb-3">
                    <Calendar size={14} />
                    {new Date(blog.date || blog.createdAt).toLocaleDateString(
                      "id-ID",
                      { day: "2-digit", month: "short", year: "numeric" },
                    )}
                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-3 line-clamp-2 leading-tight">
                    {blog.title}
                  </h3>

                  <p className="text-slate-500 text-sm md:text-base line-clamp-2 mb-4 font-medium leading-relaxed">
                    {blog.subtitle ||
                      blog.excerpt ||
                      "Panduan komprehensif mengenai topik ini..."}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <Tag size={14} /> #{blog.category || "General"}
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-slate-100">
                      <AvatarImage src={currentUser?.avatar} />
                      <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                        {currentUser?.name?.substring(0, 2) || "UN"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900">
                        {currentUser?.name || "Unknown"}
                      </span>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={blog.status} />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full hover:bg-slate-100 text-slate-400"
                      onClick={() =>
                        router.push(
                          `/${locale}/my-blogs/${blog.slug || blog.id}/edit`,
                        )
                      }
                    >
                      <Edit2 size={18} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full hover:bg-slate-100 text-slate-400"
                    >
                      <Bookmark size={18} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full hover:bg-slate-100 text-slate-400"
                    >
                      <MoreHorizontal size={18} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
            <p className="text-slate-400 font-bold uppercase tracking-widest">
              Data Tidak Ditemukan
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const s = status?.toLowerCase();
  let colorClass = "text-slate-400";
  if (s === "public" || s === "aktif") colorClass = "text-green-500";
  if (s === "pending") colorClass = "text-orange-500";
  if (s === "draft") colorClass = "text-blue-500";

  return (
    <span
      className={cn(
        "text-[11px] font-bold uppercase tracking-tight",
        colorClass,
      )}
    >
      {status}
    </span>
  );
}
