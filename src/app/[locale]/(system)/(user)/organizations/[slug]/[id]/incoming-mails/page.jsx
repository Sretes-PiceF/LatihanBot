"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import {
  Inbox,
  Star,
  Trash2,
  Search,
  Square,
  CheckSquare,
  Archive,
  Package,
  Paperclip,
  ArchiveIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";

export default function MailListPage() {
  const [mails, setMails] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const { locale } = useLang();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname(); // Mengambil URL saat ini

  // 1. Fetch Daftar Email (Hanya yang isArchived = false)
  useEffect(() => {
    if (params.id) {
      fetch(`/${locale}/api/mails?orgId=${params.id}&isArchived=false`)
        .then((res) => res.json())
        .then((data) => setMails(data));
    }
  }, [locale, params.id]);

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
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* HEADER SEARCH */}

        {/* CONTAINER LIST */}
        <div className="flex-1 overflow-hidden bg-white md:rounded-tl-2xl shadow-sm border border-slate-200 flex flex-col">
          <div className="h-12 border-b flex items-center px-4 text-slate-600 bg-white shrink-0 justify-between">
            <div className="flex flex-row items-center">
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

              {selectedIds.length > 0 && (
                <div className="flex items-center gap-1 ml-4 animate-in fade-in slide-in-from-left-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-600"
                  >
                    <Archive size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-600"
                  >
                    <Trash2 size={18} />
                  </Button>
                  <span className="text-xs text-slate-500 ml-2">
                    {selectedIds.length} terpilih
                  </span>
                </div>
              )}
            </div>

            <div className="px-4 py-2 flex items-center gap-2">
              <div className="relative w-full md:w-48">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Cari..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTerapkan(true)}
                  className="pl-9 h-9 text-sm bg-white"
                />
              </div>
              <Button
                variant="outline"
                className="gap-2 text-slate-600"
                onClick={() => router.push(`${pathname}/archives`)}
              >
                <ArchiveIcon size={18} />
                <span className="hidden md:inline">Lihat Arsip</span>
              </Button>
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="flex flex-col pb-10">
              {filteredMails.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-48 text-slate-400">
                  <Inbox size={40} className="mb-2 opacity-20" />
                  <p>Tidak ada email masuk.</p>
                </div>
              ) : (
                filteredMails.map((mail) => (
                  <div
                    key={mail.id}
                    // NAVIGASI KE HALAMAN DETAIL BARU
                    onClick={() => router.push(`${pathname}/${mail.id}`)}
                    className={`flex items-center px-4 py-2 border-b cursor-pointer hover:shadow-md transition-all ${
                      selectedIds.includes(mail.id)
                        ? "bg-blue-50/50"
                        : "bg-white"
                    } ${!mail.read ? "font-bold text-slate-900 bg-slate-50/30" : "text-slate-600 font-normal"}`}
                  >
                    <div className="flex items-center gap-3 w-16 text-slate-400">
                      <div onClick={(e) => toggleSelect(mail.id, e)}>
                        {selectedIds.includes(mail.id) ? (
                          <CheckSquare size={18} className="text-blue-600" />
                        ) : (
                          <Square size={18} />
                        )}
                      </div>
                      <Star
                        size={18}
                        className="hidden md:block hover:text-yellow-400"
                      />
                    </div>
                    <div className="w-40 md:w-48 truncate pr-2">
                      {mail.senderName}
                    </div>
                    <div className="flex-1 flex items-center truncate">
                      <span className="truncate">{mail.subject}</span>
                      <span className="text-slate-400 mx-2">-</span>
                      <span className="text-slate-500 font-normal truncate">
                        {mail.snippet}
                      </span>
                    </div>
                    {mail.hasAttachment && (
                      <Paperclip size={16} className="text-slate-400 mx-2" />
                    )}
                    <div className="w-24 text-right text-xs text-slate-500">
                      {mail.date}
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </main>
    </div>
  );
}
