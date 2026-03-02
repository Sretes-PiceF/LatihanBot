"use client";

import React, { useEffect, useState, useMemo, useRef } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import {
  Inbox,
  Star,
  Trash2,
  Search,
  Square,
  CheckSquare,
  Archive,
  Paperclip,
  Printer,
  MoreVertical,
  Mail,
  ArchiveRestore,
  ArrowLeft,
  Send,
  Reply,
  Forward,
  X,
  CornerUpLeft,
  CornerUpRight,
  Smile,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";

export default function MailApp() {
  const [mails, setMails] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detailData, setDetailData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeTab, setActiveTab] = useState("all");

  const [replyMode, setReplyMode] = useState(null);
  const [replyValue, setReplyValue] = useState("");

  const { locale } = useLang();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const { formatDate } = useDateFormatter();

  useEffect(() => {
    if (params.id) {
      const isArchived = activeTab === "archived";
      fetch(`/${locale}/api/mails?orgId=${params.id}&isArchived=${isArchived}`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
    setSelectedId(null);
  }, [locale, params.id, activeTab]);

  useEffect(() => {
    if (selectedId) {
      setDetailData(null);
      setReplyMode(null);
      fetch(`/${locale}/api/mails/${selectedId}`)
        .then((res) => res.json())
        .then((json) => setDetailData(json));
    }
  }, [selectedId, locale]);

  useEffect(() => {
    let timer;
    if (selectedId && detailData && detailData.read === false) {
      timer = setTimeout(() => {
        handleMarkAsRead(selectedId);
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [selectedId, detailData]);

  const handleMarkAsRead = async (id) => {
    try {
      await fetch(`/${locale}/api/mails/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: true }),
      });
      setMails((prev) =>
        prev.map((m) => (m.id === id ? { ...m, read: true } : m)),
      );
      setDetailData((prev) =>
        prev && prev.id === id ? { ...prev, read: true } : prev,
      );
    } catch (err) {
      console.error(err);
    }
  };

  const renderLetterContent = () => {
    if (!detailData) return "";
    return detailData.file || detailData.description || "";
  };

  const filteredMails = useMemo(() => {
    let list = mails;
    if (activeTab === "unread") {
      list = list.filter((m) => !m.read);
    }
    return list.filter(
      (m) =>
        m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.senderName.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [mails, searchQuery, activeTab]);

  const toggleSelect = (id, e) => {
    e.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === filteredMails.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredMails.map((m) => m.id));
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#f6f8fc] overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
        .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 12px; text-align: left; }
        .content-box-render th { background-color: #f8fafc; font-weight: 600; }
        .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; }
        .content-box-render p { margin-bottom: 1rem; line-height: 1.6; color: #334155; }
      `,
        }}
      />

      <div className="w-[350px] lg:w-[420px] flex flex-col border-r border-slate-200 bg-white shrink-0 h-full">
        <div className="p-4 border-b flex flex-col gap-4 shrink-0">
          <h1 className="text-xl font-bold text-slate-800 px-1">Kotak Masuk</h1>
          <div className="flex p-1 bg-slate-100 rounded-lg gap-1">
            <Button
              variant={activeTab === "all" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-xs h-8 ${activeTab === "all" ? "bg-white shadow-sm font-semibold" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              Semua
            </Button>
            <Button
              variant={activeTab === "unread" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-xs h-8 ${activeTab === "unread" ? "bg-white shadow-sm font-semibold" : ""}`}
              onClick={() => setActiveTab("unread")}
            >
              Belum Dibaca
            </Button>
            <Button
              variant={activeTab === "archived" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-xs h-8 ${activeTab === "archived" ? "bg-white shadow-sm font-semibold" : ""}`}
              onClick={() => setActiveTab("archived")}
            >
              Arsip
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-50 border-none h-9 text-sm"
            />
          </div>
        </div>

        <div className="h-10 px-4 border-b flex items-center justify-between bg-white shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-slate-400"
            onClick={handleSelectAll}
          >
            {selectedIds.length > 0 ? (
              <CheckSquare size={16} className="text-blue-600" />
            ) : (
              <Square size={16} />
            )}
          </Button>
          <span className="text-[10px] text-slate-400 font-bold uppercase">
            {filteredMails.length} Pesan
          </span>
        </div>

        <ScrollArea className="flex-1">
          {filteredMails.map((mail) => (
            <div
              key={mail.id}
              onClick={() => setSelectedId(mail.id)}
              className={`relative flex flex-col px-8 py-4 border-b cursor-pointer transition-all ${
                selectedId === mail.id
                  ? "bg-blue-50 shadow-[inset_4px_0_0_#2563eb]"
                  : "hover:bg-slate-50"
              }`}
            >
              {!mail.read && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-blue-600 rounded-full" />
              )}
              <div className="flex justify-between items-start mb-1">
                <span
                  className={`text-sm truncate ${!mail.read ? "font-bold text-slate-900" : "text-slate-600"}`}
                >
                  {mail.senderName}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {formatDate(mail.date)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div onClick={(e) => toggleSelect(mail.id, e)}>
                  {selectedIds.includes(mail.id) ? (
                    <CheckSquare size={14} className="text-blue-600" />
                  ) : (
                    <Square size={14} className="text-slate-200" />
                  )}
                </div>
                <h4
                  className={`text-xs truncate flex-1 ${!mail.read ? "font-semibold text-slate-800" : "text-slate-500"}`}
                >
                  {mail.subject}
                </h4>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
        {!selectedId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300 h-full font-sans">
            <Mail size={48} className="mb-4 opacity-10" />
            <p className="text-sm font-medium">Pilih pesan untuk dibaca</p>
          </div>
        ) : (
          <>
            <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedId(null)}
                  className="md:hidden"
                >
                  <ArrowLeft />
                </Button>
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
                <Button variant="ghost" size="icon">
                  <Star size={18} className="text-slate-400" />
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

            <div className="flex-1 flex flex-col overflow-hidden bg-slate-50/20">
              <ScrollArea className="flex-1">
                {!detailData ? (
                  <div className="p-10 text-center animate-pulse">
                    Memuat...
                  </div>
                ) : (
                  <div className="flex flex-col pb-12">
                    <div className="p-6 flex items-start justify-between bg-white border-b shadow-sm">
                      <div className="flex gap-4">
                        <Avatar className="h-12 w-12 border">
                          <AvatarImage src={detailData.senderLogo} />
                          <AvatarFallback className="bg-blue-100 text-blue-600 font-bold uppercase">
                            {detailData.senderName?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-slate-900 leading-tight">
                              {detailData.senderName}
                            </h2>
                            <span className="text-xs text-slate-400 font-normal">
                              &lt;{detailData.senderEmail}&gt;
                            </span>
                          </div>
                          <p className="text-sm text-slate-700 font-medium">
                            {detailData.subject}
                          </p>
                          {/* FIXED: Menggunakan <div> alih-alih <p> untuk membungkus Separator (div) */}
                          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                            Ke: saya{" "}
                            <Separator
                              orientation="vertical"
                              className="h-3 mx-1"
                            />{" "}
                            Reply-To: {detailData.senderEmail}
                          </div>
                        </div>
                      </div>
                      <div className="text-[13px] text-slate-400 font-medium">
                        {formatDate(detailData.date)}
                      </div>
                    </div>

                    <div className="p-6 lg:p-8">
                      <div className="bg-white border border-slate-200 rounded-none shadow-sm min-h-[200px]">
                        <div className="p-8 content-box-render">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: renderLetterContent(),
                            }}
                          />
                        </div>
                      </div>

                      {!replyMode && (
                        <div className="mt-8 flex items-center gap-3">
                          <Button
                            variant="outline"
                            className="rounded-full gap-2 px-6 border-slate-300 text-slate-600 hover:bg-white hover:shadow-sm"
                            onClick={() => setReplyMode("reply")}
                          >
                            <Reply size={16} /> Balas
                          </Button>
                          <Button
                            variant="outline"
                            className="rounded-full gap-2 px-6 border-slate-300 text-slate-600 hover:bg-white hover:shadow-sm"
                            onClick={() => setReplyMode("forward")}
                          >
                            <Forward size={16} /> Teruskan
                          </Button>
                        </div>
                      )}

                      {replyMode && (
                        <div className="mt-8 border border-slate-200 rounded-xl shadow-lg bg-white overflow-hidden animate-in slide-in-from-bottom-2 duration-300">
                          <div className="bg-slate-50/80 px-4 py-3 border-b flex justify-between items-center">
                            <div className="flex items-center gap-3 text-[13px] text-slate-600 font-semibold">
                              {replyMode === "reply" ? (
                                <CornerUpLeft
                                  size={16}
                                  className="text-blue-600"
                                />
                              ) : (
                                <CornerUpRight
                                  size={16}
                                  className="text-green-600"
                                />
                              )}
                              {replyMode === "reply"
                                ? `Membalas ke ${detailData.senderName}`
                                : `Teruskan: ${detailData.subject}`}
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

                          <div className="p-0 flex flex-col">
                            {replyMode === "forward" && (
                              <div className="px-4 py-2 border-b flex items-center gap-2">
                                <span className="text-sm text-slate-400">
                                  Ke:
                                </span>
                                <input
                                  type="text"
                                  className="flex-1 text-sm outline-none bg-transparent"
                                  placeholder="Alamat email penerima..."
                                  autoFocus
                                />
                              </div>
                            )}
                            <textarea
                              placeholder="Ketik pesan Anda di sini..."
                              className="w-full min-h-[180px] p-4 resize-none outline-none text-sm text-slate-700 leading-relaxed"
                              value={replyValue}
                              onChange={(e) => setReplyValue(e.target.value)}
                              autoFocus={replyMode === "reply"}
                            />
                          </div>

                          <div className="p-3 border-t bg-slate-50/50 flex justify-between items-center">
                            <div className="flex items-center gap-1">
                              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-5 h-9 rounded-lg gap-2 shadow-md shadow-blue-100">
                                Kirim <Send size={14} />
                              </Button>
                              <Separator
                                orientation="vertical"
                                className="h-6 mx-2"
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-slate-500 h-9 w-9"
                              >
                                <Paperclip size={18} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-slate-500 h-9 w-9"
                              >
                                <Smile size={18} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-slate-500 h-9 w-9"
                              >
                                <ImageIcon size={18} />
                              </Button>
                            </div>
                            <div className="flex items-center gap-3 pr-2">
                              <div className="flex items-center gap-2">
                                <Switch id="mute" size="sm" />
                                <label
                                  htmlFor="mute"
                                  className="text-[11px] font-semibold text-slate-500 uppercase tracking-tighter"
                                >
                                  Mute thread
                                </label>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-slate-400 h-9 w-9"
                              >
                                <Trash2 size={18} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </ScrollArea>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
