"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Search, Inbox, Mail, Star, Pencil, Plus } from "lucide-react"; // Tambahkan icon Star
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";
import ComposeMailDialog from "@/components/Dialog/send-mails";

export default function MailLayout({ children }) {
  const [mails, setMails] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // all, unread, starred, archived
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const params = useParams();
  const slugId = params?.slugId;
  const { t, locale } = useLang();
  const parts = slugId
    ? typeof slugId === "string"
      ? slugId.split("-")
      : []
    : [];
  const id = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const slug = parts.slice(0, -1).join("-"); // Gabungkan sisanya sebagai slug
  const router = useRouter();
  const pathname = usePathname();
  const { formatDate } = useDateFormatter();

  const currentMailId = params.mailId;

  // 1. Fetch Daftar Email
  useEffect(() => {
    if (id) {
      // Hanya tab 'archived' yang mengambil data terarsip, tab lain (all, unread, starred) mengambil inbox
      const isArchived = activeTab === "archived";
      fetch(`/${locale}/api/mails?senderId=${id}&isArchived=${isArchived}`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
  }, [locale, id, activeTab]);

  const filteredMails = useMemo(() => {
    let list = mails;

    // Filter berdasarkan Tab
    if (activeTab === "unread") {
      list = list.filter((m) => !m.read);
    } else if (activeTab === "starred") {
      list = list.filter((m) => m.starred); // Pastikan field 'starred' ada di data API Anda
    }

    // Filter berdasarkan Pencarian
    return list.filter(
      (m) =>
        m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.senderName.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [mails, searchQuery, activeTab]);

  return (
    <div className="flex h-screen w-full bg-[#f6f8fc] overflow-hidden">
      {/* --- SIDEBAR KIRI: DAFTAR EMAIL (STATIS) --- */}
      <div className="w-[350px] lg:w-[420px] flex flex-col border-r border-slate-200 bg-white shrink-0 h-full">
        <div className="p-4 border-b flex flex-col gap-4 shrink-0">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-800 px-1">
              Surat Keluar
            </h1>
            <Button
              onClick={() => setIsComposeOpen(true)}
              className="bg-orange-600 hover:bg-orange-700 size-8 rounded-lg"
            >
              <Plus size={10} />
            </Button>
          </div>

          <div className="flex p-1 bg-slate-100 rounded-lg gap-1">
            <Button
              variant={activeTab === "all" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-[11px] h-8 ${activeTab === "all" ? "bg-orange-100 text-orange-700 shadow-sm font-semibold" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              Semua
            </Button>
            <Button
              variant={activeTab === "unread" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-[11px] h-8 ${activeTab === "unread" ? "bg-orange-100 text-orange-700 shadow-sm font-semibold" : ""}`}
              onClick={() => setActiveTab("unread")}
            >
              Belum Dibaca
            </Button>
            {/* TAB BERBINTANG */}
            <Button
              variant={activeTab === "starred" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-[11px] h-8 ${activeTab === "starred" ? "bg-orange-100 text-orange-700 shadow-sm font-semibold" : ""}`}
              onClick={() => setActiveTab("starred")}
            >
              Berbintang
            </Button>
            <Button
              variant={activeTab === "archived" ? "white" : "ghost"}
              size="sm"
              className={`flex-1 text-[11px] h-8 ${activeTab === "archived" ? "bg-orange-100 text-orange-700 shadow-sm font-semibold" : ""}`}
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

        <ScrollArea className="flex-1 font-sans">
          {filteredMails.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-10 text-slate-400">
              <Inbox size={32} className="mb-2 opacity-20" />
              <p className="text-sm italic">Tidak ada pesan</p>
            </div>
          ) : (
            filteredMails.map((mail) => (
              <div
                key={mail.id}
                onClick={() =>
                  router.push(
                    `/${locale}/organizations/${slug}-${id}/outbox/${mail.id}`,
                  )
                }
                className={`relative flex flex-col px-6 py-4 border-b cursor-pointer transition-all ${
                  currentMailId === mail.id
                    ? "bg-orange-50 shadow-[inset_4px_0_0_#2563eb]"
                    : "hover:bg-slate-50 bg-white"
                }`}
              >
                {!mail.read && (
                  <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-orange-600 rounded-full" />
                )}
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2 truncate">
                    <span
                      className={`text-sm truncate ${!mail.read ? "font-bold text-slate-900" : "text-slate-600"}`}
                    >
                      {mail.senderName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {/* Indikator Bintang Kecil di List */}
                    {mail.starred && (
                      <Star
                        size={12}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    )}
                    <span className="text-[10px] text-slate-400 font-medium">
                      {formatDate(mail.date)}
                    </span>
                  </div>
                </div>
                <h4
                  className={`text-xs truncate ${!mail.read ? "font-semibold text-slate-800" : "text-slate-500 font-normal"}`}
                >
                  {mail.subject}
                </h4>
              </div>
            ))
          )}
        </ScrollArea>
      </div>

      {/* --- SISI KANAN: DETAIL --- */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
        {children}
      </div>
      <ComposeMailDialog open={isComposeOpen} setOpen={setIsComposeOpen} />
    </div>
  );
}
