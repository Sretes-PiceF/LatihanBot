"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Loader2,
  Users,
  Plus,
  Search,
  ArrowRight,
  X,
  Filter,
} from "lucide-react";
import Link from "next/link";

export default function GroupPage() {
  const params = useParams();
  const locale = params?.locale;
  const orgId = params?.id;

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [formData, setFormData] = useState({ title: "", description: "" });

  const fetchGroups = async () => {
    try {
      const response = await fetch(
        `/${locale}/api/groups?organizationId=${orgId}`,
      );
      if (!response.ok) throw new Error("Gagal memuat data");
      const data = await response.json();
      setGroups(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const activeOrgData = localStorage.getItem("maganghub_active_org");
    if (activeOrgData) {
      try {
        const parsedData = JSON.parse(activeOrgData);
        if (["owner", "admin"].includes(parsedData.role?.toLowerCase())) {
          setIsOwner(true);
        }
      } catch (e) {
        console.error("Error parsing role", e);
      }
    }
    if (orgId) fetchGroups();
  }, [locale, orgId]);

  const filteredGroups = useMemo(() => {
    return groups
      .filter((group) => {
        const content = `${group.title} ${group.description}`.toLowerCase();
        return content.includes(searchQuery.toLowerCase());
      })
      .sort((a, b) => {
        if (sortBy === "newest")
          return new Date(b.created_at) - new Date(a.created_at);
        if (sortBy === "oldest")
          return new Date(a.created_at) - new Date(b.created_at);
        if (sortBy === "alphabetical") return a.title.localeCompare(b.title);
        return 0;
      });
  }, [groups, searchQuery, sortBy]);

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`/${locale}/api/groups`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, organizationId: orgId }),
      });
      if (!res.ok) throw new Error("Gagal");
      setFormData({ title: "", description: "" });
      setIsDialogOpen(false);
      fetchGroups();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[450px] w-full flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-[#ff5a00]" />
        <p className="text-slate-400 text-sm font-medium tracking-wide">
          Memuat grup...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight sm:text-3xl">
            Grup Komunitas
          </h1>
        </div>

        {isOwner && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#ff5a00] hover:bg-[#e65100] text-white rounded-lg px-6 h-11 shadow-sm">
                <Plus className="h-5 w-5 mr-2" />
                Buat Grup
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleCreateGroup}>
                <DialogHeader>
                  <DialogTitle>Tambah Grup Baru</DialogTitle>
                  <DialogDescription>
                    Buat ruang diskusi baru untuk tim Anda.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Nama Grup</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Contoh: Tim Creative"
                      className="focus-visible:ring-[#ff5a00]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="desc">Deskripsi</Label>
                    <Textarea
                      id="desc"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      placeholder="Jelaskan tujuan grup ini..."
                      className="min-h-[100px] focus-visible:ring-[#ff5a00]"
                      required
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    className="w-full bg-[#ff5a00] hover:bg-[#e65100]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Menyimpan..." : "Buat Grup"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filter Section */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari grup..."
            className="pl-10 h-9 border-slate-200 focus-visible:ring-[#ff5a00]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[180px] h-11 border-slate-200">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <SelectValue placeholder="Urutkan" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Terbaru</SelectItem>
            <SelectItem value="oldest">Terlama</SelectItem>
            <SelectItem value="alphabetical">Nama (A-Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid Clean & Optimal */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGroups.map((group) => (
          <Link
            key={group.id}
            href={`groups/${group.id}`}
            className="group h-full"
          >
            <Card className="h-full border border-slate-200 bg-white transition-all duration-300  hover:shadow-md rounded-xl overflow-hidden relative">
              <CardHeader className="px-5 flex flex-row items-start gap-4 space-y-0">
                {/* 1. Area Gambar/Icon: Ukuran pas, rounded rapi, tidak gepeng */}
                <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 border border-gray-100 rounded-xl overflow-hidden bg-white p-0.5 flex items-center justify-center shadow-sm dark:bg-slate-950 dark:border-slate-800">
                  {group.profile_image ? (
                    <img
                      src={group.profile_image}
                      alt={group.title}
                      className="w-full h-full object-contain bg-white rounded-lg"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        // Fallback ke parent div agar icon muncul
                        e.currentTarget.parentElement.classList.remove(
                          "bg-white",
                        );
                      }}
                    />
                  ) : (
                    <Users className="w-6 h-6 text-[#ff5a00]" />
                  )}
                </div>

                {/* 2. Konten Teks: Title tegas, Deskripsi dibatasi (clamp) */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <h3 className="font-bold text-slate-900 text-base truncate group-hover:text-[#ff5a00] transition-colors">
                    {group.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-1 leading-relaxed">
                    {/* Jika ada deskripsi pakai deskripsi, jika tidak pakai fallback */}
                    {group.description || "Grup Diskusi"}
                  </p>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredGroups.length === 0 && (
        <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="bg-white p-4 rounded-full shadow-sm mb-4">
              <Search className="h-8 w-8 text-slate-200" />
            </div>
            <h3 className="text-slate-900 font-bold text-lg">
              Grup tidak ditemukan
            </h3>
            <p className="text-slate-500 text-sm mt-1 max-w-xs text-center">
              Coba kata kunci lain atau buat grup baru.
            </p>
            {searchQuery && (
              <Button
                variant="link"
                className="mt-4 text-[#ff5a00]"
                onClick={() => setSearchQuery("")}
              >
                Hapus Pencarian
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
