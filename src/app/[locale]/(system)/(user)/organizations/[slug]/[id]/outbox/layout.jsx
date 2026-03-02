"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Search, Inbox, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";

export default function MailLayout({ children }) {
  const [mails, setMails] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const { locale } = useLang();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const { formatDate } = useDateFormatter();

  // Ambil mailId dari URL untuk styling 'active'
  const currentMailId = params.mailId;

  // 1. Fetch Daftar Email
  useEffect(() => {
    if (params.id) {
      const isArchived = activeTab === "archived";
      fetch(
        `/${locale}/api/mails?senderId=${params.id}&isArchived=${isArchived}`,
      )
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
  }, [locale, params.id, activeTab]);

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

  return (
    <div className="flex h-screen w-full bg-[#f6f8fc] overflow-hidden">
      {/* --- SIDEBAR KIRI: DAFTAR EMAIL (STATIS) --- */}
      <div className="w-[350px] lg:w-[420px] flex flex-col border-r border-slate-200 bg-white shrink-0 h-full">
        <div className="p-4 border-b flex flex-col gap-4 shrink-0">
          <h1 className="text-xl font-bold text-slate-800 px-1">Surat Keluar</h1>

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
                // Navigasi ganti URL saja
                onClick={() =>
                  router.push(
                    `/${locale}/organizations/${params.slug}/${params.id}/outbox/${mail.id}`,
                  )
                }
                className={`relative flex flex-col px-6 py-4 border-b cursor-pointer transition-all ${
                  currentMailId === mail.id
                    ? "bg-blue-50 shadow-[inset_4px_0_0_#2563eb]"
                    : "hover:bg-slate-50 bg-white"
                }`}
              >
                {!mail.read && (
                  <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rounded-full" />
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

      {/* --- SISI KANAN: DETAIL (DINAMIS DARI CHILDREN) --- */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
        {children}
      </div>
    </div>
  );
}
