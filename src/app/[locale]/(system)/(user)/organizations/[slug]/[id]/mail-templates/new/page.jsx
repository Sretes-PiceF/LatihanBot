"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Type,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CreateTemplatePage() {
  const router = useRouter();
  const { locale, slug, id } = useParams();
  const textareaRef = useRef(null); // Ref untuk akses langsung ke textarea

  // State untuk data organisasi dari localStorage
  const [activeOrg, setActiveOrg] = useState(null);

  // State Form
  const [formData, setFormData] = useState({
    name: "Template Baru",
    subject: "Subjek Surat Default",
    format: "html",
    html: "<h1>Halo {{ member_name }}</h1>\n<p>Ketik isi template Anda di sini...</p>",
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

  // Fungsi untuk menyisipkan placeholder di posisi kursor
  const insertPlaceholder = (placeholder) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = formData.html;
    const before = text.substring(0, start);
    const after = text.substring(end, text.length);
    const tag = `{{ ${placeholder} }}`;

    const newValue = before + tag + after;

    setFormData({ ...formData, html: newValue });

    // Kembalikan fokus ke textarea dan posisikan kursor setelah tag yang baru dimasukkan
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + tag.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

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

      {/* Toolbar Atas */}
      <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white font-sans">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft size={18} />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />
          <Button
            size="sm"
            className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm ml-2 font-semibold"
            onClick={handleSave}
          >
            <Save size={16} /> Simpan
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-slate-50/30">
        <div className="flex flex-col pb-12">
          {/* Header Detail */}
          <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b">
            <div className="flex gap-4 w-full">
              <Avatar className="h-12 w-12 border bg-white">
                <AvatarImage
                  src={activeOrg?.image || activeOrg?.logo}
                  alt={activeOrg?.name}
                />
                <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                  {activeOrg?.name ? activeOrg.name.charAt(0) : "T"}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col w-full max-w-2xl font-sans">
                <input
                  className="text-lg font-bold text-slate-900 bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all leading-tight mb-1"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Nama Template..."
                />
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
            <div className="flex flex-col items-end gap-2 shrink-0 font-sans">
              <span className="text-[13px] text-slate-400 font-medium whitespace-nowrap">
                Baru Saja
              </span>
              <Select
                value={formData.format}
                onValueChange={(val) =>
                  setFormData({ ...formData, format: val })
                }
              >
                <SelectTrigger className="h-8 w-28 text-xs border-orange-200 focus:ring-orange-500 bg-white">
                  <SelectValue placeholder="Format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="html">HTML</SelectItem>
                  <SelectItem value="text">Teks</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-6 lg:p-8 space-y-6">
            {/* TOOLBAR VARIABEL & EDITOR */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1 font-sans">
                <div className="flex items-center gap-2">
                  {formData.format === "html" ? (
                    <Code size={14} className="text-blue-500" />
                  ) : (
                    <Type size={14} className="text-orange-500" />
                  )}
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    {formData.format === "html"
                      ? "HTML Source Editor"
                      : "Plain Text Editor"}
                  </span>
                </div>

                {/* Tombol Sisipkan Variabel */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "Member Name", value: "member_name" },
                    { label: "Group Name", value: "group_name" },
                    { label: "Org Name", value: "org_name" },
                    { label: "Sender Name", value: "sender_name" },
                  ].map((btn) => (
                    <Button
                      key={btn.value}
                      variant="outline"
                      size="sm"
                      className="h-7 px-2.5 text-[10px] font-bold border-orange-200 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                      onClick={() => insertPlaceholder(btn.value)}
                    >
                      <UserPlus size={10} className="mr-1" /> {btn.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
                <textarea
                  ref={textareaRef}
                  className={`w-full min-h-[250px] p-6 outline-none text-sm resize-none leading-relaxed bg-white ${
                    formData.format === "html"
                      ? "font-mono text-blue-800 bg-slate-50/20"
                      : "font-sans text-slate-700"
                  }`}
                  placeholder={
                    formData.format === "html"
                      ? "<html><body>...</body></html>"
                      : "Tulis pesan teks Anda di sini..."
                  }
                  value={formData.html}
                  onChange={(e) =>
                    setFormData({ ...formData, html: e.target.value })
                  }
                  autoFocus
                />
              </div>
            </div>

            <Separator className="my-8" />

            {/* LIVE PREVIEW */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1 font-sans">
                <Eye size={14} className="text-orange-600" />
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Live Preview
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-none p-8 shadow-sm min-h-[300px]">
                {formData.format === "html" ? (
                  <div
                    className="content-box-render"
                    dangerouslySetInnerHTML={{ __html: formData.html }}
                  />
                ) : (
                  <div className="text-sm text-slate-700 font-sans whitespace-pre-wrap leading-relaxed">
                    {formData.html}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
