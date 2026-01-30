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
  Loader2,
  Trash2,
  Eye,
  Check,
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
import { cn } from "@/lib/utils";
import { useLang } from "@/components/LanguageProvider";

export default function MyBlogPage() {
  const { locale } = useLang();
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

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
    <div className="max-w-7xl mx-auto p-6 space-y-6 bg-[#F9FAFB] min-h-screen">
      {/* 1. FILTER BAR - Perbaikan agar teks tidak kepotong */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full md:w-[280px]">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <Input
            placeholder="Cari judul artikel..."
            className="pl-9 h-9 bg-white border-gray-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="h-9 border-gray-200 bg-white min-w-fit whitespace-nowrap"
            >
              <Tag className="mr-2 h-4 w-4 text-orange-500" />
              <span>Kategori</span>
              {selectedCategories.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {selectedCategories.length}
                </Badge>
              )}
              <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[200px] p-0" align="start">
            <Command>
              <CommandInput placeholder="Cari..." />
              <CommandList>
                <CommandEmpty>Kosong.</CommandEmpty>
                <CommandGroup>
                  {categories.map((cat) => (
                    <CommandItem key={cat} onSelect={() => toggleCategory(cat)}>
                      <div
                        className={cn(
                          "mr-2 flex h-4 w-4 items-center justify-center rounded border border-primary",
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

        <Select value={monthFilter} onValueChange={setMonthFilter}>
          <SelectTrigger className="h-9 w-fit min-w-[140px] bg-white border-gray-200 whitespace-nowrap">
            <Calendar className="mr-2 h-4 w-4 text-orange-500" />
            <SelectValue placeholder="Pilih Bulan" />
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
          <SelectTrigger className="h-9 w-fit min-w-[120px] bg-white border-gray-200 whitespace-nowrap">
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
          <SelectTrigger className="h-9 w-fit min-w-[130px] bg-white border-gray-200 whitespace-nowrap">
            <ArrowUpDown className="mr-2 h-4 w-4 text-orange-500" />
            <SelectValue placeholder="Urutkan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Terbaru</SelectItem>
            <SelectItem value="oldest">Terlama</SelectItem>
          </SelectContent>
        </Select>

        <div className="ml-auto">
          <Button
            asChild
            className="bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold h-9 px-6"
          >
            <Link href={`/${locale}/my-blogs/create`} prefetch={false}>
              <Plus className="mr-2 h-5 w-5" /> TAMBAH ARTIKEL
            </Link>
          </Button>
        </div>
      </div>

      {/* 2. TABS SECTION */}
      <div className="border-b border-gray-200">
        <div className="flex gap-8 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "pb-3 px-1 text-sm font-bold transition-all relative whitespace-nowrap",
                statusFilter === tab.id
                  ? "text-[#ff6b00]"
                  : "text-gray-400 hover:text-gray-600",
              )}
            >
              {tab.label}
              {statusFilter === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#ff6b00] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 3. BLOG LIST - Layout Card Solid & Compact */}
      <div className="flex flex-col gap-4">
        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        ) : filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="relative flex bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow h-[155px]"
            >
              {/* Garis Aksen Orange - Solid & Tegas */}
              <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-[#ff6b00] z-10" />

              {/* Gambar (Sisi Kiri) */}
              <div className="w-[220px] min-w-[220px] h-full bg-gray-100">
                <img
                  src={blog.image || "/placeholder-blog.jpg"}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Konten (Sisi Kanan) */}
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-1.5 text-orange-500 text-[11px] font-bold">
                      <Calendar size={13} />
                      {new Date(blog.date || blog.createdAt).toLocaleDateString(
                        "id-ID",
                        { day: "2-digit", month: "short", year: "numeric" },
                      )}
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] font-bold uppercase py-0.5",
                        blog.status === "public"
                          ? "bg-green-50 text-green-600 border-green-100"
                          : "bg-gray-50 text-gray-500 border-gray-200",
                      )}
                    >
                      {blog.status === "public" ? "Aktif" : blog.status}
                    </Badge>
                  </div>

                  <h3 className="text-[17px] font-extrabold text-slate-800 line-clamp-1 mt-1">
                    {blog.title}
                  </h3>

                  <p className="text-gray-500 text-[13px] line-clamp-2 leading-relaxed mt-1">
                    {blog.subtitle || "Tidak ada deskripsi singkat."}
                  </p>
                </div>

                {/* Footer Tanpa Profil - Hanya Meta & Tombol Aksi */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-slate-400 text-[11px] font-bold uppercase tracking-tight">
                    <span className="flex items-center gap-1">
                      <Tag size={12} className="text-orange-400" /> #
                      {blog.category || "General"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} /> {blog.views || 0} views
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-[11px] font-bold border-gray-200 hover:bg-orange-50 hover:text-orange-600"
                      onClick={() =>
                        router.push(
                          `/${locale}/my-blogs/${blog.slug || blog.id}/edit`,
                        )
                      }
                    >
                      <Edit2 size={12} className="mr-1.5" /> EDIT
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-[11px] font-bold border-gray-200 text-red-500 hover:bg-red-50 hover:border-red-100"
                    >
                      <Trash2 size={12} className="mr-1.5" /> HAPUS
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200 text-gray-400 font-bold text-xs uppercase tracking-widest">
            Data tidak ditemukan
          </div>
        )}
      </div>
    </div>
  );
}
