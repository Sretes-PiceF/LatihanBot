"use client";

import React, { useEffect, useState } from "react";
import { Plus, Loader2, FolderKanban, ClipboardList } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";
import { slugify } from "@/utils/slugify";

// Shadcn UI Imports
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProjectsView({ orgId, userId }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useLang();

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/${locale}/api/project?orgId=${orgId}&userId=${userId}`,
        );
        const json = await res.json();
        setProjects(json.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    if (orgId && userId) fetchProjects();
  }, [locale, orgId, userId]);

  return (
    <div className="w-full space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
            <FolderKanban className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Proyek Aktif
            </h2>
            <p className="text-xs text-slate-500">
              Daftar papan kerja proyek yang sedang Anda kerjakan
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        /* Loading State with Shadcn Skeletons */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden border-slate-200">
              <Skeleton className="h-24 w-full rounded-none" />
              <CardContent className="p-3 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : projects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} data={project} locale={locale} />
          ))}

          {/* Action Card: Create New */}
          <Card className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 hover:border-orange-500/50 cursor-pointer transition-all h-[155px] group">
            <div className="flex flex-col items-center gap-2">
              <div className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group-hover:scale-110 transition-transform shadow-sm">
                <Plus className="w-5 h-5 text-slate-400 group-hover:text-orange-500" />
              </div>
              <span className="text-xs font-semibold text-slate-500 group-hover:text-orange-600 uppercase tracking-wider">
                Papan Baru
              </span>
            </div>
          </Card>
        </div>
      ) : (
        /* Empty State with Shadcn Card */
        <Card className="border-2 border-dashed bg-slate-50/50 dark:bg-slate-900/20 py-12">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-4 bg-white dark:bg-slate-900 rounded-full shadow-sm border">
              <FolderKanban className="w-10 h-10 text-slate-300" />
            </div>
            <div className="max-w-[300px] space-y-1">
              <p className="font-bold text-slate-700 dark:text-slate-200">
                Belum ada proyek didelegasikan
              </p>
              <p className="text-xs text-slate-500">
                Hubungi pembimbing industri untuk mulai menetapkan papan kerja
                atau proyek baru.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ProjectCard({ data, locale }) {
  const projectSlug = slugify(data.nama_project || "project");

  return (
    <Link href={`/${locale}/tasks/${projectSlug}/${data.id}`}>
      <Card className="group overflow-hidden border-slate-200 dark:border-slate-800 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer">
        {/* Cover Image Area */}
        <div className="relative h-24 w-full overflow-hidden">
          {data.bg_image ? (
            <img
              src={data.bg_image}
              alt={data.nama_project}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-orange-500 to-orange-700"></div>
          )}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors"></div>

          {/* Badge Overlay */}
          <div className="absolute top-2 right-2">
            <Badge
              variant="secondary"
              className="bg-white/90 dark:bg-slate-950/80 backdrop-blur-sm text-[10px] font-bold"
            >
              PROJECT
            </Badge>
          </div>
        </div>

        {/* Info Area */}
        <CardContent className="p-4 space-y-3">
          <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate group-hover:text-orange-600 transition-colors">
            {data.nama_project}
          </CardTitle>

          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <ClipboardList className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium uppercase tracking-tight">
              {data.tasks_count || 0} Tugas Aktif
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
