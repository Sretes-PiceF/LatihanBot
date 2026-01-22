"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Loader2,
  Calendar,
  Tag,
  ArrowUpDown,
  ChevronDown,
  ShieldCheck,
  Check,
  X,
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

  const generateSlug = (text) => {
    if (!text) return "";
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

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
    <div className="p-6 max-w-[1400px] mx-auto space-y-6 min-h-screen">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative w-full md:w-[260px]">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={16}
            />
            <Input
              placeholder="Cari artikel..."
              className="pl-9 h-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="h-10 border-dashed w-fit min-w-[120px] justify-start"
              >
                <Tag className="mr-2 h-4 w-4 text-orange-500 shrink-0" />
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

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-10 w-fit min-w-[150px]">
              <ShieldCheck className="mr-2 h-4 w-4 text-orange-500" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="public">Public</SelectItem>
              <SelectItem value="private">Private</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>

          <Select value={monthFilter} onValueChange={setMonthFilter}>
            <SelectTrigger className="h-10 w-fit min-w-[150px]">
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
            <SelectTrigger className="h-10 w-fit min-w-[130px]">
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
            <SelectTrigger className="h-10 w-fit min-w-[130px]">
              <ArrowUpDown className="mr-2 h-4 w-4 text-orange-500" />
              <SelectValue placeholder="Urutkan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Terbaru</SelectItem>
              <SelectItem value="oldest">Terlama</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button asChild className="bg-[#F04E30] hover:bg-[#d63d22] shrink-0">
          <Link href={`/${locale}/my-blogs/create`}>
            <Plus className="mr-2 h-4 w-4" /> TAMBAH ARTIKEL
          </Link>
        </Button>
      </div>

      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50 font-black text-[10px] uppercase text-muted-foreground">
                <th className="h-12 px-6 text-left whitespace-nowrap">
                  Judul Artikel
                </th>
                <th className="h-12 px-6 text-center whitespace-nowrap">
                  Status
                </th>
                <th className="h-12 px-6 text-center whitespace-nowrap">
                  Stats
                </th>
                <th className="h-12 px-6 text-center whitespace-nowrap">
                  Tanggal
                </th>
                <th className="h-12 px-6 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="h-48 text-center">
                    <Loader2 className="animate-spin mx-auto text-orange-500" />
                  </td>
                </tr>
              ) : filteredBlogs.length > 0 ? (
                filteredBlogs.map((blog) => {
                  const currentSlug = blog.slug || generateSlug(blog.title);

                  return (
                    <tr
                      key={blog.id}
                      onClick={() =>
                        router.push(`/${locale}/my-blogs/${currentSlug}`)
                      }
                      className="hover:bg-muted/50 transition-colors cursor-pointer group"
                    >
                      <td className="px-6 py-4 min-w-[300px]">
                        <p className="font-bold text-foreground group-hover:text-[#F04E30] transition-colors line-clamp-1">
                          {blog.title}
                        </p>
                        <div className="flex gap-2 items-center mt-1 text-[11px] text-muted-foreground">
                          <Badge variant="outline" className="px-1 py-0">
                            {blog.category || "Uncategorized"}
                          </Badge>
                          <span className="line-clamp-1">{blog.subtitle}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <StatusBadge status={blog.status} />
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">
                        <div className="flex items-center justify-center gap-1.5">
                          <Eye size={14} /> {blog.views || 0}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground text-xs whitespace-nowrap">
                        {new Date(
                          blog.date || blog.createdAt,
                        ).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div
                          className="flex items-center justify-end gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:text-orange-500"
                            onClick={(e) => {
                              e.stopPropagation(); // Penting
                              router.push(
                                `/${locale}/my-blogs/${currentSlug}/${blog.id}/edit`,
                              );
                            }}
                          >
                            <Edit2 size={14} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="h-48 text-center text-muted-foreground font-medium uppercase text-xs"
                  >
                    Tidak ada artikel
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const s = status?.toLowerCase();
  let className = "text-[10px] font-bold uppercase tracking-wider px-2";
  if (s === "public")
    className += " bg-green-50 text-green-700 border-green-200";
  if (s === "private") className += " bg-blue-50 text-blue-700 border-blue-200";
  if (s === "pending")
    className += " bg-yellow-50 text-yellow-700 border-yellow-200";
  return (
    <Badge variant="outline" className={className}>
      {status}
    </Badge>
  );
}
