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
  Mail,
  Filter,
  X,
} from "lucide-react";

export default function AllMembersPage() {
  const params = useParams();
  const { locale, id } = params;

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

      const filteredRoles = rolesArray.filter(
        (role) => role.organizationId === parseInt(id),
      );

      const combinedData = filteredRoles.map((role) => {
        const userDetail = usersArray.find((u) => u.id === role.userId);
        return {
          ...role,
          userName: userDetail ? userDetail.name : `User ${role.userId}`,
          userEmail: userDetail ? userDetail.email : "-",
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
        const matchesSearch = `${member.userName} ${member.userEmail}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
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

  if (loading) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#ff5a00]" />
        <p className="text-sm text-slate-400 font-medium">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Anggota Tim</h1>
          <p className="text-slate-500 text-sm mt-1">
            Kelola akses dan peran anggota di organisasi Anda.
          </p>
        </div>

        {isOwner && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#ff5a00] hover:bg-[#e65100] text-white rounded-full px-6 transition-all duration-200">
                <UserPlus className="h-4 w-4 mr-2" />
                Tambah Anggota
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <form onSubmit={handleAddMember}>
                <DialogHeader>
                  <DialogTitle>Undang Anggota</DialogTitle>
                  <DialogDescription>
                    Kirim undangan bergabung melalui email.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="contoh: budi@perusahaan.com"
                      className="focus-visible:ring-[#ff5a00]"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Pilih Peran</Label>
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
                    {isSubmitting ? "Memproses..." : "Kirim Undangan"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Simplified Search & Filter Bar */}
      <div className="flex flex-col lg:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari berdasarkan nama atau email..."
            className="pl-10 border-slate-200 focus-visible:ring-[#ff5a00] bg-white h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-[140px] h-11 border-slate-200">
              <div className="flex items-center gap-2">
                <Filter className="h-3.5 w-3.5 text-slate-400" />
                <SelectValue placeholder="Role" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Peran</SelectItem>
              <SelectItem value="owner">Owner</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="member">Member</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px] h-11 border-slate-200">
              <SelectValue placeholder="Urutkan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Paling Baru</SelectItem>
              <SelectItem value="oldest">Paling Lama</SelectItem>
              <SelectItem value="name">Nama (A-Z)</SelectItem>
            </SelectContent>
          </Select>

          {(searchQuery || filterRole !== "all" || sortBy !== "newest") && (
            <Button
              variant="ghost"
              onClick={resetFilters}
              className="h-11 px-3 text-slate-400 hover:text-[#ff5a00]"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Clean Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 uppercase tracking-wider">
                  Nama Lengkap
                </th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 uppercase tracking-wider">
                  Peran
                </th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 uppercase tracking-wider">
                  Bergabung Pada
                </th>
                {isOwner && (
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 uppercase tracking-wider text-right">
                    Aksi
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-[#fff5f0] flex items-center justify-center text-[#ff5a00] font-semibold text-sm border border-[#ffeadf]">
                          {member.userName.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-900">
                            {member.userName}
                          </span>
                          <span className="text-xs text-slate-500">
                            {member.userEmail}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          member.role.toLowerCase() === "owner"
                            ? "bg-orange-50 text-orange-700 border-orange-100"
                            : member.role.toLowerCase() === "admin"
                              ? "bg-slate-100 text-slate-700 border-slate-200"
                              : "bg-white text-slate-600 border-slate-200"
                        }`}
                      >
                        {member.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(member.joined_at).toLocaleDateString(locale, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    {isOwner && (
                      <td className="px-6 py-4 text-right">
                        {member.role.toLowerCase() !== "owner" && (
                          <button className="text-slate-400 hover:text-red-500 transition-colors p-1">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={isOwner ? 4 : 3}
                    className="px-6 py-16 text-center"
                  >
                    <div className="flex flex-col items-center max-w-xs mx-auto">
                      <div className="bg-slate-50 p-3 rounded-full mb-3">
                        <Search className="h-6 w-6 text-slate-300" />
                      </div>
                      <p className="text-slate-900 font-medium">
                        Hasil tidak ditemukan
                      </p>
                      <p className="text-slate-500 text-sm mt-1">
                        Coba ubah kata kunci atau hapus filter untuk melihat
                        semua anggota.
                      </p>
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
