"use client";

import React, { useEffect, useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";
import { slugify } from "@/utils/slugify"; // Menggunakan utilitas slugify proyek Anda

export default function ProjectsView({ orgId, userId }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useLang();

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        // Fetch project berdasarkan orgId dan userId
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
    <div className="w-full text-[#9fadbc] font-sans">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#9fadbc]">
          Proyek Aktif
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="animate-spin text-orange-500" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} data={project} locale={locale} />
          ))}

          
        </div>
      )}
    </div>
  );
}

function ProjectCard({ data, locale }) {
  // Buat slug manual dari nama project
  const projectSlug = slugify(data.nama_project || "project");

  return (
    <Link href={`/${locale}/tasks/${projectSlug}/${data.id}`}>
      <div className="group relative w-full overflow-hidden rounded-md bg-slate-100 dark:bg-[#1d2125] shadow-md hover:brightness-110 cursor-pointer transition-all active:scale-95 border border-transparent hover:border-orange-500/30">
        <div className="relative h-20 w-full overflow-hidden">
          {data.bg_image ? (
            <img
              src={data.bg_image}
              alt={data.nama_project}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-orange-600/40 via-[#1d2125] to-[#2c333a]"></div>
          )}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        <div className="bg-white dark:bg-[#17191c] p-2">
          <h3 className="text-xs font-bold text-black dark:text-[#b6c2cf] truncate group-hover:text-orange-500 transition-colors">
            {data.nama_project}
          </h3>
        </div>
      </div>
    </Link>
  );
}
