"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  FileText,
  Clock,
  Lock,
  Globe,
  MoreHorizontal,
  Loader2,
  AlertCircle,
  Calendar,
  Tag,
  ArrowUpDown,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export default function MyBlogPage() {
  const { locale } = useLang();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // Tambahan state filter status
  const [currentUser, setCurrentUser] = useState(null);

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
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [locale]);

  const getStatusBadge = (status) => {
    const base =
      "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider";
    switch (status?.toLowerCase()) {
      case "public":
        return (
          <span
            className={`${base} bg-green-50 text-green-600 border border-green-100`}
          >
            Public
          </span>
        );
      case "private":
        return (
          <span
            className={`${base} bg-blue-50 text-blue-600 border border-blue-100`}
          >
            Private
          </span>
        );
      case "pending":
        return (
          <span
            className={`${base} bg-yellow-50 text-yellow-600 border border-yellow-100`}
          >
            Pending
          </span>
        );
      default:
        return (
          <span
            className={`${base} bg-gray-50 text-gray-500 border border-gray-100`}
          >
            Draft
          </span>
        );
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const isOwner = blog.authorId === currentUser?.id;
    const matchesSearch = blog.title
      ?.toLowerCase()
      .includes(search.toLowerCase());
    // Logika filter status
    const matchesStatus =
      statusFilter === "all" ||
      blog.status?.toLowerCase() === statusFilter.toLowerCase();

    return isOwner && matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-4 min-h-screen">
      {/* FILTER BAR & ACTION BUTTON */}
      <div className="flex flex-wrap items-center gap-2 dark:bg-neutral-900 rounded-xl dark:border-neutral-800">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="Cari artikel..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border dark:border-neutral-800 bg-transparent focus:ring-1 focus:ring-orange-500 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2">
          <FilterButton
            icon={<Tag size={14} className="text-orange-500" />}
            label="Kategori"
          />

          {/* Filter Status (Fungsional) */}
          <div className="relative group">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-9 pr-8 py-2 rounded-lg border dark:border-neutral-800 bg-transparent hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300 outline-none cursor-pointer"
            >
              <option value="all">Semua Status</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
              <option value="pending">Pending</option>
              <option value="draft">Draft</option>
            </select>
            <ShieldCheck
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none"
            />
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

          <FilterButton
            icon={<Calendar size={14} className="text-orange-500" />}
            label="Bulan"
            hasArrow
          />
          <FilterButton
            icon={<Calendar size={14} className="text-orange-500" />}
            label="Tahun"
            hasArrow
          />
          <FilterButton
            icon={<ArrowUpDown size={14} className="text-orange-500" />}
            label="Terbaru"
            hasArrow
          />
        </div>

        {/* Action Button */}
        <Link
          href={`/${locale}/blogs/create`}
          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F04E30] hover:bg-[#d63d22] text-white font-bold text-xs uppercase tracking-widest transition-all"
        >
          <Plus size={16} /> Tambah Artikel
        </Link>
      </div>

      {/* SIMPLE TABLE */}
      <div className="bg-white dark:bg-neutral-900 border dark:border-neutral-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-900">
                <th className="px-6 py-3 text-[10px] font-black uppercase text-gray-400">
                  Judul Artikel
                </th>
                <th className="px-6 py-3 text-[10px] font-black uppercase text-gray-400 text-center">
                  Status
                </th>
                <th className="px-6 py-3 text-[10px] font-black uppercase text-gray-400 text-center">
                  Stats
                </th>
                <th className="px-6 py-3 text-[10px] font-black uppercase text-gray-400 text-center">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-[10px] font-black uppercase text-gray-400 text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-neutral-800 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-20 text-center">
                    <Loader2 className="animate-spin mx-auto text-orange-50" />
                  </td>
                </tr>
              ) : filteredBlogs.length > 0 ? (
                filteredBlogs.map((blog) => (
                  <tr
                    key={blog.id}
                    className="hover:bg-gray-50/50 dark:hover:bg-neutral-800/30"
                  >
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900 dark:text-white line-clamp-1">
                        {blog.title}
                      </p>
                      <p className="text-[11px] text-gray-400 line-clamp-1">
                        {blog.subtitle || blog.excerpt}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {getStatusBadge(blog.status)}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-500 font-medium">
                      <div className="flex items-center justify-center gap-1">
                        <Eye size={12} /> {blog.views || 0}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-500 font-medium text-xs">
                      {new Date(blog.date || blog.createdAt).toLocaleDateString(
                        "id-ID",
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-gray-400">
                        <button className="hover:text-orange-500">
                          <Edit2 size={14} />
                        </button>
                        <button className="hover:text-red-500">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="py-20 text-center text-gray-400 text-xs font-bold uppercase tracking-widest"
                  >
                    Data tidak ditemukan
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

// Sub-component untuk tombol filter agar kode lebih bersih
function FilterButton({ icon, label, hasArrow }) {
  return (
    <button className="flex items-center gap-2 px-3 py-2 rounded-lg border dark:border-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300">
      {icon}
      <span>{label}</span>
      {hasArrow && <ChevronDown size={14} className="text-gray-400 ml-1" />}
    </button>
  );
}
