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
  Filter,
  Calendar,
  ChevronRight,
  ArrowDownWideNarrow,
} from "lucide-react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function GroupPage() {
  const params = useParams();
  const slugId = params?.slugId;
  const { t, locale } = useLang();
  const parts = slugId
    ? typeof slugId === "string"
      ? slugId.split("-")
      : []
    : [];
  const orgId = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const slug = parts.slice(0, -1).join("-"); // Gabungkan sisanya sebagai slug

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [formData, setFormData] = useState({ title: "", description: "" });

  const fetchData = async () => {
    try {
      setLoading(true);
      // Tambahkan fetch users di sini
      const [resGroups, resJoined, resUsers] = await Promise.all([
        fetch(`/${locale}/api/groups?organizationId=${orgId}`),
        fetch(`/${locale}/api/groups/joined`),
        fetch(`/${locale}/api/users`), // Ambil data semua user
      ]);

      if (!resGroups.ok || !resJoined.ok || !resUsers.ok)
        throw new Error("Gagal memuat data");

      const groupsData = await resGroups.json();
      const joinedData = await resJoined.json();
      const usersResponse = await resUsers.json();

      // Sesuaikan jika struktur API user Anda dibungkus dalam { data: [...] }
      const usersData = usersResponse.data || usersResponse;

      const finalGroups = Array.isArray(groupsData)
        ? groupsData.map((group) => {
            // Hitung jumlah anggota
            const memberCount = Array.isArray(joinedData)
              ? joinedData.filter((j) => j.groupId === group.id).length
              : 0;

            // Cari nama lengkap user berdasarkan managed_by ID
            const manager = Array.isArray(usersData)
              ? usersData.find((u) => String(u.id) === String(group.managed_by))
              : null;

            return {
              ...group,
              memberCount: memberCount,
              managerName: manager ? manager.name : "Admin", // Simpan nama lengkap
            };
          })
        : [];

      setGroups(finalGroups);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Cek role dari localStorage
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
    if (orgId) fetchData();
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
      if (!res.ok) throw new Error("Gagal membuat grup");
      setFormData({ title: "", description: "" });
      setIsDialogOpen(false);
      fetchData(); // Refresh data setelah create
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
          Memuat data grup...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight sm:text-3xl">
            Group
          </h1>
        </div>

        {isOwner && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#ff5a00] hover:bg-[#e65100] text-white rounded-lg px-6 h-11 shadow-sm transition-all active:scale-95">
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
                      placeholder="Contoh: Engineering Team"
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

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari nama atau deskripsi grup..."
            className="pl-10 h-11 border-slate-200 focus-visible:ring-[#ff5a00] rounded-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[200px] h-11 border-slate-200 rounded-lg">
            <div className="flex items-center gap-2">
              <ArrowDownWideNarrow className="h-4 w-4 text-slate-400" />
              <SelectValue placeholder="Urutkan" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Paling Baru</SelectItem>
            <SelectItem value="oldest">Paling Lama</SelectItem>
            <SelectItem value="alphabetical">Nama (A-Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group) => (
          <Link
            key={group.id}
            href={`groups/${group.id}`}
            className="group flex"
            prefetch={false}
          >
            <Card className="flex flex-col w-full border border-slate-200 bg-white transition-all duration-300 hover:shadow-lg hover:border-[#ff5a00]/30 rounded-xl overflow-hidden py-0">
              <CardContent className="p-5 flex flex-col h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 flex-shrink-0 border border-slate-100 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-[#ff5a00]/5 transition-colors">
                    {group.profile_image ? (
                      <img
                        src={group.profile_image}
                        alt={group.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <Users className="w-6 h-6 text-[#ff5a00]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-base truncate group-hover:text-[#ff5a00] transition-colors mb-1">
                      {group.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Users className="h-3 w-3 text-slate-400" />
                      <p className="text-[11px] font-semibold text-slate-500 truncate">
                        <span className="text-[#ff5a00]">
                          {group.managerName}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-6 flex-grow">
                  {group.description || "Grup komunitas internal organisasi."}
                </p>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-4 text-slate-500">
                    <div
                      className="flex items-center gap-1.5"
                      title="Jumlah Anggota"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span className="text-xs font-semibold">
                        {group.memberCount} {/* Data dari /api/groups/joined */}
                      </span>
                    </div>
                    <div
                      className="flex items-center gap-1.5"
                      title="Tanggal Dibuat"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="text-xs">
                        {new Date(group.created_at).toLocaleDateString(
                          locale === "id" ? "id-ID" : "en-US",
                          { month: "short", year: "numeric" },
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="text-[#ff5a00] opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                    <ChevronRight className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredGroups.length === 0 && (
        <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50 rounded-2xl">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <div className="bg-white p-5 rounded-full shadow-sm mb-4">
              <Search className="h-10 w-10 text-slate-200" />
            </div>
            <h3 className="text-slate-900 font-bold text-lg">
              {searchQuery ? "Hasil tidak ditemukan" : "Belum ada grup"}
            </h3>
            <p className="text-slate-500 text-sm mt-1 max-w-xs text-center leading-relaxed">
              {searchQuery
                ? `Pencarian "${searchQuery}" tidak membuahkan hasil.`
                : "Organisasi belum memiliki grup diskusi publik."}
            </p>
            {searchQuery && (
              <Button
                variant="ghost"
                className="mt-4 text-[#ff5a00] hover:bg-[#ff5a00]/5"
                onClick={() => setSearchQuery("")}
              >
                Reset Pencarian
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
