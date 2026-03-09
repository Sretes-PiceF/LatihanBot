"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MoreHorizontal, Search, Filter, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function JobApplicantsPage() {
  const { locale, slug, id: orgId, jobId } = useParams();
  const router = useRouter();

  const [job, setJob] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  // Ubah default filter agar sesuai dengan label baru
  const [statusFilter, setStatusFilter] = useState("Semua");

  // Opsi Tab sesuai Gambar
  const tabs = [
    { id: "Semua", label: "Semua" },
    { id: "Pengajuan", label: "Pengajuan" },
    { id: "Direview", label: "Direview" },
    { id: "Seleksi", label: "Seleksi" },
    { id: "Aktif", label: "Aktif" },
    { id: "Ditolak", label: "Ditolak" },
    { id: "Selesai", label: "Selesai" },
  ];

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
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

    loadData();
  }, [jobId, locale]);

  const filteredCandidates = useMemo(() => {
    return candidates.filter((can) => {
      const matchesName = can.user?.name
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());

      // Logika mapping sederhana jika status di DB berbeda dengan label UI
      if (statusFilter === "Semua") return matchesName;

      // Contoh mapping (sesuaikan dengan status di database Anda)
      const statusMap = {
        Pengajuan: "Pending",
        Direview: "in_review",
        Seleksi: "Selection",
        Aktif: "Active",
        Ditolak: "Rejected",
        Selesai: "Completed",
      };

      return matchesName && can.status === statusMap[statusFilter];
    });
  }, [candidates, searchQuery, statusFilter]);

  const handleOpenMemberProfile = (user) => {
    if (!user) return;
    const userSlug = user.slug || user.name.toLowerCase().replace(/\s+/g, "-");
    const url = `/${locale}/members/${userSlug}/${user.id}`;
    window.open(url, "_blank");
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            {job?.title || "Daftar Pelamar"}
          </h1>
          <p className="text-sm text-gray-500">
            Kelola kandidat yang mendaftar
          </p>
        </div>

        {/* Search Bar Sederhana */}
        <div className="relative w-full md:w-80 mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari nama pelamar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-50/50 border-gray-200 focus-visible:ring-[#FF6B00]"
          />
        </div>

        {/* TABS SEPERTI DI GAMBAR */}
        <div className="relative mb-8 border-b border-gray-100">
          <div className="flex gap-10 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`pb-4 px-1 text-sm font-bold transition-all relative whitespace-nowrap ${
                  statusFilter === tab.id
                    ? "text-[#FF6B00]"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {tab.label}
                {/* Indicator Line */}
                {statusFilter === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FF6B00] rounded-t-sm" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Applicants Table */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/30">
              <TableRow>
                <TableHead className="w-[350px] text-gray-500 font-bold uppercase text-[11px] tracking-wider">
                  Kandidat
                </TableHead>
                <TableHead className="text-gray-500 font-bold uppercase text-[11px] tracking-wider">
                  Tanggal Daftar
                </TableHead>
                <TableHead className="text-gray-500 font-bold uppercase text-[11px] tracking-wider">
                  Status
                </TableHead>
                <TableHead className="text-right text-gray-500 font-bold uppercase text-[11px] tracking-wider">
                  Opsi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((can) => (
                  <TableRow
                    key={can.id}
                    onClick={() => handleOpenMemberProfile(can.user)}
                    className="hover:bg-orange-50/30 transition-colors cursor-pointer group"
                  >
                    <TableCell>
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
                            {can.user?.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {new Date(can.applied_at).toLocaleDateString(locale, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase border-none
                        ${can.status === "Pending" ? "bg-orange-100 text-[#FF6B00]" : "bg-blue-100 text-blue-600"}
                      `}
                      >
                        {can.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-400"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => handleOpenMemberProfile(can.user)}
                            >
                              Lihat Profil
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-[#FF6B00]">
                              Terima
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              Tolak
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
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
