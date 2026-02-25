"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Inbox,
  Star,
  Trash2,
  Search,
  Square,
  CheckSquare,
  ArchiveRestore, // Icon untuk Unarchive
  ArrowLeft,
  Printer,
  CornerUpLeft,
  CornerUpRight,
  FileText,
  Download,
  Archive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";

export default function ArchiveMailPage() {
  const [mails, setMails] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detailData, setDetailData] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const { locale } = useLang();
  const params = useParams();
  const router = useRouter();
  const currentOrgId = params.id;

  // 1. Fetch data dengan parameter isArchived=true
  useEffect(() => {
    if (currentOrgId) {
      // Kita asumsikan API mendukung filter isArchived
      fetch(`/${locale}/api/mails?orgId=${currentOrgId}&isArchived=true`)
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
        mail.senderName.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [mails, searchQuery]);

  return (
    <div className="flex h-screen bg-[#f6f8fc]">
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f6f8fc]">
        {/* HEADER / SEARCH BAR */}
        <div className="px-4 py-2 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="text-slate-600"
          >
            <ArrowLeft size={20} />
          </Button>
          <div className="flex-1 max-w-2xl relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <Input
              placeholder="Cari di arsip..."
              className="pl-10 bg-slate-100 border-none focus-visible:bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 text-slate-500 font-medium px-2">
            <Archive size={18} />
            <span>Arsip</span>
          </div>
        </div>

        <div className="flex-1 overflow-hidden bg-white md:rounded-tl-2xl shadow-sm border border-slate-200 flex flex-col">
          {!selectedId ? (
            <>
              {/* TOOLBAR */}
              <div className="h-12 border-b flex items-center px-4 text-slate-600 bg-white shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 mr-4"
                  onClick={handleSelectAll}
                >
                  {selectedIds.length > 0 ? (
                    <CheckSquare size={18} className="text-blue-600" />
                  ) : (
                    <Square size={18} />
                  )}
                </Button>

                {selectedIds.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-2 text-slate-600"
                    >
                      <ArchiveRestore size={18} /> Pindahkan ke Inbox
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-600"
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                )}
              </div>

              <ScrollArea className="flex-1">
                <div className="flex flex-col pb-10">
                  {filteredMails.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
                      <Archive size={48} className="opacity-20" />
                      <p>Folder arsip kosong</p>
                    </div>
                  ) : (
                    filteredMails.map((mail) => (
                      <div
                        key={mail.id}
                        onClick={() => setSelectedId(mail.id)}
                        className={`flex items-center px-4 py-2 border-b cursor-pointer hover:bg-slate-50 transition-all ${
                          selectedIds.includes(mail.id)
                            ? "bg-blue-50"
                            : "bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-3 w-12 text-slate-400">
                          <div onClick={(e) => toggleSelect(mail.id, e)}>
                            {selectedIds.includes(mail.id) ? (
                              <CheckSquare
                                size={18}
                                className="text-blue-600"
                              />
                            ) : (
                              <Square size={18} />
                            )}
                          </div>
                        </div>
                        <div className="w-48 truncate pr-4 text-sm font-medium">
                          {mail.senderName}
                        </div>
                        <div className="flex-1 flex items-center truncate text-sm">
                          <span className="text-slate-900">{mail.subject}</span>
                          <span className="text-slate-400 mx-2">-</span>
                          <span className="text-slate-500 truncate">
                            {mail.snippet}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 font-medium">
                          {mail.date}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </>
          ) : (
            /* DETAIL VIEW */
            <>
              <div className="h-12 border-b flex items-center justify-between px-4 bg-white">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedId(null)}
                  >
                    <ArrowLeft size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-slate-600"
                  >
                    <ArchiveRestore size={18} /> Batalkan Arsip
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-slate-600"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>

              <ScrollArea className="flex-1 bg-white">
                {!detailData ? (
                  <div className="flex h-64 items-center justify-center text-slate-500">
                    Memuat...
                  </div>
                ) : (
                  <div className="max-w-4xl mx-auto p-6 lg:p-10">
                    <h1 className="text-2xl mb-8 text-slate-800">
                      {detailData.subject}
                    </h1>
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={detailData.senderLogo} />
                          <AvatarFallback>
                            {detailData.senderName?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-bold">
                            {detailData.senderName}{" "}
                            <span className="font-normal text-slate-500">{`<${detailData.senderEmail}>`}</span>
                          </p>
                          <p className="text-xs text-slate-500">kepada saya</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-500">
                        {detailData.date}
                      </span>
                    </div>
                    <div
                      className="text-slate-800 leading-relaxed text-sm md:text-base"
                      dangerouslySetInnerHTML={{
                        __html: detailData.description,
                      }}
                    />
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
