"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Save,
  Undo2,
  Edit3,
  Trash2,
  Lock,
  Printer,
  MoreVertical,
  Code,
  Eye,
  FileText,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/components/LanguageProvider";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TemplateDetailPage() {
  const { locale, slug, id, templateId } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [detailData, setDetailData] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    html: "",
    created_by: 1,
  });

  // 1. Fetch Detail
  useEffect(() => {
    if (templateId === "new") {
      setDetailData({ id: "new", name: "Template Baru", created_by: 1 });
      setFormData({
        name: "Template Baru",
        subject: "",
        html: "",
        created_by: 1,
      });
      setIsEditing(true);
      setLoading(false);
    } else {
      setLoading(true);
      setIsEditing(false);
      fetch(`/${locale}/api/templates/${templateId}`)
        .then((res) => res.json())
        .then((json) => {
          setDetailData(json);
          setFormData({
            name: json.name,
            subject: json.subject,
            html: json.html,
            created_by: json.created_by,
          });
          setLoading(false);
        });
    }
  }, [templateId, locale]);

  const handleSave = async () => {
    const method = templateId === "new" ? "POST" : "PUT";
    const url =
      templateId === "new"
        ? `/${locale}/api/templates`
        : `/${locale}/api/templates/${templateId}`;

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        const result = await res.json();
        router.push(
          `/${locale}/organizations/${slug}/${id}/templates/${result.id || templateId}`,
        );
        setIsEditing(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Hapus template?")) return;
    await fetch(`/${locale}/api/templates/${templateId}`, { method: "DELETE" });
    router.push(`/${locale}/organizations/${slug}/${id}/templates`);
  };

  if (loading)
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="animate-spin text-orange-500" />
      </div>
    );

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      {/* TOOLBAR */}
      <div className="h-14 border-b border-orange-100 flex items-center px-4 justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-500"
                onClick={() =>
                  templateId === "new" ? router.back() : setIsEditing(false)
                }
              >
                <Undo2 size={16} className="mr-2" /> Batal
              </Button>
              <Separator orientation="vertical" className="h-6 mx-1" />
              <Button
                size="sm"
                className="bg-orange-600 hover:bg-orange-700"
                onClick={handleSave}
              >
                <Save size={16} className="mr-2" /> Simpan
              </Button>
            </>
          ) : (
            <>
              {detailData?.created_by !== null ? (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit3 size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-500"
                    onClick={handleDelete}
                  >
                    <Trash2 size={18} />
                  </Button>
                </>
              ) : (
                <div className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full border border-orange-100 text-[10px] font-bold uppercase tracking-tighter">
                  <Lock size={12} className="inline mr-1" /> Sistem Only
                </div>
              )}
            </>
          )}
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <Button variant="ghost" size="icon">
            <Printer size={18} />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical size={18} />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-orange-50/10">
        <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
          {isEditing ? (
            /* --- EDITOR VIEW --- */
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-orange-100 shadow-sm">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-orange-500 uppercase tracking-widest">
                    Nama Template
                  </Label>
                  <Input
                    className="font-bold border-orange-100 focus-visible:ring-orange-500"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-orange-500 uppercase tracking-widest">
                    Subjek Default
                  </Label>
                  <Input
                    className="border-orange-100 focus-visible:ring-orange-500"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-[10px] font-black text-orange-500 uppercase flex items-center justify-between px-1">
                  <span>HTML Structure Editor</span>
                  <Code size={14} />
                </Label>
                <Textarea
                  className="min-h-[350px] font-mono text-sm bg-slate-900 text-orange-100 border-none rounded-2xl p-6 leading-relaxed shadow-2xl focus-visible:ring-orange-500"
                  value={formData.html}
                  onChange={(e) =>
                    setFormData({ ...formData, html: e.target.value })
                  }
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <Eye size={16} className="text-orange-500" />
                  <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    Live Visual Preview
                  </Label>
                </div>
                <div className="border-2 border-orange-100 bg-white rounded-2xl shadow-inner min-h-[400px] p-10 overflow-auto">
                  <div
                    className="prose prose-orange max-w-none"
                    dangerouslySetInnerHTML={{ __html: formData.html }}
                  />
                </div>
              </div>
            </div>
          ) : (
            /* --- PREVIEW VIEW --- */
            <div className="space-y-10">
              <div className="flex flex-col gap-2">
                <Badge className="w-fit bg-orange-600 text-white rounded-md px-2 py-0.5 text-[9px] font-black tracking-widest border-none uppercase">
                  Document Info
                </Badge>
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter">
                  {detailData.name}
                </h2>
                <p className="text-sm font-medium text-slate-500 italic mt-1">
                  "{detailData.subject}"
                </p>
              </div>

              <div className="bg-white border-2 border-orange-50 rounded-[2.5rem] shadow-2xl overflow-hidden min-h-[700px] flex flex-col">
                <div className="bg-orange-50/50 px-8 py-4 border-b border-orange-100 flex justify-between items-center text-orange-400">
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Generated View
                  </span>
                  <FileText size={16} />
                </div>
                <div className="p-12 flex-1 overflow-auto">
                  <div
                    className="prose prose-orange max-w-none"
                    dangerouslySetInnerHTML={{ __html: detailData.html }}
                  />
                </div>
                <div className="bg-slate-50 p-6 border-t text-slate-400 text-[10px] tracking-widest flex justify-between uppercase font-bold">
                  <div>Official Template Record</div>
                  <div>ID: #{detailData.id}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
