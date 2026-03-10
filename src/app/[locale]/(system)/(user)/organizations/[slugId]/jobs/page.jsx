"use client";

import React, { useState, use, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Users,
  MapPin,
  Plus,
  Search,
  Briefcase,
  Loader2,
  Clock,
  Calendar,
  Edit3,
  Trash2, // Icon Hapus
  MoreHorizontal, // Icon Titik 3
  Eye,
  Share, // Icon Lihat (Opsional untuk dropdown)
} from "lucide-react";

// Import Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLang } from "@/components/LanguageProvider";
import { useParams } from "next/navigation";

export default function OwnerJobPage() {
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

  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `/${locale}/api/interships?organization_id=${id}`,
        );
        if (!response.ok) throw new Error("Failed to fetch data");
        const allData = await response.json();

        const companyJobs = allData.filter(
          (job) => String(job.organization_id) === String(id),
        );
        setJobs(companyJobs);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, [locale, id]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = job.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      let matchesTab = true;
      if (activeTab === "Aktif")
        matchesTab = job.is_hiring === true && !job.is_draft && !job.is_review;
      if (activeTab === "Nonaktif")
        matchesTab = job.is_hiring === false && !job.is_draft && !job.is_review;
      if (activeTab === "Dalam Review") matchesTab = job.is_review === true;
      if (activeTab === "Draft") matchesTab = job.is_draft === true;
      return matchesTab && matchesSearch;
    });
  }, [jobs, activeTab, searchQuery]);

  const tabItems = ["Semua", "Aktif", "Nonaktif", "Dalam Review", "Draft"];

  // Placeholder function untuk handle delete
  const handleDelete = (jobId) => {
    if (confirm("Apakah Anda yakin ingin menghapus lowongan ini?")) {
      console.log("Delete job:", jobId);
      // Tambahkan logika API delete di sini
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-slate-900">
      <main className="max-w-7xl mx-auto px-4 py-10">
        {/* TOP BAR: SEARCH & BUTTON */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          <div className="relative w-full md:w-96">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul lowongan..."
              className="pl-10 bg-white border-slate-200 focus-visible:ring-orange-500"
            />
          </div>

          <Button
            asChild
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold w-full md:w-auto"
          >
            <Link
              href={`/${locale}/organizations/${slug}-${id}/jobs/create`}
              prefetch={false}
            >
              <Plus className="mr-2 h-4 w-4" strokeWidth={3} />
              Buat Lowongan
            </Link>
          </Button>
        </div>

        {/* NAVIGATION TABS (Glints Style) */}
        <div className="flex gap-8 border-b border-slate-200 mb-8 overflow-x-auto no-scrollbar">
          {tabItems.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold transition-all relative whitespace-nowrap px-1 ${
                activeTab === tab
                  ? "text-orange-600"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* LIST DATA LOWONGAN */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-48 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card
                  key={job.id}
                  className="border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden group pb-0"
                >
                  <CardContent className="relative pt-0">
                    {/* Status Badge using Shadcn Badge */}
                    <div className="absolute top-6 right-6">
                      <Badge
                        variant="outline"
                        className={
                          job.is_draft
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : job.is_review
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-green-50 text-green-700 border-green-200"
                        }
                      >
                        {job.is_draft
                          ? "Draft"
                          : job.is_review
                            ? "Review"
                            : "Aktif"}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-5 group-hover:text-orange-600 transition-colors pr-20">
                      {job.title}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-slate-500 text-sm">
                        <Clock size={16} className="text-slate-400" />
                        <span className="font-medium">Penuh Waktu</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500 text-sm">
                        <MapPin size={16} className="text-slate-400" />
                        <span className="font-medium">{job.work_location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500 text-sm">
                        <Calendar size={16} className="text-slate-400" />
                        <span className="font-medium">
                          Diedit pada:{" "}
                          {new Date(
                            job.posted_at || Date.now(),
                          ).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
                    {job.is_draft ? (
                      // === JIKA STATUS DRAFT ===
                      <>
                        <Button
                          variant="outline"
                          className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={() => handleDelete(job.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Hapus
                        </Button>
                        <Button
                          asChild
                          className="bg-orange-500 hover:bg-orange-600 text-white font-bold"
                        >
                          <Link
                            href={`/${locale}/organizations/${slug}-${id}/jobs/edit/${job.id}`}
                            prefetch={false}
                          >
                            <Edit3 className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </Button>
                      </>
                    ) : (
                      // === JIKA STATUS BUKAN DRAFT (Aktif/Review/Nonaktif) ===
                      <>
                        <Button
                          variant="outline"
                          className="border-slate-300 text-slate-700 hover:bg-slate-100"
                          asChild
                        >
                          {/* Ganti href sesuai rute kelola kandidat Anda */}
                          <Link
                            href={`/${locale}/organizations/${slug}-${id}/jobs/${job.id}/`}
                            prefetch={false}
                          >
                            <Users className="mr-2 h-4 w-4" />
                            Kelola Kandidat
                          </Link>
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                            >
                              <MoreHorizontal className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/${locale}/organizations/${slug}-${id}/jobs/edit/${job.id}`}
                                className="cursor-pointer w-full flex items-center"
                                prefetch={false}
                              >
                                <Edit3 className="mr-2 h-4 w-4" />
                                Edit Lowongan
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/${locale}/jobs/${job.id}`} // Link ke detail public (opsional)
                                className="cursor-pointer w-full flex items-center"
                                prefetch={false}
                              >
                                <Share className="mr-2 h-4 w-4" />
                                Bagikan
                              </Link>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </>
                    )}
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="bg-white border border-dashed border-slate-300 py-24 rounded-2xl text-center">
                <Briefcase size={48} className="mx-auto text-slate-200 mb-4" />
                <h3 className="text-slate-800 font-bold text-lg">
                  Tidak ada lowongan
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  Mulai dengan membuat lowongan baru untuk mencari kandidat
                  terbaik.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
