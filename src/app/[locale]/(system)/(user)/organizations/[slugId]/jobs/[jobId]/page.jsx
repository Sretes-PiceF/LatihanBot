"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { Search, Loader2 } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useDateFormatter } from "@/utils/formatDate";

export default function JobApplicantsPage() {
  const { locale, jobId } = useParams();

  const [job, setJob] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const { formatDate } = useDateFormatter();

  const tabs = [
    { id: "Semua", label: "Semua" },
    { id: "Pengajuan", label: "Pengajuan" },
    { id: "Direview", label: "Direview" },
    { id: "Seleksi", label: "Seleksi" },
    { id: "Aktif", label: "Aktif" },
    { id: "Ditolak", label: "Ditolak" },
    { id: "Selesai", label: "Selesai" },
  ];

  // Mapping untuk FILTER (UI -> DB)
  const statusMap = {
    Pengajuan: "pending",
    Direview: "in_review",
    Seleksi: "selection",
    Aktif: "active",
    Ditolak: "rejected",
    Selesai: "completed",
  };

  const loadData = async () => {
    try {
      const [resJob, resUsers, resCan] = await Promise.all([
        fetch(`/${locale}/api/interships`),
        fetch(`/${locale}/api/users`),
        fetch(`/${locale}/api/candidates?jobId=${jobId}`),
      ]);

      const jobsArr = await resJob.json();
      const usersRes = await resUsers.json();
      const cansArr = await resCan.json();

      const usersArr = usersRes.data || [];
      setJob(jobsArr.find((j) => j.id === Number(jobId)));

      const merged = cansArr.map((can) => ({
        ...can,
        user: usersArr.find((u) => u.id === can.userId),
      }));

      setCandidates(merged);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [jobId, locale]);

  const handleStatusUpdate = async (candidateId, newStatus) => {
    setUpdatingId(candidateId);
    try {
      const response = await fetch(`/${locale}/api/candidates/${candidateId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        setCandidates((prev) =>
          prev.map((c) =>
            c.id === candidateId ? { ...c, status: newStatus } : c,
          ),
        );
        toast.success("Status diperbarui");
      } else {
        throw new Error();
      }
    } catch (err) {
      toast.error("Gagal menyimpan perubahan");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCandidates = useMemo(() => {
    return candidates.filter((can) => {
      const matchesName = can.user?.name
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());
      if (statusFilter === "Semua") return matchesName;
      return matchesName && can.status === statusMap[statusFilter];
    });
  }, [candidates, searchQuery, statusFilter]);

  // Fungsi helper untuk menentukan warna background berdasarkan status
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-orange-100 text-[#FF6B00]";
      case "Rejected":
        return "bg-red-100 text-red-600";
      case "Active":
        return "bg-green-100 text-green-600";
      case "Completed":
        return "bg-gray-100 text-gray-600";
      case "in_review":
        return "bg-blue-100 text-blue-600";
      case "Selection":
        return "bg-purple-100 text-purple-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  const handleOpenMemberProfile = (user) => {
    if (!user) return;
    const userSlug = user.slug || user.name.toLowerCase().replace(/\s+/g, "-");
    window.open(`/${locale}/members/${userSlug}-${user.id}`, "_blank");
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="min-h-screen bg-white pb-20 font-sans">
      <main className="max-w-full mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gray-900">
            {job?.title || "Daftar Pelamar"}
          </h1>
        </div>

        <div className="relative w-full md:w-80 mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari nama..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-50/50 border-gray-200"
          />
        </div>

        {/* TABS */}
        <div className="relative mb-8 border-b border-gray-100">
          <div className="flex gap-10 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`pb-4 px-1 text-sm font-bold transition-all relative whitespace-nowrap ${
                  statusFilter === tab.id ? "text-[#FF6B00]" : "text-slate-400"
                }`}
              >
                {tab.label}
                {statusFilter === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FF6B00] rounded-t-sm" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/30">
              <TableRow>
                <TableHead className="w-[30%] text-gray-500 font-bold uppercase text-[11px]">
                  Kandidat
                </TableHead>
                <TableHead className="text-gray-500 font-bold uppercase text-[11px]">
                  Tanggal Daftar
                </TableHead>
                <TableHead className="w-[200px] text-gray-500 font-bold uppercase text-[11px] text-right">
                  Ubah Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((can) => (
                  <TableRow
                    key={can.id}
                    className="hover:bg-orange-50/10 transition-colors"
                  >
                    <TableCell
                      className="cursor-pointer group"
                      onClick={() => handleOpenMemberProfile(can.user)}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-gray-100">
                          <AvatarImage src={can.user?.avatar} />
                          <AvatarFallback className="bg-orange-50 text-[#FF6B00]">
                            {can.user?.name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm group-hover:text-[#FF6B00]">
                            {can.user?.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {can.user?.username}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-sm text-gray-500">
                      {formatDate(can.applied_at)}
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end items-center gap-2">
                        {updatingId === can.id && (
                          <Loader2 className="w-3 h-3 animate-spin text-[#FF6B00]" />
                        )}

                        <Select
                          disabled={updatingId === can.id}
                          // Pastikan value ini sama dengan salah satu value di SelectItem
                          value={can.status}
                          onValueChange={(val) =>
                            handleStatusUpdate(can.id, val)
                          }
                        >
                          <SelectTrigger
                            className={`w-[80px] h-8 text-[11px] font-bold uppercase rounded-lg border-none shadow-none focus:ring-0 justify-center gap-2 ${getStatusStyle(can.status)}`}
                          >
                            {/* SelectValue akan secara otomatis mencari label di SelectItem yang cocok dengan value */}
                            <SelectValue placeholder="Pilih Status" />
                          </SelectTrigger>
                          <SelectContent className="text-xs font-sans">
                            <SelectItem value="pending">Pengajuan</SelectItem>
                            <SelectItem value="in_review">Direview</SelectItem>
                            <SelectItem value="selection">Seleksi</SelectItem>
                            <SelectItem value="active">Aktif</SelectItem>
                            <SelectItem value="rejected">Ditolak</SelectItem>
                            <SelectItem value="completed">Selesai</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="py-20 text-center text-gray-400 text-sm"
                  >
                    Data tidak ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
