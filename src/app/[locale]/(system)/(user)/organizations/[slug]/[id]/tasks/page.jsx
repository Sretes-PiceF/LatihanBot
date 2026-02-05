"use client";

import React, { useEffect, useState } from "react";
import { Plus, Search, Loader2 } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

// Fungsi helper untuk membuat slug manual dari nama project
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Ganti spasi dengan -
    .replace(/[^\w-]+/g, "") // Hapus karakter non-word
    .replace(/--+/g, "-") // Ganti multiple - dengan single -
    .replace(/^-+/, "") // Hapus - di awal
    .replace(/-+$/, ""); // Hapus - di akhir
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useLang();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`/${locale}/api/project`);
        const json = await res.json();
        setProjects(json.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [locale]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#1d2125] text-[#9fadbc] p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#9fadbc]">
            Your Workspaces
          </h2>
          <button className="flex items-center gap-1.5 bg-[#a6c5e229] hover:bg-[#a6c5e23d] text-[#9fadbc] px-3 py-1.5 rounded-md text-xs font-medium transition-all">
            <Plus className="w-3.5 h-3.5" />
            New Board
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} data={project} />
            ))}

            <div className="flex items-center justify-center bg-[#a6c5e214] hover:bg-[#a6c5e229] rounded-md h-[90px] cursor-pointer transition-colors border-2 border-dashed border-transparent hover:border-orange-500/50">
              <span className="text-xs text-[#9fadbc]">Create new board</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ data }) {
  const { locale } = useLang();

  // Buat slug manual dari nama project
  const projectSlug = slugify(data.nama_project || "project");

  return (
    <Link
      // URL diarahkan ke /[locale]/task/[tasksSlug]/[tasksId]
      href={`tasks/${projectSlug}/${data.id}`}
    >
      <div className="group relative w-full overflow-hidden rounded-md bg-slate-100 dark:bg-[#1d2125] shadow-md hover:brightness-110 cursor-pointer transition-all active:scale-95 border border-transparent hover:border-chamber-500/30">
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
