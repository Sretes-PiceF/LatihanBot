"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Trash2,
  MoreVertical,
  Save,
  Undo2,
  Code,
  Eye,
  ArrowLeft,
  Archive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function CreateTemplatePage() {
  const router = useRouter();
  const { locale, slug, id } = useParams();

  // State untuk data organisasi dari localStorage
  const [activeOrg, setActiveOrg] = useState(null);

  // State Form
  const [formData, setFormData] = useState({
    name: "Template Baru",
    subject: "Subjek Surat Default",
    html: "<h1>Halo {{nama_penerima}}</h1>\n<p>Ketik isi template Anda di sini...</p>",
  });

  // Ambil logo dan data organisasi dari localStorage
  useEffect(() => {
    const storedOrg = localStorage.getItem("maganghub_active_org");
    if (storedOrg) {
      try {
        setActiveOrg(JSON.parse(storedOrg));
      } catch (e) {
        console.error("Gagal parse active org:", e);
      }
    }
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch(`/${locale}/api/templates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, created_by: 1 }),
      });
      if (res.ok) {
        const result = await res.json();
        router.push(
          `/${locale}/organizations/${slug}/${id}/templates/${result.id}`,
        );
      }
    } catch (err) {
      console.error("Gagal menyimpan:", err);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      {/* CSS UNTUK RENDER TABEL & HTML (Sesuai detail mail) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
        .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
        .content-box-render th { background-color: #f8fafc; font-weight: 600; }
        .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #1e293b; }
        .content-box-render h2 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem; color: #1e293b; }
        .content-box-render p { margin-bottom: 1rem; line-height: 1.6; color: #334155; }
      `,
        }}
      />

      {/* Toolbar Atas - PERSIS Detail Mail */}
      <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white font-sans">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400"
            disabled
          >
            <Archive size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400"
            disabled
          >
            <Trash2 size={18} />
          </Button>
          <Separator orientation="vertical" className="h-6 mx-1" />
          <Button
            size="sm"
            className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm ml-2 font-semibold"
            onClick={handleSave}
          >
            <Save size={16} /> Simpan Template
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <MoreVertical size={18} />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-slate-50/30">
        <div className="flex flex-col pb-12">
          {/* Header Detail */}
          <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b">
            <div className="flex gap-4 w-full">
              <Avatar className="h-12 w-12 border bg-white">
                {/* Menampilkan Logo dari LocalStorage */}
                <AvatarImage
                  src={activeOrg?.image || activeOrg?.logo}
                  alt={activeOrg?.name}
                />
                <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                  {activeOrg?.name ? activeOrg.name.charAt(0) : "T"}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col w-full max-w-2xl font-sans">
                {/* Input Nama Template (Posisi Judul) */}
                <input
                  className="text-lg font-bold text-slate-900 bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all leading-tight mb-1"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Nama Template..."
                />
                {/* Input Subjek (Posisi Subjek) */}
                <input
                  className="text-sm text-slate-700 font-medium bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Subjek Email Default..."
                />
              </div>
            </div>
            <div className="text-[13px] text-slate-400 font-medium whitespace-nowrap font-sans">
              Baru Saja
            </div>
          </div>

          <div className="p-6 lg:p-8 space-y-6">
            {/* HTML EDITOR */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1 font-sans">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  HTML Editor
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
                <textarea
                  className="w-full min-h-[250px] p-6 outline-none text-sm font-mono text-slate-700 resize-none leading-relaxed bg-white"
                  placeholder="Ketik kode HTML di sini..."
                  value={formData.html}
                  onChange={(e) =>
                    setFormData({ ...formData, html: e.target.value })
                  }
                  autoFocus
                />
              </div>
            </div>

            <Separator className="my-8" />

            {/* LIVE PREVIEW (Kotak Pesan) */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1 font-sans">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Live Preview
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-none p-8 content-box-render shadow-sm min-h-[300px]">
                <div dangerouslySetInnerHTML={{ __html: formData.html }} />
              </div>

              {/* Helper Info */}
              <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex items-start gap-3 mt-4 font-sans">
                <div className="bg-orange-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                  TIPS
                </div>
                <p className="text-xs text-orange-800 leading-relaxed">
                  Gunakan variabel kurung kurawal ganda seperti{" "}
                  <b>{"{{ nama_penerima }}"}</b> untuk otomatis mengisi data
                  saat surat dikirimkan melalui sistem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
