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
  FileText,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function MailDetailPage() {
  const [data, setData] = useState(null);
  const [replyMode, setReplyMode] = useState(null);
  const [replyValue, setReplyValue] = useState("");

  const { mailId, locale } = useParams();
  const { formatDate } = useDateFormatter();

  // 1. Fetch Detail
  useEffect(() => {
    if (mailId) {
      fetch(`/${locale}/api/mails/${mailId}`)
        .then((res) => res.json())
        .then((json) => setData(json));
    }
  }, [mailId, locale]);

  // 2. Auto-Read 5 Detik
  useEffect(() => {
    let timer;
    if (data && data.read === false) {
      timer = setTimeout(() => {
        fetch(`/${locale}/api/mails/${mailId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ read: true }),
        });
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [data, mailId]);

  const handleToggleStar = async () => {
    const newStatus = !data.starred;
    setData({ ...data, starred: newStatus });
    await fetch(`/${locale}/api/mails/${mailId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ starred: newStatus }),
    });
  };

  if (!data)
    return (
      <div className="flex-1 flex items-center justify-center animate-pulse text-slate-400 h-full">
        Memuat pesan...
      </div>
    );

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
        .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
        .content-box-render th { background-color: #f8fafc; font-weight: 600; }
        .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #1e293b; }
        .content-box-render p { margin-bottom: 1rem; line-height: 1.6; }
        .content-box-render ul { list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1rem; }
      `,
        }}
      />

      {/* Toolbar Atas */}
      <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" title="Arsipkan">
            <Archive size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-red-500 hover:bg-red-50"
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
            <Printer size={18} />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical size={18} />
          </Button>
        </div>
      </div>

      <div className="flex-1">
        <ScrollArea className=" bg-slate-50/30 font-sans h-screen">
          <div className="flex flex-col pb-12">
            {/* Header Detail */}
            <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b">
              <div className="flex gap-4">
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={data.senderLogo} />
                  <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                    {data.senderName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900 leading-tight">
                      {data.senderName}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-700 font-medium">
                    {data.subject}
                  </p>
                  <div className="text-xs text-slate-500 mt-1">Kepada saya</div>
                </div>
              </div>
              <div className="text-[13px] text-slate-400 font-medium">
                {formatDate(data.date)}
              </div>
            </div>

            {/* Isi Pesan & Lampiran */}
            <div className="p-6 lg:p-8">
              <div className="bg-white border border-slate-200 rounded-none p-8 shadow-sm">
                {/* RENDERING BERDASARKAN TYPE (HTML/TEXT) */}
                <div className="content-box-render">
                  {data.type === "html" ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: data.file || data.description,
                      }}
                    />
                  ) : (
                    <div className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {data.file || data.description}
                    </div>
                  )}
                </div>

                {/* BAGIAN LAMPIRAN */}
                {data.attachments && data.attachments.length > 0 && (
                  <div className="mt-12 pt-8 border-t">
                    <div className="flex items-center gap-2 mb-4">
                      <Paperclip size={14} className="text-slate-400" />
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                        Lampiran ({data.attachments.length})
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.attachments.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer group transition-all"
                        >
                          <div className="p-2 bg-orange-50 text-orange-600 rounded">
                            <FileText size={20} />
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <p className="text-xs font-bold text-slate-700 truncate">
                              {file.name}
                            </p>
                            <p className="text-[10px] text-slate-400 uppercase font-medium">
                              {file.size}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Download size={14} className="text-slate-400" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Tombol Balas/Teruskan */}
              {!replyMode && (
                <div className="mt-8 flex items-center gap-3">
                  <Button
                    variant="outline"
                    className="rounded-full gap-2 px-6 border-slate-300 text-slate-600 hover:bg-white shadow-sm"
                    onClick={() => setReplyMode("reply")}
                  >
                    <Reply size={16} /> Balas
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full gap-2 px-6 border-slate-300 text-slate-600 hover:bg-white shadow-sm"
                    onClick={() => setReplyMode("forward")}
                  >
                    <Forward size={16} /> Teruskan
                  </Button>
                </div>
              )}

              {/* Reply Editor */}
              {replyMode && (
                <div className="mt-8 border border-slate-200 rounded-xl shadow-lg bg-white overflow-hidden animate-in slide-in-from-bottom-2">
                  <div className="bg-slate-50/80 px-4 py-3 border-b flex justify-between items-center">
                    <div className="flex items-center gap-3 text-[13px] text-slate-600 font-semibold uppercase">
                      {replyMode === "reply" ? (
                        <CornerUpLeft size={16} className="text-blue-600" />
                      ) : (
                        <CornerUpRight size={16} className="text-green-600" />
                      )}
                      {replyMode}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-full"
                      onClick={() => setReplyMode(null)}
                    >
                      <X size={16} />
                    </Button>
                  </div>
                  <div className="p-4">
                    {replyMode === "forward" && (
                      <div className="mb-4 border-b pb-2">
                        <input
                          className="w-full text-sm outline-none bg-transparent"
                          placeholder="Alamat email penerima..."
                        />
                      </div>
                    )}
                    <textarea
                      placeholder="Ketik pesan..."
                      className="w-full min-h-[150px] outline-none text-sm resize-none text-black leading-relaxed"
                      value={replyValue}
                      onChange={(e) => setReplyValue(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <div className="p-3 border-t bg-slate-50 flex justify-between items-center">
                    <Button
                      className="bg-blue-600 hover:bg-blue-700 text-white gap-2 px-6 shadow-md shadow-blue-100"
                      onClick={() => {
                        setReplyMode(null);
                        setReplyValue("");
                      }}
                    >
                      Kirim <Send size={14} />
                    </Button>
                    <div className="flex items-center gap-2">
                      <Switch id="mute" size="sm" />
                      <label
                        htmlFor="mute"
                        className="text-[10px] font-bold text-slate-400 uppercase cursor-pointer"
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
      </div>
    </>
  );
}
