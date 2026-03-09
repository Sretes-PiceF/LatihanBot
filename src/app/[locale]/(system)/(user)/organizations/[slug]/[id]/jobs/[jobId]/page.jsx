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
  const [statusFilter, setStatusFilter] = useState("All");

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
      const matchesStatus =
        statusFilter === "All" || can.status === statusFilter;
      return matchesName && matchesStatus;
    });
  }, [candidates, searchQuery, statusFilter]);

  // --- FUNGSI BARU: BUKA TAB BARU ---
  const handleOpenMemberProfile = (user) => {
    if (!user) return;
    // Pastikan data user memiliki slug, jika tidak ada bisa pakai fallback name atau id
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
    <div className="min-h-screen bg-slate-50/50 pb-20 font-sans">
      <main className="max-w-full mx-auto px-6 py-8">
        {/* Header Sederhana */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            {job?.title || "Daftar Pelamar"}
          </h1>
          <p className="text-sm text-gray-500">
            Kelola kandidat yang mendaftar
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-center">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Cari nama pelamar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white focus-visible:ring-[#FF6B00] border-gray-200"
            />
          </div>

          <div className="flex bg-gray-100 p-1 rounded-lg w-full md:w-auto overflow-x-auto">
            {["All", "Pending", "Interview", "Accepted", "Rejected"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap ${
                    statusFilter === status
                      ? "bg-white text-[#FF6B00] shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {status}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Applicants Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="w-[350px] text-gray-600 font-bold uppercase text-[11px] tracking-wider">
                  Kandidat
                </TableHead>
                <TableHead className="text-gray-600 font-bold uppercase text-[11px] tracking-wider">
                  Tanggal Daftar
                </TableHead>
                <TableHead className="text-gray-600 font-bold uppercase text-[11px] tracking-wider">
                  Status
                </TableHead>
                <TableHead className="text-right text-gray-600 font-bold uppercase text-[11px] tracking-wider">
                  Opsi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((can) => (
                  <TableRow
                    key={can.id}
                    // IMPLEMENTASI: Klik baris buka tab baru
                    onClick={() => handleOpenMemberProfile(can.user)}
                    className="hover:bg-orange-50/40 transition-colors cursor-pointer group"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-gray-100 flex-shrink-0">
                          <AvatarImage
                            src={can.user?.avatar}
                            className="object-cover aspect-square"
                          />
                          <AvatarFallback className="bg-orange-100 text-[#FF6B00]">
                            {can.user?.name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="overflow-hidden">
                          <p className="font-semibold text-gray-900 text-sm leading-tight group-hover:text-[#FF6B00] transition-colors">
                            {can.user?.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-1 truncate">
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
                        className={`
                        rounded-full px-3 py-0.5 text-[10px] font-bold uppercase border-none
                        ${can.status === "Pending" ? "bg-orange-100 text-[#FF6B00]" : "bg-blue-100 text-blue-600"}
                      `}
                      >
                        {can.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {/* Tetap pakai stopPropagation agar dropdown tidak memicu buka tab baru */}
                      <div onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-400 hover:text-[#FF6B00]"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="w-40 shadow-xl border-gray-200"
                          >
                            <DropdownMenuItem
                              onClick={() => handleOpenMemberProfile(can.user)}
                              className="text-sm cursor-pointer"
                            >
                              Lihat Profil Lengkap
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-sm text-[#FF6B00] cursor-pointer">
                              Terima Pelamar
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-sm text-red-600 cursor-pointer">
                              Tolak Pelamar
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
                    className="py-24 text-center text-gray-400 text-sm"
                  >
                    Tidak ada pelamar yang ditemukan.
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
