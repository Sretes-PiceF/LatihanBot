"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Inbox,
  Send,
  FileText,
  Plus,
  ArrowRight,
  Clock,
  LayoutDashboard,
  Loader2,
  Mail,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";

export default function MailDashboard() {
  const router = useRouter();
  const { locale, slug, id } = useParams();
  const { formatDate } = useDateFormatter();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ inbox: [], sent: [], templates: [] });

  useEffect(() => {
    if (!id) return;
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [resInbox, resSent, resTemplates] = await Promise.all([
          fetch(`/${locale}/api/mails?orgId=${id}&isArchived=false`),
          fetch(`/${locale}/api/mails?senderId=${id}`),
          fetch(`/${locale}/api/templates?orgId=${id}`),
        ]);
        setData({
          inbox: await resInbox.json(),
          sent: await resSent.json(),
          templates: await resTemplates.json(),
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [locale, id]);

  const recentActivities = useMemo(() => {
    const combined = [
      ...data.inbox.map((m) => ({ ...m, category: "masuk" })),
      ...data.sent.map((m) => ({ ...m, category: "keluar" })),
    ];
    return combined
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 12);
  }, [data]);

  if (loading)
    return (
      <div className="flex h-screen w-full items-center justify-center bg-white text-orange-600">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );

  return (
    <div className="h-screen w-full bg-[#f8fafc] flex flex-col overflow-hidden text-slate-900 font-sans">
      {/* HEADER RINGKAS */}
      <header className="h-14 border-b bg-white flex items-center justify-between px-6 shrink-0 z-10">
        <div className="flex items-center gap-2 text-orange-600">
          <Sparkles size={18} />
          <h1 className="text-sm font-black uppercase tracking-widest text-slate-800">
            Mail Hub
          </h1>
        </div>
        <Button
          size="sm"
          onClick={() =>
            router.push(
              `/${locale}/organizations/${slug}/${id}/incoming-mails/compose`,
            )
          }
          className="bg-orange-600 hover:bg-orange-700 text-white h-8 px-4 font-bold text-xs rounded-md shadow-sm shadow-orange-200"
        >
          <Plus size={14} className="mr-1.5" /> Tulis Surat
        </Button>
      </header>

      {/* MAIN LAYOUT */}
      <main className="flex-1 p-4 grid grid-cols-1 md:grid-cols-12 gap-4 overflow-hidden">
        {/* KOLOM KIRI (7 Column) */}
        <div className="md:col-span-8 flex flex-col gap-4 overflow-hidden h-full">
          {/* STATS ROW */}
          <div className="grid grid-cols-3 gap-4 shrink-0">
            {[
              {
                label: "Surat Masuk",
                val: data.inbox.length,
                extra: data.inbox.filter((m) => !m.read).length,
                color: "text-orange-600",
                path: "incoming-mails",
              },
              {
                label: "Surat Keluar",
                val: data.sent.length,
                color: "text-blue-600",
                path: "outgoing-mails",
              },
              {
                label: "Draft Template",
                val: data.templates.length,
                color: "text-slate-600",
                path: "mail-templates",
              },
            ].map((stat, i) => (
              <Card
                key={i}
                className="shadow-sm border-slate-200 hover:border-orange-300 transition-colors cursor-pointer group"
                onClick={() =>
                  router.push(
                    `/${locale}/organizations/${slug}/${id}/${stat.path}`,
                  )
                }
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      {stat.label}
                    </p>
                    <div className="flex items-end gap-2">
                      <h3
                        className={`text-2xl font-black leading-none ${stat.color}`}
                      >
                        {stat.val}
                      </h3>
                      {stat.extra > 0 && (
                        <span className="text-[10px] font-bold text-orange-500 pb-0.5">
                          {stat.extra} Baru
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-slate-200 group-hover:text-orange-400 transition-colors"
                  />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AKTIVITAS TERBARU */}
          <Card className="flex-1 shadow-sm border-slate-200 overflow-hidden flex flex-col">
            <CardHeader className="p-4 border-b bg-slate-50/50 flex flex-row items-center gap-2">
              <Clock size={14} className="text-orange-600" />
              <CardTitle className="text-[11px] font-black uppercase tracking-widest text-slate-500">
                Aktivitas Terbaru
              </CardTitle>
            </CardHeader>
            <ScrollArea className="flex-1">
              <div className="divide-y divide-slate-100">
                {recentActivities.map((mail) => (
                  <div
                    key={mail.id}
                    onClick={() =>
                      router.push(
                        `/${locale}/organizations/${slug}/${id}/${mail.category === "masuk" ? "incoming-mails" : "outgoing-mails"}/${mail.id}`,
                      )
                    }
                    className="p-3 hover:bg-orange-50/50 transition-colors cursor-pointer flex items-center gap-3 group"
                  >
                    <div
                      className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${mail.category === "masuk" ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"}`}
                    >
                      {mail.category === "masuk" ? (
                        <Inbox size={14} />
                      ) : (
                        <Send size={14} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p
                          className={`text-xs font-bold truncate ${mail.read === false ? "text-slate-900" : "text-slate-500"}`}
                        >
                          {mail.category === "masuk"
                            ? mail.senderName
                            : `Ke: ${mail.receiverName}`}
                        </p>
                        <Badge
                          variant="outline"
                          className="text-[8px] h-3.5 px-1 uppercase font-bold border-slate-200 text-slate-400 bg-white"
                        >
                          {mail.category}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">
                        {mail.subject}
                      </p>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 whitespace-nowrap group-hover:text-orange-600">
                      {formatDate(mail.date)}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {/* KOLOM KANAN (5 Column) */}
        <div className="md:col-span-4 flex flex-col gap-4 overflow-hidden h-full">
          {/* QUICK ACTION CARD */}
          <Card className="shadow-sm border-slate-200 shrink-0">
            <CardHeader className="p-4 border-b bg-slate-50/50">
              <CardTitle className="text-[11px] font-black uppercase tracking-widest text-slate-500">
                Navigasi Cepat
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 flex flex-col gap-1">
              <Button
                variant="ghost"
                className="w-full justify-between h-9 text-xs font-bold hover:bg-orange-50 hover:text-orange-600 rounded-md"
                onClick={() =>
                  router.push(
                    `/${locale}/organizations/${slug}/${id}/mail-templates`,
                  )
                }
              >
                Kelola Template Surat
                <ArrowRight size={14} />
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-between h-9 text-xs font-bold hover:bg-orange-50 hover:text-orange-600 rounded-md"
                onClick={() =>
                  router.push(
                    `/${locale}/organizations/${slug}/${id}/incoming-mails`,
                  )
                }
              >
                Manajemen Inbox
                <ArrowRight size={14} />
              </Button>
            </CardContent>
          </Card>

          {/* TEMPLATES LIST */}
          <Card className="flex-1 shadow-sm border-slate-200 overflow-hidden flex flex-col">
            <CardHeader className="p-4 border-b bg-slate-50/50 flex flex-row items-center gap-2">
              <FileText size={14} className="text-orange-600" />
              <CardTitle className="text-[11px] font-black uppercase tracking-widest text-slate-500">
                Template Terakhir
              </CardTitle>
            </CardHeader>
            <ScrollArea className="flex-1">
              <div className="p-2 space-y-1">
                {data.templates.slice(0, 10).map((t) => (
                  <div
                    key={t.id}
                    onClick={() =>
                      router.push(
                        `/${locale}/organizations/${slug}/${id}/mail-templates/${t.id}`,
                      )
                    }
                    className="p-2.5 hover:bg-slate-50 rounded-md flex items-center justify-between cursor-pointer group border border-transparent hover:border-slate-100"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-5 h-5 bg-orange-50 rounded text-orange-600 flex items-center justify-center text-[9px] font-black">
                        {t.name.charAt(0)}
                      </div>
                      <p className="text-[11px] font-bold text-slate-700 truncate group-hover:text-orange-600">
                        {t.name}
                      </p>
                    </div>
                    <ArrowRight
                      size={12}
                      className="text-slate-200 group-hover:text-orange-400"
                    />
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          {/* TIPS/INFO BOX */}
          <div className="p-4 bg-orange-600 text-white rounded-xl shadow-sm shadow-orange-100">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                Informasi
              </span>
            </div>
            <p className="text-[10px] leading-relaxed font-medium opacity-90">
              Selalu periksa status surat masuk untuk memastikan koordinasi
              berjalan lancar.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
