"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Star,
  Trash2,
  Archive,
  Printer,
  MoreVertical,
  Send,
  Reply,
  Forward,
  X,
  CornerUpLeft,
  CornerUpRight,
  Paperclip,
  Smile,
  Edit3,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TemplateDetailPage() {
  const [data, setData] = useState(null);
  const [editMode, setEditMode] = useState(null); // Meniru replyMode
  const [formData, setFormData] = useState({ name: "", subject: "", html: "" });

  const { templateId, locale, slug, id } = useParams();
  const { formatDate } = useDateFormatter();
  const router = useRouter();

  // 1. Fetch Detail Template
  useEffect(() => {
    if (templateId === "new") {
      const newData = {
        id: "new",
        name: "Template Baru",
        subject: "Subjek Default",
        html: "<p>Ketik isi template di sini...</p>",
        created_by: 1,
      };
      setData(newData);
      setFormData({
        name: newData.name,
        subject: newData.subject,
        html: newData.html,
      });
      setEditMode("edit");
    } else if (templateId) {
      fetch(`/${locale}/api/templates/${templateId}`)
        .then((res) => res.json())
        .then((json) => {
          setData(json);
          setFormData({
            name: json.name,
            subject: json.subject,
            html: json.html,
          });
        });
    }
  }, [templateId, locale]);

  const handleToggleStar = async () => {
    const newStatus = !data.starred;
    setData({ ...data, starred: newStatus });
    await fetch(`/${locale}/api/templates/${templateId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ starred: newStatus }),
    });
  };

  const handleSave = async () => {
    const method = templateId === "new" ? "POST" : "PUT";
    const url =
      templateId === "new"
        ? `/${locale}/api/templates`
        : `/${locale}/api/templates/${templateId}`;

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify({ ...formData, created_by: 1 }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        const result = await res.json();
        setEditMode(null);
        if (templateId === "new") {
          router.push(
            `/${locale}/organizations/${slug}/${id}/templates/${result.id}`,
          );
        } else {
          setData({ ...data, ...formData });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!data)
    return (
      <div className="flex-1 flex items-center justify-center animate-pulse text-slate-400">
        Memuat template...
      </div>
    );

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
        .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
        .content-box-render th { background-color: #f8fafc; }
      `,
        }}
      />

      {/* Toolbar Atas - PERSIS */}
      <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" title="Arsipkan">
            <Archive size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-red-500 hover:bg-red-50"
            onClick={() => {
              if (confirm("Hapus template ini?")) {
                fetch(`/${locale}/api/templates/${templateId}`, {
                  method: "DELETE",
                }).then(() =>
                  router.push(
                    `/${locale}/organizations/${slug}/${id}/templates`,
                  ),
                );
              }
            }}
          >
            <Trash2 size={18} />
          </Button>
          <Separator orientation="vertical" className="h-6 mx-1" />
          <Button variant="ghost" size="icon" onClick={handleToggleStar}>
            <Star
              size={18}
              className={
                data.starred
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-slate-400"
              }
            />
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
          {/* Header Detail - PERSIS */}
          <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b">
            <div className="flex gap-4">
              <Avatar className="h-12 w-12 border">
                <AvatarImage src={data.senderLogo} />
                <AvatarFallback>{data.name?.[0] || "T"}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900 leading-tight">
                    {data.name}
                  </h2>
                </div>
                <p className="text-sm text-slate-700 font-medium">
                  {data.subject}
                </p>
                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  Template ID: #{data.id}
                </div>
              </div>
            </div>
            <div className="text-[13px] text-slate-400 font-medium">
              {data.created_at ? formatDate(data.created_at) : "Baru"}
            </div>
          </div>

          {/* Isi Pesan - PERSIS */}
          <div className="p-6 lg:p-8">
            <div className="bg-white border border-slate-200 rounded-none p-8 content-box-render min-h-[300px]">
              <div
                dangerouslySetInnerHTML={{
                  __html: data.html || data.description || "",
                }}
              />
            </div>

            {/* Tombol Gmail Style - PERSIS */}
            {!editMode && data.created_by !== null && (
              <div className="mt-8 flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full gap-2 px-6 border-slate-300 text-slate-600 hover:bg-white"
                  onClick={() => setEditMode("edit")}
                >
                  <Edit3 size={16} /> Edit Template
                </Button>
              </div>
            )}

            {/* Edit Editor (Meniru Reply Editor) - PERSIS */}
            {editMode && (
              <div className="mt-8 border border-slate-200 rounded-xl shadow-lg bg-white overflow-hidden animate-in slide-in-from-bottom-2">
                <div className="bg-slate-50/80 px-4 py-3 border-b flex justify-between items-center">
                  <div className="flex items-center gap-3 text-[13px] text-slate-600 font-semibold uppercase">
                    <Save size={16} className="text-blue-600" />
                    Penyuntingan Template
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 rounded-full"
                    onClick={() => setEditMode(null)}
                  >
                    <X size={16} />
                  </Button>
                </div>
                <div className="p-4 space-y-4">
                  <input
                    className="w-full text-sm font-bold outline-none border-b pb-2"
                    placeholder="Nama Template"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <input
                    className="w-full text-sm outline-none border-b pb-2"
                    placeholder="Subjek Email"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  />
                  <textarea
                    placeholder="Ketik kode HTML template..."
                    className="w-full min-h-[250px] outline-none text-sm font-mono resize-none text-black"
                    value={formData.html}
                    onChange={(e) =>
                      setFormData({ ...formData, html: e.target.value })
                    }
                    autoFocus
                  />
                </div>
                <div className="p-3 border-t bg-slate-50 flex justify-between items-center">
                  <Button
                    className="bg-blue-600 hover:bg-blue-700 text-white gap-2 px-6"
                    onClick={handleSave}
                  >
                    Simpan <Save size={14} />
                  </Button>
                  <div className="flex items-center gap-2">
                    <Switch id="mute" size="sm" />
                    <label
                      htmlFor="mute"
                      className="text-[10px] font-bold text-slate-400 uppercase"
                    >
                      Mute thread
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </>
  );
}
