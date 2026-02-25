"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // TAMBAHKAN INI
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
  RotateCw,
  MoreVertical,
  Paperclip,
  Archive,
  ArrowLeft,
  Printer,
  ExternalLink,
  CornerUpLeft,
  CornerUpRight,
  FileText,
  Download,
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

  const { locale } = useLang();

  // AMBIL ID DARI URL (/organizations/[slug]/[id]/mail)
  const params = useParams();
  const currentOrgId = params.id;

  // 1. Ambil daftar email KHUSUS UNTUK orgId yang ada di URL
  useEffect(() => {
    if (currentOrgId) {
      // Kirim orgId sebagai parameter pencarian (query) ke API
      fetch(`/${locale}/api/mails?orgId=${currentOrgId}`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
  }, [locale, currentOrgId]);

  // 2. Ambil detail email saat salah satu email di-klik
  useEffect(() => {
    if (selectedId) {
      setDetailData(null);
      fetch(`/${locale}/api/mails/${selectedId}`)
        .then((res) => res.json())
        .then((data) => setDetailData(data));
    }
  }, [selectedId, locale]);

  return (
    <div className="flex h-screen bg-[#f6f8fc]">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 flex-col hidden md:flex pt-4">
        <div className="px-4 mb-4">
          <Button className="h-14 rounded-2xl gap-3 shadow-sm bg-[#c2e7ff] text-slate-900 hover:bg-[#b5e0fc] hover:shadow-md transition-all px-6">
            <Plus className="h-6 w-6" />
            <span className="font-semibold text-base">Tulis</span>
          </Button>
        </div>
        <nav className="flex-1 pr-4 space-y-0.5">
          <button className="w-full flex items-center px-6 py-2 rounded-r-full text-sm transition-colors bg-[#d3e3fd] text-[#041e49] font-bold">
            <Inbox size={18} className="mr-4" /> Kotak Masuk
          </button>
          <button className="w-full flex items-center px-6 py-2 rounded-r-full text-sm transition-colors text-slate-700 hover:bg-slate-200">
            <Star size={18} className="mr-4" /> Berbintang
          </button>
          <button className="w-full flex items-center px-6 py-2 rounded-r-full text-sm transition-colors text-slate-700 hover:bg-slate-200">
            <Clock size={18} className="mr-4" /> Ditunda
          </button>
          <button className="w-full flex items-center px-6 py-2 rounded-r-full text-sm transition-colors text-slate-700 hover:bg-slate-200">
            <Send size={18} className="mr-4" /> Terkirim
          </button>
        </nav>
      </aside>

      {/* ================= KONTEN UTAMA ================= */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f6f8fc]">
        {/* HEADER */}
        <header className="h-16 flex items-center justify-between px-4 gap-4 bg-[#f6f8fc]">
          <div className="flex-1 max-w-2xl relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={20}
            />
            <Input
              placeholder="Telusuri dalam email"
              className="pl-12 h-12 bg-[#eaf1fb] border-none rounded-full focus-visible:bg-white focus-visible:ring-0 focus-visible:shadow-md text-base"
            />
          </div>
          <Avatar className="h-9 w-9 cursor-pointer">
            <AvatarFallback className="bg-blue-600 text-white">
              ME
            </AvatarFallback>
          </Avatar>
        </header>

        {/* CONTAINER DINAMIS */}
        <div className="flex-1 overflow-hidden bg-white md:rounded-tl-2xl shadow-sm border border-slate-200 flex flex-col">
          {!selectedId ? (
            <>
              <div className="h-12 border-b flex items-center px-4 text-slate-600 bg-white shrink-0">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400"
                  >
                    <Square size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400"
                  >
                    <RotateCw size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400"
                  >
                    <MoreVertical size={18} />
                  </Button>
                </div>
              </div>
              <ScrollArea className="flex-1">
                <div className="flex flex-col pb-10">
                  {/* JIKA DATA KOSONG TAMPILKAN PESAN INI */}
                  {mails.length === 0 ? (
                    <div className="flex justify-center items-center h-48 text-slate-500">
                      Tidak ada email masuk.
                    </div>
                  ) : (
                    mails.map((mail) => (
                      <div
                        key={mail.id}
                        onClick={() => setSelectedId(mail.id)}
                        className={`flex items-center px-4 py-2 border-b cursor-pointer hover:shadow-[inset_1px_0_0_#dadce0,inset_-1px_0_0_#dadce0,0_1px_2px_0_rgba(60,64,67,.3)] z-0 hover:z-10 group bg-white text-sm transition-all ${
                          !mail.read
                            ? "font-bold text-slate-900 bg-slate-50/50"
                            : "text-slate-600"
                        }`}
                      >
                        <div className="flex items-center gap-3 w-16 text-slate-400">
                          <Square size={18} className="hover:text-slate-600" />
                          <Star size={18} className="hover:text-yellow-400" />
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
            /* HALAMAN DETAIL */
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
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical size={18} />
                        </Button>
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
                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-slate-500"
                          >
                            <Download size={16} />
                          </Button>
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
