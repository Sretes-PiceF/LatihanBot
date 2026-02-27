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
  Mail,
  ArchiveRestore,
  ArrowLeft,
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
  const [activeTab, setActiveTab] = useState("all");

  const { locale } = useLang();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();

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
    <div className="flex h-screen bg-[#f6f8fc] overflow-hidden">
      {/* CSS INJECTOR UNTUK MERENDER HTML AGAR SESUAI TAG */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .content-render h1 { font-size: 24px !important; font-weight: 800 !important; margin-bottom: 15px !important; text-align: center; text-decoration: underline; }
        .content-render p { font-size: 16px !important; margin-bottom: 10px !important; line-height: 1.6; text-align: justify; }
        .content-render b, .content-render strong { font-weight: bold !important; }
        .content-render ul { list-style-type: disc !important; margin-left: 20px !important; margin-bottom: 10px !important; }
      `,
        }}
      />

      {/* --- SISI KIRI: DAFTAR EMAIL --- */}
      <div className="w-[350px] lg:w-[450px] flex flex-col border-r border-slate-200 bg-white shrink-0">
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
              className="pl-10 bg-slate-50 border-slate-200 h-9 text-sm focus-visible:ring-blue-500"
            />
          </div>
        </div>

        <div className="h-10 px-4 border-b flex items-center justify-between bg-white shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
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
              className={`relative flex flex-col px-5 py-4 border-b cursor-pointer transition-all ${
                selectedId === mail.id
                  ? "bg-blue-50 shadow-[inset_4px_0_0_#2563eb]"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span
                  className={`text-sm truncate ${!mail.read ? "font-bold text-slate-900" : "text-slate-600"}`}
                >
                  {mail.senderName}
                </span>
                <span className="text-[10px] text-slate-400">{mail.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <div onClick={(e) => toggleSelect(mail.id, e)}>
                  {selectedIds.includes(mail.id) ? (
                    <CheckSquare size={14} className="text-blue-600" />
                  ) : (
                    <Square size={14} className="text-slate-200" />
                  )}
                </div>
                <h4 className="text-xs truncate flex-1">{mail.subject}</h4>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* --- SISI KANAN: DETAIL (KERTAS SURAT RESMI) --- */}
      <div className="flex-1 flex flex-col bg-[#f8fafc]">
        {!selectedId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300">
            <Mail size={48} className="mb-4 opacity-10" />
            <p className="text-sm font-medium">Pilih pesan untuk dibaca</p>
          </div>
        ) : (
          <>
            <div className="h-14 border-b flex items-center px-6 justify-between shrink-0 bg-white shadow-sm z-10">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedId(null)}
                  className="md:hidden"
                >
                  <ArrowLeft />
                </Button>
                <Button variant="ghost" size="icon">
                  <Archive size={18} />
                </Button>
                <Button variant="ghost" size="icon" className="text-red-500">
                  <Trash2 size={18} />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                >
                  <Printer size={16} className="mr-2" /> Cetak
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical size={18} />
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1">
              {!detailData ? (
                <div className="p-10 text-center animate-pulse">Memuat...</div>
              ) : (
                <div className="p-6 md:p-12">
                  <div className="max-w-[800px] mx-auto bg-white shadow-2xl border border-slate-300 min-h-[1000px] p-10 md:p-16 flex flex-col">
                    {/* --- KOP SURAT RESMI --- */}
                    <div className="flex items-center mb-1 relative">
                      {/* Logo Instansi */}
                      <div className="absolute left-0">
                        <img
                          src={detailData.senderLogo}
                          alt="logo"
                          className="h-24 w-24 object-contain"
                        />
                      </div>

                      {/* Teks Kop Surat */}
                      <div className="w-full text-center flex flex-col justify-center px-24">
                        <h2 className="text-xl font-bold uppercase leading-tight">
                          Pemerintah Provinsi{" "}
                          {detailData.location || "DKI Jakarta"}
                        </h2>
                        <h2 className="text-2xl font-extrabold uppercase leading-tight">
                          Dinas Pendidikan
                        </h2>
                        <h1 className="text-2xl font-black uppercase leading-tight tracking-wide">
                          {detailData.senderName}
                        </h1>
                        <p className="text-[12px] font-medium mt-1 leading-tight">
                          {detailData.senderAddress ||
                            "Jl. Raya Pendidikan No. 123, Indonesia"}
                        </p>
                        <p className="text-[11px] italic">
                          Email: {detailData.senderEmail} | Website: www.
                          {detailData.senderName
                            .toLowerCase()
                            .replace(/\s/g, "")}
                          .go.id
                        </p>
                      </div>
                    </div>

                    {/* Garis Kop Surat (Double Line Style) */}
                    <div className="border-b-[3px] border-black w-full mt-2"></div>
                    <div className="border-b-[1px] border-black w-full mt-[2px] mb-8"></div>

                    {/* Nomor Surat & Tanggal */}
                    <div className="flex justify-between text-sm mb-10">
                      <div className="flex flex-col">
                        <p>Nomor : {detailData.id}/DISDIK/2026</p>
                        <p>Sifat : Penting</p>
                        <p>Lampiran : -</p>
                        <p>Hal : {detailData.subject}</p>
                      </div>
                      <div className="text-right">
                        <p>
                          {detailData.location || "Jakarta"}, {detailData.date}
                        </p>
                      </div>
                    </div>

                    {/* ISI SURAT (DARI FIELD FILE) */}
                    <div
                      className="content-render text-slate-900 flex-1 font-serif"
                      dangerouslySetInnerHTML={{
                        __html: renderLetterContent(),
                      }}
                    />

                    {/* Tanda Tangan (Opsional) */}
                    <div className="mt-20 self-end text-right w-64 text-sm mr-10">
                      <p className="font-bold uppercase">
                        Kepala {detailData.senderName},
                      </p>
                      <div className="h-24"></div>
                      <p className="font-bold underline uppercase">
                        Nama Pejabat Terkait, M.Pd
                      </p>
                      <p>NIP. 19820311 200501 1 002</p>
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>
          </>
        )}
      </div>
    </div>
  );
}
