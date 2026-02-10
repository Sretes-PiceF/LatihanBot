"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { slugify } from "@/utils/slugify";
import Link from "next/link";

export function ProjectCard({ data }) {
  const { locale } = useLang();
  const [viewMode, setViewMode] = useState("organization");

  const projectSlug = slugify(data.nama_project || "project");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedMode = localStorage.getItem("maganghub_view_mode");
      if (savedMode) {
        setViewMode(savedMode);
      }
    }
  }, []);

  return (
    <Link
      href={`/${locale}/project/${projectSlug}/${data.id}`}
      className="block h-full"
    >
      <div className="group relative w-full h-full overflow-hidden rounded-md bg-slate-100 dark:bg-[#1d2125] shadow-sm hover:shadow-md hover:brightness-105 transition-all duration-200 active:scale-95 border border-transparent hover:border-orange-500/30 flex flex-col">
        <div className="relative h-24 sm:h-28 w-full overflow-hidden shrink-0">
          {data.bg_image ? (
            <img
              src={data.bg_image}
              alt={data.nama_project}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-orange-600/40 via-[#1d2125] to-[#2c333a]"></div>
          )}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
        </div>

        <div className="bg-white dark:bg-[#17191c] p-3 flex flex-col flex-1 justify-center">
          <h3 className="text-sm font-bold text-gray-800 dark:text-[#b6c2cf] truncate group-hover:text-orange-600 transition-colors">
            {data.nama_project}
          </h3>

          {/* Menampilkan Nama Organisasi */}
          {viewMode === "personal" && (
            <div className="mt-1 flex items-center">
              <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">
                {/* Mengambil name dari objek organization yang kita tambahkan di ProjectsPage */}
                {data.organization?.name || "Memuat..."}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
