"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import { Search, Plus, Lock, User, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";

export default function TemplateLayout({ children }) {
  const [templates, setTemplates] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);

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
  const router = useRouter();
  const pathname = usePathname();

  const currentOrgId = id;
  const currentId = params.templateId;

  // 1. Fetch Daftar Template
  const fetchTemplates = () => {
    fetch(`/${locale}/api/templates`)
      .then((res) => res.json())
      .then((data) => {
        setTemplates(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTemplates();
  }, [locale, pathname]);

  const filteredTemplates = useMemo(() => {
    // FILTER UTAMA: Hanya ambil yang sistem (null) ATAU milik organisasi ini
    let list = templates.filter((t) => {
      return (
        t.created_by === null || String(t.created_by) === String(currentOrgId)
      );
    });

    // FILTER TAB: Berdasarkan kategori yang dipilih
    if (activeTab === "system") {
      list = list.filter((t) => t.created_by === null);
    } else if (activeTab === "custom") {
      list = list.filter((t) => t.created_by !== null);
    }

    // FILTER PENCARIAN
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.subject.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [templates, searchQuery, activeTab, currentOrgId]);

  return (
    <div className="flex h-screen w-full bg-[#fcfcfc] overflow-hidden">
      {/* --- SIDEBAR KIRI --- */}
      <div className="w-[350px] lg:w-[400px] flex flex-col border-r border-orange-100 bg-white shrink-0 h-full font-sans">
        <div className="p-4 border-b border-orange-100 flex flex-col gap-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-orange-600">
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                Templates
              </h1>
            </div>
            <Button
              onClick={() =>
                router.push(
                  `/${locale}/organizations/${slug}-${id}/mail-templates/new`,
                )
              }
              size="sm"
              className="bg-orange-600 hover:bg-orange-700 h-8 w-8 p-0 rounded-sm shadow-lg shadow-orange-100"
            >
              <Plus size={16} />
            </Button>
          </div>

          <div className="flex p-1 bg-orange-50/50 rounded-lg gap-1 border border-orange-100/50">
            {["all", "system", "custom"].map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "white" : "ghost"}
                size="sm"
                className={`flex-1 text-[11px] h-7 capitalize transition-all ${activeTab === tab ? "bg-white shadow-sm text-orange-600 font-bold" : "text-slate-500 hover:text-orange-600"}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "all"
                  ? "Semua"
                  : tab === "system"
                    ? "Sistem"
                    : "Kustom"}
              </Button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-orange-300" />
            <Input
              placeholder="Cari template..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-orange-50/30 border-orange-100 h-8 text-xs focus-visible:ring-orange-500"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          {loading ? (
            <div className="p-10 text-center">
              <Loader2 className="animate-spin mx-auto text-orange-500" />
            </div>
          ) : (
            <div className="flex flex-col">
              {filteredTemplates.length === 0 ? (
                <div className="p-10 text-center text-slate-400 text-xs italic">
                  Template tidak ditemukan
                </div>
              ) : (
                filteredTemplates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() =>
                      router.push(
                        `/${locale}/organizations/${slug}-${id}/mail-templates/${template.id}`,
                      )
                    }
                    className={`relative flex flex-col px-6 py-5 border-b border-orange-50 cursor-pointer transition-all ${
                      currentId === String(template.id)
                        ? "bg-orange-50 shadow-[inset_4px_0_0_#ea580c]"
                        : "hover:bg-orange-50/30 bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span
                        className={`text-sm font-bold truncate max-w-[220px] ${currentId === String(template.id) ? "text-orange-900" : "text-slate-700"}`}
                      >
                        {template.name}
                      </span>
                      {template.created_by === null ? (
                        <Lock size={12} className="text-orange-200" />
                      ) : (
                        <User size={12} className="text-orange-400" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1 italic font-medium">
                      {template.subject}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* --- SISI KANAN --- */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden relative h-full">
        {children}
      </div>
    </div>
  );
}
