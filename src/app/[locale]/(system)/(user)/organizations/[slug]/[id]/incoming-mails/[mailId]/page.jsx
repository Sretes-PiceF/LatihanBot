"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Trash2,
  Archive,
  Printer,
  Star,
  FileText,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";

export default function MailDetailPage() {
  const [data, setData] = useState(null);
  const params = useParams();
  const router = useRouter();
  const { locale } = useLang();

  // 1. Fetch data detail
  useEffect(() => {
    fetch(`/${locale}/api/mails/${params.mailId}`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [params.mailId, locale]);

  // 2. LOGIKA TIMER 5 DETIK
  useEffect(() => {
    let timer;

    if (data && data.read === false) {
      console.log("Timer auto-read dimulai...");
      timer = setTimeout(() => {
        markAsRead();
      }, 5000);
    }

    return () => {
      if (timer) {
        console.log("Timer dibatalkan (user keluar halaman)");
        clearTimeout(timer);
      }
    };
  }, [data]);

  const markAsRead = async () => {
    try {
      await fetch(`/${locale}/api/mails/${params.mailId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: true }),
      });
      console.log("Email berhasil ditandai sebagai terbaca");
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) return <div className="p-10 text-center">Memuat...</div>;

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Toolbar Atas */}
      <div className="h-12 border-b flex items-center px-4 gap-4 shrink-0">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft size={18} />
        </Button>
        <Separator orientation="vertical" className="h-6" />
        <Button variant="ghost" size="icon">
          <Archive size={18} />
        </Button>
        <Button variant="ghost" size="icon">
          <Trash2 size={18} />
        </Button>
      </div>

      <ScrollArea className="flex-1 p-6 lg:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <h1 className="text-2xl font-normal text-slate-800">
              {data.subject}
            </h1>
            <Button variant="ghost" size="icon">
              <Printer size={18} />
            </Button>
          </div>

          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={data.senderLogo} />
                <AvatarFallback>{data.senderName?.[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-bold">
                  {data.senderName}{" "}
                  <span className="font-normal text-slate-500">{`<${data.senderEmail}>`}</span>
                </p>
                <p className="text-xs text-slate-500">kepada saya</p>
              </div>
            </div>
            <span className="text-xs text-slate-500">{data.date}</span>
          </div>

          <div
            className="prose prose-slate max-w-none text-slate-800"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />

          {data.file && (
            <div className="mt-10 p-4 border rounded-lg w-64 flex items-center gap-3">
              <FileText className="text-red-500" />
              <div className="flex-1 truncate text-sm font-medium">
                {data.file}
              </div>
              <Download size={16} className="text-slate-400" />
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
