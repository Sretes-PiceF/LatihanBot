"use client";

import React, { useEffect, useState, useMemo } from "react";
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
  FileText,
  Download,
  Mail,
  ArchiveRestore, // Icon untuk unarchive
  ListFilter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";

export default function MailApp() {
  const [mails, setMails] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detailData, setDetailData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  // State untuk Tab: 'all' | 'unread' | 'archived'
  const [activeTab, setActiveTab] = useState("all");

  const { locale } = useLang();
  const params = useParams();

  // 1. Fetch Daftar Email berdasarkan Tab
  useEffect(() => {
    if (params.id) {
      // Jika tab adalah archived, kirim isArchived=true ke API
      const isArchived = activeTab === "archived";
      fetch(`/${locale}/api/mails?orgId=${params.id}&isArchived=${isArchived}`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
    // Setiap ganti tab, reset pilihan detail
    setSelectedId(null);
  }, [locale, params.id, activeTab]);

  // 2. Fetch Detail Email
  useEffect(() => {
    if (selectedId) {
      setDetailData(null);
      fetch(`/${locale}/api/mails/${selectedId}`)
        .then((res) => res.json())
        .then((json) => setDetailData(json));
    }
  }, [selectedId, locale]);

  // 3. Auto-Read 5 Detik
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
    } catch (err) {
      console.error(err);
    }
  };

  // Helper Templating
  const renderDynamicContent = () => {
    if (!detailData || !detailData.description) return "";
    const fields = {
      nama_penerima: detailData.receiverName,
      nama_pengirim: detailData.senderName,
      tanggal: detailData.date,
      subjek: detailData.subject,
    };
    return detailData.description.replace(/\{\{(.*?)\}\}/g, (match, key) => {
      return fields[key.trim()] || match;
    });
  };

  // Filter pencarian dan filter lokal untuk 'unread'
  const filteredMails = useMemo(() => {
    let list = mails;

    // Jika tab unread, kita filter lokal dari hasil fetch isArchived=false
    if (activeTab === "unread") {
      list = list.filter((m) => !m.read);
    }

    return list.filter(
      (m) =>
        m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.senderName.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [mails, searchQuery, activeTab]);

  return (
    <div className="flex h-screen bg-[#f6f8fc] overflow-hidden">
      {/* --- SISI KIRI: DAFTAR EMAIL --- */}
      <div className="w-[350px] lg:w-[450px] flex flex-col border-r border-slate-200 bg-white shrink-0">
        {/* Header Kiri: Search */}
        <div className="p-4 border-b flex flex-col gap-3 shrink-0">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-800">Email</h1>
            <div className="flex px-2 py-1 border-b bg-white gap-1 shrink-0">
              <Button
                variant={activeTab === "all" ? "secondary" : "ghost"}
                size="sm"
                className="flex-1 text-xs h-8"
                onClick={() => setActiveTab("all")}
              >
                Semua
              </Button>
              <Button
                variant={activeTab === "unread" ? "secondary" : "ghost"}
                size="sm"
                className="flex-1 text-xs h-8"
                onClick={() => setActiveTab("unread")}
              >
                Belum Dibaca
              </Button>
              <Button
                variant={activeTab === "archived" ? "secondary" : "ghost"}
                size="sm"
                className="flex-1 text-xs h-8"
                onClick={() => setActiveTab("archived")}
              >
                Arsip
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-100 border-none h-9 text-sm"
            />
          </div>
        </div>

        {/* TAB NAVIGATION */}

        {/* Toolbar Bulk Actions */}

        {/* Scrollable List */}
        <ScrollArea className="flex-1">
          {filteredMails.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-10 text-slate-400">
              <Inbox size={32} className="mb-2 opacity-20" />
              <p className="text-sm">Tidak ada pesan di kategori ini.</p>
            </div>
          ) : (
            filteredMails.map((mail) => (
              <div
                key={mail.id}
                onClick={() => setSelectedId(mail.id)}
                className={`relative flex flex-col px-5 py-4 border-b cursor-pointer transition-all ${
                  selectedId === mail.id
                    ? "bg-blue-50 shadow-[inset_3px_0_0_#2563eb]"
                    : "hover:bg-slate-50"
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span
                    className={`text-sm truncate ${!mail.read ? "font-bold text-slate-900" : "text-slate-600"}`}
                  >
                    {mail.senderName}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {mail.date}
                  </span>
                </div>
                <h4
                  className={`text-xs truncate ${!mail.read ? "font-semibold text-slate-800" : "text-slate-500"}`}
                >
                  {mail.subject}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-1 mt-1 font-normal">
                  {mail.snippet}
                </p>
                {mail.hasAttachment && (
                  <Paperclip
                    size={12}
                    className="absolute bottom-4 right-5 text-slate-300"
                  />
                )}
              </div>
            ))
          )}
        </ScrollArea>
      </div>

      {/* --- SISI KANAN: DETAIL EMAIL --- */}
      <div className="flex-1 flex flex-col bg-white">
        {!selectedId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-200">
              <Mail size={40} />
            </div>
            <p className="text-sm font-medium">Pilih pesan untuk ditampilkan</p>
          </div>
        ) : (
          <>
            <div className="h-14 border-b flex items-center px-6 justify-between shrink-0">
              <div className="flex items-center gap-3">
                {detailData?.isArchived ? (
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Pindahkan ke Inbox"
                  >
                    <ArchiveRestore size={18} />
                  </Button>
                ) : (
                  <Button variant="ghost" size="icon" title="Arsipkan">
                    <Archive size={18} />
                  </Button>
                )}
                <Button variant="ghost" size="icon" className="text-slate-600">
                  <Trash2 size={18} />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button variant="ghost" size="icon" className="text-slate-600">
                  <Star size={18} />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => window.print()}
                >
                  <Printer size={18} />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical size={18} />
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1">
              {!detailData ? (
                <div className="p-10 space-y-4">
                  <div className="h-8 bg-slate-100 animate-pulse rounded w-1/2"></div>
                  <div className="h-4 bg-slate-50 animate-pulse rounded w-full"></div>
                </div>
              ) : (
                <div className="max-w-4xl mx-auto p-8 lg:p-12">
                  <h1 className="text-3xl font-normal text-slate-800 tracking-tight mb-10">
                    {detailData.subject}
                  </h1>

                  <div className="flex items-center justify-between mb-10 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                        <AvatarImage src={detailData.senderLogo} />
                        <AvatarFallback className="bg-blue-600 text-white font-bold">
                          {detailData.senderName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {detailData.senderName}
                          </span>
                          <span className="text-xs text-slate-500">{`<${detailData.senderEmail}>`}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Kepada: {detailData.receiverName}
                        </p>
                      </div>
                    </div>
                    <div className="text-right text-xs text-slate-400 font-medium">
                      {detailData.date}
                    </div>
                  </div>

                  <div
                    className="prose prose-slate max-w-none text-slate-800 leading-relaxed text-base"
                    dangerouslySetInnerHTML={{ __html: renderDynamicContent() }}
                  />

                  {detailData.file && (
                    <div className="mt-16">
                      <Separator className="mb-6" />
                      <div className="inline-flex items-center gap-4 p-4 border rounded-2xl hover:bg-slate-50 cursor-pointer group transition-all border-slate-200 min-w-[300px]">
                        <div className="bg-red-50 p-3 rounded-xl text-red-600 group-hover:bg-red-100 transition-colors">
                          <FileText size={28} />
                        </div>
                        <div className="flex-1 truncate">
                          <p className="text-sm font-bold text-slate-700 truncate">
                            {detailData.file}
                          </p>
                          <p className="text-[10px] text-slate-400 font-mono uppercase">
                            Document PDF
                          </p>
                        </div>
                        <Download
                          size={20}
                          className="text-slate-300 group-hover:text-blue-600 transition-colors mr-2"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </ScrollArea>
          </>
        )}
      </div>
    </div>
  );
}
