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
  FileDown, // Icon tambahan untuk Download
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

  // Ref untuk menargetkan kertas A4 saat download PDF
  const certificateRef = useRef(null);

  // 1. Fetch Daftar Email
  useEffect(() => {
    if (params.id) {
      const isArchived = activeTab === "archived";
      fetch(`/${locale}/api/mails?orgId=${params.id}&isArchived=${isArchived}`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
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

  // 3. LOGIKA AUTO-READ 5 DETIK
  useEffect(() => {
    let timer;
    if (selectedId && detailData && detailData.read === false) {
      timer = setTimeout(() => {
        handleMarkAsRead(selectedId);
      }, 5000); // 5 detik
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
      console.error("Gagal mengubah status baca:", err);
    }
  };

  // Fitur Download ke PDF
  const handleDownloadPDF = async () => {
    if (typeof window !== "undefined" && detailData) {
      // Import dinamis agar tidak error di server-side (Next.js)
      const html2pdf = (await import("html2pdf.js")).default;
      const element = certificateRef.current;
      const options = {
        margin: 0,
        filename: `Surat_${detailData.id}_${detailData.subject}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };
      html2pdf().set(options).from(element).save();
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
        .content-render h1 { font-size: 16pt !important; font-weight: bold !important; margin-bottom: 15px !important; text-align: center; text-decoration: underline; }
        .content-render p { font-size: 12pt !important; margin-bottom: 10px !important; line-height: 1.5; text-align: justify; }
        .content-render b, .content-render strong { font-weight: bold !important; }
        .content-render table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        .content-render th, .content-render td { border: 1px solid black; padding: 8px; font-size: 11pt; }
        .content-render th { background-color: #f2f2f2; }

        .a4-paper {
          width: 210mm;
          min-height: 297mm;
          padding: 20mm 25mm;
          margin: 0 auto;
          background: white;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          box-sizing: border-box;
          position: relative;
          color: black;
          font-family: "Times New Roman", Times, serif;
          display: flex;
          flex-direction: column;
        }

        @media print {
          @page { size: A4; margin: 0; }
          body * { visibility: hidden; }
          .a4-paper, .a4-paper * { visibility: visible; }
          .a4-paper { 
            position: absolute; 
            left: 0; 
            top: 0; 
            margin: 0; 
            box-shadow: none; 
          }
        }
      `,
        }}
      />

      {/* --- SISI KIRI: DAFTAR EMAIL --- */}
      <div className="w-[350px] lg:w-[420px] flex flex-col border-r border-slate-200 bg-white shrink-0 print:hidden h-full">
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
          <div className="relative font-sans">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-50 border-slate-200 h-9 text-sm"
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

        <ScrollArea className="flex-1 font-sans">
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
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rounded-full" />
              )}
              <div className="flex justify-between items-start mb-1">
                <span
                  className={`text-sm truncate ${!mail.read ? "font-bold text-slate-900" : "text-slate-600"}`}
                >
                  {mail.senderName}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {mail.date}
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

      {/* --- SISI KANAN: WORKSPACE A4 --- */}
      <div className="flex-1 flex flex-col bg-[#cbd5e1] overflow-hidden relative">
        {!selectedId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 print:hidden h-full font-sans">
            <Mail size={48} className="mb-4 opacity-10" />
            <p className="text-sm font-medium">Pilih pesan untuk dibaca</p>
          </div>
        ) : (
          <>
            {/* Action Bar */}
            <div className="h-14 border-b flex items-center px-6 justify-between shrink-0 bg-white shadow-sm z-20 print:hidden font-sans">
              <div className="flex items-center gap-3">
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
              </div>
              <div className="flex items-center gap-2">
                {/* <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadPDF}
                  className="gap-2 font-bold h-9"
                >
                  <FileDown size={16} /> Unduh PDF
                </Button> */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="gap-2 font-bold h-9"
                >
                  <Printer size={16} /> Cetak
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1 w-full h-screen">
              {!detailData ? (
                <div className="p-10 text-center animate-pulse">
                  Memuat Surat...
                </div>
              ) : (
                <div className="pt-10 pb-24 px-4 print:p-0 flex justify-center">
                  {/* --- KOMPONEN KERTAS A4 (Target PDF Ref) --- */}
                  <div className="a4-paper shadow-2xl" ref={certificateRef}>
                    {/* KOP SURAT */}
                    <div className="flex items-center mb-1 relative">
                      <div className="absolute left-0">
                        <img
                          src={detailData.senderLogo}
                          alt="logo"
                          className="h-28 w-28 object-contain"
                        />
                      </div>
                      <div className="w-full text-center flex flex-col justify-center px-24">
                        <h2 className="text-[14pt] font-bold uppercase leading-tight">
                          Pemerintah Provinsi{" "}
                          {detailData.location || "DKI Jakarta"}
                        </h2>
                        <h2 className="text-[16pt] font-bold uppercase leading-tight">
                          Dinas Pendidikan
                        </h2>
                        <h1 className="text-[18pt] font-black uppercase leading-tight tracking-wide">
                          {detailData.senderName}
                        </h1>
                        <p className="text-[10pt] font-medium mt-1 leading-tight">
                          {detailData.senderAddress ||
                            "Jl. Raya Pendidikan No. 123, Indonesia"}
                        </p>
                        <p className="text-[9pt] italic text-blue-800">
                          Email: {detailData.senderEmail} | Laman: www.
                          {detailData.senderName
                            .toLowerCase()
                            .replace(/\s/g, "")}
                          .go.id
                        </p>
                      </div>
                    </div>

                    <div className="border-b-[3.5px] border-black w-full mt-3"></div>
                    <div className="border-b-[1px] border-black w-full mt-[1.5px] mb-8"></div>

                    {/* NOMOR & TANGGAL */}
                    <div className="flex justify-between text-[11pt] mb-10">
                      <div className="flex flex-col">
                        <p>Nomor : 421.3/{detailData.id}/DISDIK/2026</p>
                        <p>Sifat : Penting</p>
                        <p>Lampiran : -</p>
                        <p>
                          Hal : <b>{detailData.subject}</b>
                        </p>
                      </div>
                      <div className="text-right">
                        <p>
                          {detailData.location || "Jakarta"}, {detailData.date}
                        </p>
                      </div>
                    </div>

                    {/* TUJUAN */}
                    <div className="mb-10 text-[12pt]">
                      <p>Yth. Bapak/Ibu Pimpinan DU-DI</p>
                      <p>
                        <b>PT. Glints</b>
                      </p>
                      <p>di jl. jakarta no.1233332, DKI Jakarta</p>
                    </div>

                    {/* ISI SURAT */}
                    <div
                      className="content-render flex-1"
                      dangerouslySetInnerHTML={{
                        __html: renderLetterContent(),
                      }}
                    />

                    {/* TANDA TANGAN */}
                    <div className="mt-16 self-end text-left w-[70mm] text-[12pt]">
                      <p>Hormat Kami</p>
                      <p className="text-[11pt] mb-0">
                        Kepala {detailData.senderName},
                      </p>
                      <div className="h-24"></div>
                      <p className="font-bold underline uppercase mb-0">
                        NAMA PEJABAT TERKAIT, M.Pd
                      </p>
                      <p className="text-[11pt] mb-0">Pembina Tingkat I</p>
                      <p className="text-[11pt]">NIP. 19820311 200501 1 002</p>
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
