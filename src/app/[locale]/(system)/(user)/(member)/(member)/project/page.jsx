"use client";

import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { ProjectCard } from "@/components/page/project/project-card";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const { locale } = useLang();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const sessionData = localStorage.getItem("session_user");
      if (sessionData) {
        try {
          const parsedSession = JSON.parse(sessionData);
          if (parsedSession && parsedSession.id) {
            setUserId(parsedSession.id);
          } else {
            setLoading(false);
          }
        } catch (error) {
          console.error("Gagal memparsing session_user:", error);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    }
  }, []);

  // ProjectsPage.js
  useEffect(() => {
    if (!userId) return;

    const fetchProjectsAndOrgs = async () => {
      try {
        setLoading(true);

        // 1. Ambil semua data project
        const res = await fetch(`/${locale}/api/project?userId=${userId}`);
        const json = await res.json();
        const projectList = Array.isArray(json.data) ? json.data : [];

        // 2. Cari ID organisasi yang UNIK saja (biar tidak request berulang untuk ID yang sama)
        const uniqueOrgIds = [
          ...new Set(
            projectList
              .map((p) => p.idorganization)
              .filter((id) => id !== null && id !== undefined),
          ),
        ];

        // 3. Fetch data organisasi hanya untuk ID yang unik
        const orgMap = {}; // Ini akan jadi "kamus" { id: data_organisasi }

        await Promise.all(
          uniqueOrgIds.map(async (id) => {
            try {
              const orgRes = await fetch(
                `/${locale}/api/organization?id=${id}`,
              );
              const orgJson = await orgRes.json();

              // Simpan ke dalam kamus (lookup table)
              if (orgJson && orgJson.data) {
                orgMap[id] = orgJson.data;
              } else if (orgJson && orgJson.name) {
                orgMap[id] = orgJson;
              }
            } catch (err) {
              console.error(`Gagal fetch org ID ${id}:`, err);
            }
          }),
        );

        // 4. Gabungkan data: Masukkan data organisasi dari "kamus" ke masing-masing project
        const projectsWithOrg = projectList.map((project) => {
          const orgData = orgMap[project.idorganization];
          return {
            ...project,
            organization: orgData || { name: "Tanpa Organisasi" },
          };
        });

        setProjects(projectsWithOrg);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectsAndOrgs();
  }, [locale, userId]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#1d2125] text-[#9fadbc] p-4 md:p-8 font-sans">
      <div className="lg:max-w-7xl mx-auto">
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
          <>
            {projects.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {projects.map((project) => (
                  <ProjectCard key={project.id} data={project} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-gray-500 gap-2">
                <p>Tidak ada project yang diikuti.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
