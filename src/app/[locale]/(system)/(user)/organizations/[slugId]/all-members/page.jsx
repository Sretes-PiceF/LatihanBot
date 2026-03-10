"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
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
import {
  Loader2,
  UserPlus,
  Search,
  Trash2,
  Filter,
  X,
  MoreHorizontal,
  Shield,
  ShieldCheck,
  User,
  ExternalLink,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { slugify } from "@/utils/slugify";

export default function AllMembersPage() {
  const params = useParams();
  const slugId = params?.slugId;
  const { t, locale } = useLang();
  const parts = slugId
    ? typeof slugId === "string"
      ? slugId.split("-")
      : []
    : [];
  const id = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const slug = parts.slice(0, -1).join("-"); // Gabungkan sisanya sebagai slug

  const [membersList, setMembersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [formData, setFormData] = useState({
    email: "",
    role: "member",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resRoles, resUsers] = await Promise.all([
        fetch(`/${locale}/api/roles`),
        fetch(`/${locale}/api/users`),
      ]);

      const rolesData = await resRoles.json();
      const usersDataRaw = await resUsers.json();

      const rolesArray = Array.isArray(rolesData) ? rolesData : [];
      const usersArray = Array.isArray(usersDataRaw)
        ? usersDataRaw
        : usersDataRaw.users || usersDataRaw.data || [];

      // Filter role yang hanya milik organisasi ini
      const filteredRoles = rolesArray.filter(
        (role) => role.organizationId === parseInt(id),
      );

      // Mapping data persis seperti logika di CompanyDetailPage
      const combinedData = filteredRoles.map((role) => {
        const userDetail = usersArray.find((u) => u.id === role.userId);
        return {
          id: role.id, // ID Role
          userId: role.userId,
          role: role.role,
          joined_at: role.joined_at || new Date().toISOString(),
          // Data User (Mengikuti format CompanyDetailPage)
          userName: userDetail ? userDetail.name : `User ${role.userId}`,
          userUsername:
            userDetail?.username || userDetail?.email?.split("@")[0] || "user",
          userSlug: slugify(userDetail?.name),
          userImage:
            userDetail?.image ||
            userDetail?.profile_image ||
            userDetail?.avatar ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(userDetail?.name || "U")}`,
          userEmail: userDetail ? userDetail.email : "",
        };
      });

      setMembersList(combinedData);
    } catch (error) {
      console.error("Gagal mengambil data anggota:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const activeOrgData = localStorage.getItem("maganghub_active_org");
    if (activeOrgData) {
      try {
        const parsedData = JSON.parse(activeOrgData);
        const userRole = parsedData.role?.toLowerCase();
        if (userRole === "owner" || userRole === "admin") {
          setIsOwner(true);
        }
      } catch (e) {
        console.error("Error parsing role", e);
      }
    }
    if (id) fetchData();
  }, [id, locale]);

  const filteredMembers = useMemo(() => {
    return membersList
      .filter((member) => {
        const searchText =
          `${member.userName} ${member.userEmail} ${member.userUsername}`.toLowerCase();
        const matchesSearch = searchText.includes(searchQuery.toLowerCase());
        const matchesRole =
          filterRole === "all" ||
          member.role.toLowerCase() === filterRole.toLowerCase();
        return matchesSearch && matchesRole;
      })
      .sort((a, b) => {
        if (sortBy === "newest")
          return new Date(b.joined_at) - new Date(a.joined_at);
        if (sortBy === "oldest")
          return new Date(a.joined_at) - new Date(b.joined_at);
        if (sortBy === "name") return a.userName.localeCompare(b.userName);
        return 0;
      });
  }, [membersList, searchQuery, filterRole, sortBy]);

  const handleAddMember = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch(`/${locale}/api/roles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          role: formData.role,
          organizationId: parseInt(id),
        }),
      });
      if (!response.ok) throw new Error("Gagal menambahkan anggota");
      setIsDialogOpen(false);
      setFormData({ email: "", role: "member" });
      fetchData();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setFilterRole("all");
    setSortBy("newest");
  };

  const getRoleIcon = (role) => {
    switch (role.toLowerCase()) {
      case "owner":
        return <ShieldCheck className="w-3.5 h-3.5 mr-1" />;
      case "admin":
        return <Shield className="w-3.5 h-3.5 mr-1" />;
      default:
        return <User className="w-3.5 h-3.5 mr-1" />;
    }
  };

  if (loading) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#ff5a00]" />
        <p className="text-sm text-slate-400 font-medium">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Anggota Organisasi
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Kelola peran dan akses anggota di {membersList.length} total akun.
          </p>
        </div>

        {isOwner && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#ff5a00] hover:bg-[#e65100] text-white shadow-sm font-medium transition-all">
                <UserPlus className="h-4 w-4 mr-2" />
                Undang Anggota
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <form onSubmit={handleAddMember}>
                <DialogHeader>
                  <DialogTitle>Undang Anggota Baru</DialogTitle>
                  <DialogDescription>
                    Kirim undangan bergabung ke email calon anggota.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Alamat Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@perusahaan.com"
                      className="focus-visible:ring-[#ff5a00]"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Peran (Role)</Label>
                    <Select
                      value={formData.role}
                      onValueChange={(v) =>
                        setFormData({ ...formData, role: v })
                      }
                    >
                      <SelectTrigger className="focus:ring-[#ff5a00]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="member">Member</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="owner">Owner</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    className="w-full bg-[#ff5a00] hover:bg-[#e65100]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Mengirim..." : "Kirim Undangan"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Tools Section */}
      <div className="flex flex-col lg:flex-row gap-3 items-center justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari berdasarkan nama, email, atau username..."
            className="pl-9 h-10 border-slate-200 focus-visible:ring-[#ff5a00] bg-white shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 w-full lg:w-auto">
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-full lg:w-[150px] h-10 border-slate-200 shadow-sm bg-white text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <Filter className="h-3.5 w-3.5" />
                <SelectValue placeholder="Role" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Role</SelectItem>
              <SelectItem value="owner">Owner</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="member">Member</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-[160px] h-10 border-slate-200 shadow-sm bg-white text-sm">
              <SelectValue placeholder="Urutkan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Terbaru</SelectItem>
              <SelectItem value="oldest">Terlama</SelectItem>
              <SelectItem value="name">Nama (A-Z)</SelectItem>
            </SelectContent>
          </Select>

          {(searchQuery || filterRole !== "all" || sortBy !== "newest") && (
            <Button
              variant="outline"
              onClick={resetFilters}
              size="icon"
              className="h-10 w-10 shrink-0 text-slate-500 hover:text-[#ff5a00] hover:border-[#ff5a00] hover:bg-[#fff5f0]"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Main Table Content */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[45%]">
                  Profil Anggota
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Peran / Role
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Tanggal Bergabung
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="group hover:bg-[#fffcfa] transition-colors duration-150"
                  >
                    {/* Kolom Nama & Avatar (Gaya Anggota Persis Company Detail) */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10 border border-slate-100 flex-shrink-0">
                          <AvatarImage
                            src={member.userImage}
                            alt={member.userName}
                            className="object-cover"
                          />
                          <AvatarFallback className="bg-orange-50 text-orange-600 font-bold text-sm">
                            {member.userName.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate">
                            {member.userName}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            @{member.userUsername}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Kolom Role */}
                    <td className="px-6 py-4">
                      <div
                        className={`
                        inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold border uppercase tracking-tight
                        ${
                          member.role.toLowerCase() === "owner"
                            ? "bg-purple-50 text-purple-700 border-purple-200"
                            : member.role.toLowerCase() === "admin"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-slate-50 text-slate-600 border-slate-200"
                        }
                      `}
                      >
                        {getRoleIcon(member.role)}
                        {member.role}
                      </div>
                    </td>

                    {/* Kolom Tanggal */}
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                      {new Date(member.joined_at).toLocaleDateString(locale, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Kolom Aksi */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/${locale}/members/${member.userSlug}-${member.userId}`}
                          prefetch={false}
                        >
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-[#ff5a00]"
                            title="Lihat Profil"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>

                        {isOwner && member.role.toLowerCase() !== "owner" && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                className="h-8 w-8 p-0 text-slate-400 hover:text-slate-600"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="text-red-600 focus:text-red-600 cursor-pointer">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Hapus Anggota
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-24 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="bg-slate-50 p-4 rounded-full mb-3 border border-slate-100">
                        <Search className="h-8 w-8 text-slate-300" />
                      </div>
                      <h3 className="text-slate-900 font-medium text-lg">
                        Tidak ada anggota ditemukan
                      </h3>
                      <p className="text-slate-500 text-sm mt-1 max-w-xs mx-auto">
                        Coba sesuaikan filter atau kata kunci pencarian Anda.
                      </p>
                      <Button
                        variant="link"
                        onClick={resetFilters}
                        className="mt-2 text-[#ff5a00]"
                      >
                        Reset Filter
                      </Button>
                    </div>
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
