"use client";

import React, { useEffect, useState } from "react";
import { Plus, Search, Loader2 } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";
import { ProjectCard } from "@/components/page/project/project-card";

// Fungsi helper untuk membuat slug manual dari nama project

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
            Project Saya
          </h2>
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
          </div>
        )}
      </div>
    </div>
  );
}
