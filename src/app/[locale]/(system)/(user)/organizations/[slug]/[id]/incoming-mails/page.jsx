"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Inbox,
  Star,
  Clock,
  Send,
  File,
  Trash2,
  Plus,
  Search,
  Square,
  CheckSquare,
  Archive,
  ArrowLeft,
  Printer,
  CornerUpLeft,
  CornerUpRight,
  FileText,
  Download,
  Package,
  Paperclip, // Icon untuk Lihat Archive
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";

export default function MailApp() {
  const [mails, setMails] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detailData, setDetailData] = useState(null);

  // State baru
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const { locale } = useLang();
  const params = useParams();
  const router = useRouter();
  const currentOrgId = params.id;

  useEffect(() => {
    if (currentOrgId) {
      fetch(`/${locale}/api/mails?orgId=${currentOrgId}`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
  }, [locale, currentOrgId]);

  useEffect(() => {
    if (selectedId) {
      setDetailData(null);
      fetch(`/${locale}/api/mails/${selectedId}`)
        .then((res) => res.json())
        .then((data) => setDetailData(data));
    }
  }, [selectedId, locale]);

  // Handle seleksi email
  const toggleSelect = (id, e) => {
    e.stopPropagation(); // Mencegah email terbuka saat klik checkbox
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

  // Filter pencarian
  const filteredMails = useMemo(() => {
    return mails.filter(
      (mail) =>
        mail.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.snippet.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [mails, searchQuery]);

  return (
    <div className="flex h-screen bg-[#f6f8fc]">
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f6f8fc]">
        {/* HEADER / SEARCH BAR */}
        <div className="px-4 py-2 flex items-center gap-4">
          <div className="flex-1 max-w-2xl relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <Input
              placeholder="Cari email..."
              className="pl-10 bg-slate-100 border-none focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-slate-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            className="gap-2 text-slate-600"
            onClick={() => router.push(`incoming-mails/archives`)}
          >
            <Package size={18} />
            <span className="hidden md:inline">Lihat Arsip</span>
          </Button>
        </div>

        <div className="flex-1 overflow-hidden bg-white md:rounded-tl-2xl shadow-sm border border-slate-200 flex flex-col">
          {!selectedId ? (
            <>
              {/* TOOLBAR DAFTAR EMAIL */}
              <div className="h-12 border-b flex items-center px-4 text-slate-600 bg-white shrink-0 justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400"
                    onClick={handleSelectAll}
                  >
                    {selectedIds.length > 0 ? (
                      <CheckSquare size={18} className="text-blue-600" />
                    ) : (
                      <Square size={18} />
                    )}
                  </Button>

                  {/* TOMBOL AKSI SAAT CENTANG AKTIF */}
                  {selectedIds.length > 0 && (
                    <div className="flex items-center gap-1 animate-in fade-in slide-in-from-left-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-600"
                        title="Arsipkan"
                      >
                        <Archive size={18} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-600"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </Button>
                      <span className="text-xs text-slate-500 ml-2">
                        {selectedIds.length} terpilih
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <ScrollArea className="flex-1">
                <div className="flex flex-col pb-10">
                  {filteredMails.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-48 text-slate-500 gap-2">
                      <Inbox size={40} className="opacity-20" />
                      <p>Tidak ada email ditemukan.</p>
                    </div>
                  ) : (
                    filteredMails.map((mail) => (
                      <div
                        key={mail.id}
                        onClick={() => setSelectedId(mail.id)}
                        className={`flex items-center px-4 py-2 border-b cursor-pointer hover:shadow-md z-0 hover:z-10 group bg-white text-sm transition-all ${
                          selectedIds.includes(mail.id) ? "bg-blue-50/50" : ""
                        } ${
                          !mail.read
                            ? "font-bold text-slate-900"
                            : "text-slate-600"
                        }`}
                      >
                        <div className="flex items-center gap-3 w-16 text-slate-400">
                          <div onClick={(e) => toggleSelect(mail.id, e)}>
                            {selectedIds.includes(mail.id) ? (
                              <CheckSquare
                                size={18}
                                className="text-blue-600"
                              />
                            ) : (
                              <Square
                                size={18}
                                className="group-hover:text-slate-600"
                              />
                            )}
                          </div>
                          <Star
                            size={18}
                            className="hover:text-yellow-400 hidden md:block"
                          />
                        </div>
                        <div className="w-40 md:w-48 truncate pr-2">
                          {mail.senderName}
                        </div>
                        <div className="flex-1 flex items-center truncate">
                          <span className="truncate max-w-[50%]">
                            {mail.subject}
                          </span>
                          <span className="font-normal text-slate-400 mx-2">
                            -
                          </span>
                          <span className="font-normal text-slate-500 truncate">
                            {mail.snippet}
                          </span>
                        </div>
                        {mail.hasAttachment && (
                          <Paperclip
                            size={16}
                            className="text-slate-400 mx-2"
                          />
                        )}
                        <div className="w-16 md:w-24 text-right text-xs text-slate-500 font-semibold group-hover:hidden">
                          {mail.date}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </>
          ) : (
            /* HALAMAN DETAIL (TIDAK BERUBAH BANYAK) */
            <>
              <div className="h-12 border-b flex items-center justify-between px-4 text-slate-600 bg-white shrink-0">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => setSelectedId(null)}
                  >
                    <ArrowLeft size={18} />
                  </Button>
                  <div className="w-px h-6 bg-slate-200 mx-1" />
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Archive size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>

              <ScrollArea className="flex-1 bg-white">
                {!detailData ? (
                  <div className="flex h-64 items-center justify-center text-slate-500">
                    Memuat detail email...
                  </div>
                ) : (
                  <div className="max-w-4xl mx-auto p-6 lg:p-10">
                    <div className="flex items-start justify-between mb-8">
                      <h1 className="text-2xl font-normal text-slate-800 flex-1">
                        {detailData.subject}
                      </h1>
                      <Button variant="ghost" size="icon">
                        <Printer size={18} />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={detailData.senderLogo} />
                          <AvatarFallback className="bg-blue-100 text-blue-700">
                            {detailData.senderName?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">
                              {detailData.senderName}
                            </span>
                            <span className="text-slate-500 text-xs">{`<${detailData.senderEmail}>`}</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            kepada {detailData.receiverName}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-3">
                        <span>{detailData.date}</span>
                        <Star
                          size={16}
                          className="text-slate-300 cursor-pointer hover:text-yellow-400"
                        />
                      </div>
                    </div>

                    <div
                      className="prose prose-slate max-w-none text-sm md:text-base text-slate-800 mb-8"
                      dangerouslySetInnerHTML={{
                        __html: detailData.description,
                      }}
                    />

                    {detailData.file && (
                      <div className="mt-8">
                        <Separator className="mb-6" />
                        <p className="text-xs text-slate-500 mb-3 font-semibold">
                          1 Lampiran
                        </p>
                        <div className="flex items-center border rounded-lg p-3 w-64 cursor-pointer hover:bg-slate-50 transition-colors group">
                          <div className="bg-red-100 p-2 rounded mr-3 text-red-600">
                            <FileText size={24} />
                          </div>
                          <div className="flex-1 truncate">
                            <p className="text-sm font-semibold text-slate-700 truncate">
                              {detailData.file}
                            </p>
                            <p className="text-xs text-slate-400">Dokumen</p>
                          </div>
                          <Download
                            size={16}
                            className="text-slate-400 group-hover:text-slate-600"
                          />
                        </div>
                      </div>
                    )}

                    <Separator className="my-8" />
                    <div className="flex gap-3 pb-10">
                      <Button
                        variant="outline"
                        className="rounded-full gap-2 px-6 h-10"
                      >
                        <CornerUpLeft size={16} /> Balas
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-full gap-2 px-6 h-10"
                      >
                        <CornerUpRight size={16} /> Teruskan
                      </Button>
                    </div>
                  </div>
                )}
              </ScrollArea>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
