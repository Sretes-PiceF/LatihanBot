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
  Loader2,
  ChevronRight,
  Sparkles,
  BarChart3,
  PieChart as PieChartIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLang } from "@/components/LanguageProvider";
import { useDateFormatter } from "@/utils/formatDate";

const CustomProgress = ({ value, colorClass = "bg-orange-600" }) => (
  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
    <div
      className={`h-full transition-all duration-500 ${colorClass}`}
      style={{ width: `${value}%` }}
    />
  </div>
);

export default function MailDashboard() {
  const router = useRouter();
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

  const analytics = useMemo(() => {
    const total = data.inbox.length + data.sent.length;
    const inboxPercent = total > 0 ? (data.inbox.length / total) * 100 : 0;
    const sentPercent = total > 0 ? (data.sent.length / total) * 100 : 0;
    const readCount = data.inbox.filter((m) => m.read).length;
    const readPercent =
      data.inbox.length > 0 ? (readCount / data.inbox.length) * 100 : 0;

    return { inboxPercent, sentPercent, readPercent, total, readCount };
  }, [data]);

  const recentActivities = useMemo(() => {
    const combined = [
      ...data.inbox.map((m) => ({ ...m, category: "masuk" })),
      ...data.sent.map((m) => ({ ...m, category: "keluar" })),
    ];
    return combined
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 30); // Tingkatkan limit agar mengisi ruang scroll
  }, [data]);

  if (loading)
    return (
      <div className="flex h-screen w-full items-center justify-center bg-white text-orange-600">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );

  return (
    <div className="h-screen w-full bg-[#fcfcfc] flex flex-col overflow-hidden text-slate-900 font-sans">
      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 grid grid-cols-1 md:grid-cols-12 gap-4 overflow-hidden">
        {/* KOLOM KIRI (Aktivitas Terkini) */}
        <div className="md:col-span-7 flex flex-col gap-4 overflow-hidden h-full">
          {/* STATS ROW */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            {[
              {
                label: "Inbox",
                val: data.inbox.length,
                icon: Inbox,
                color: "text-orange-600",
              },
              {
                label: "Sent",
                val: data.sent.length,
                icon: Send,
                color: "text-blue-600",
              },
              {
                label: "Templates",
                val: data.templates.length,
                icon: FileText,
                color: "text-emerald-600",
              },
            ].map((stat, i) => (
              <Card
                key={i}
                className="shadow-none border-slate-200 py-0 bg-white"
              >
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="bg-slate-50 p-2 rounded-lg text-slate-400 shrink-0">
                    <stat.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold text-slate-400 uppercase truncate">
                      {stat.label}
                    </p>
                    <h3
                      className={`text-lg font-black leading-none ${stat.color}`}
                    >
                      {stat.val}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AKTIVITAS TERBARU - Perbaikan Flex agar mengisi ruang */}
          <Card className="flex-1 shadow-none border-slate-200 overflow-hidden flex flex-col bg-white py-0 min-h-0">
            <CardHeader className="p-3 border-b bg-slate-50/50 flex flex-row items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-orange-600" />
                <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                  Aktivitas Terkini
                </CardTitle>
              </div>
            </CardHeader>
            <ScrollArea className="flex-1 w-full">
              <div className="divide-y divide-slate-50 font-sans">
                {recentActivities.map((mail) => (
                  <div
                    key={mail.id}
                    onClick={() =>
                      router.push(
                        `/${locale}/organizations/${slug}-${id}/${mail.category === "masuk" ? "inbox" : "outgoing-mails"}/${mail.id}`,
                      )
                    }
                    className="p-3 hover:bg-slate-50 transition-colors flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      className={`w-7 h-7 rounded flex items-center justify-center shrink-0 ${mail.category === "masuk" ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"}`}
                    >
                      {mail.category === "masuk" ? (
                        <Inbox size={12} />
                      ) : (
                        <Send size={12} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-[11px] font-bold truncate uppercase tracking-tight ${mail.read === false ? "text-slate-900" : "text-slate-500"}`}
                      >
                        {mail.category === "masuk"
                          ? mail.senderName
                          : `Ke: ${mail.receiverName}`}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate font-medium">
                        {mail.subject}
                      </p>
                    </div>
                    <div className="text-[9px] font-bold text-slate-300 group-hover:text-orange-600 transition-colors uppercase whitespace-nowrap">
                      {formatDate(mail.date)}
                    </div>
                  </div>
                ))}
                {recentActivities.length === 0 && (
                  <div className="p-10 text-center text-[11px] text-slate-400 italic">
                    Belum ada aktivitas.
                  </div>
                )}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {/* KOLOM KANAN (Analytics & Templates) */}
        <div className="md:col-span-5 flex flex-col gap-4 overflow-hidden h-full">
          {/* RATIO ANALYTICS */}
          <Card className="shadow-none border-slate-200 bg-white shrink-0 py-0">
            <CardHeader className="p-3 border-b bg-slate-50/50 flex flex-row items-center gap-2">
              <BarChart3 size={14} className="text-orange-600" />
              <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Mail Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] font-black uppercase">
                  <span className="text-slate-400">Incoming vs Outgoing</span>
                  <span className="text-orange-600">
                    {Math.round(analytics.inboxPercent)}% /{" "}
                    {Math.round(analytics.sentPercent)}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full flex overflow-hidden">
                  <div
                    className="bg-orange-500 h-full transition-all"
                    style={{ width: `${analytics.inboxPercent}%` }}
                  />
                  <div
                    className="bg-blue-500 h-full transition-all"
                    style={{ width: `${analytics.sentPercent}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] font-black uppercase">
                  <span className="text-slate-400">Read Ratio (Inbox)</span>
                  <span className="text-emerald-600">
                    {Math.round(analytics.readPercent)}%
                  </span>
                </div>
                <CustomProgress
                  value={analytics.readPercent}
                  colorClass="bg-emerald-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* DISTRIBUTION CHART (SVG DONUT) */}
          <Card className="shadow-none border-slate-200 bg-white shrink-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-6">
                <div className="relative w-20 h-20 shrink-0">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-full h-full rotate-[-90deg]"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="15.9"
                      fill="transparent"
                      stroke="#f8fafc"
                      strokeWidth="4"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15.9"
                      fill="transparent"
                      stroke="#ea580c"
                      strokeWidth="4"
                      strokeDasharray={`${analytics.inboxPercent} 100`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-black text-slate-800">
                      {analytics.total}
                    </span>
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />{" "}
                      Masuk
                    </div>
                    <span className="text-slate-400">{data.inbox.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />{" "}
                      Keluar
                    </div>
                    <span className="text-slate-400">{data.sent.length}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* QUICK TEMPLATES - Perbaikan Flex agar mengisi sisa ruang */}
          <Card className="flex-1 shadow-none border-slate-200 overflow-hidden flex flex-col bg-white py-0 min-h-0">
            <CardHeader className="p-3 border-b bg-slate-50/50 shrink-0">
              <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Quick Templates
              </CardTitle>
            </CardHeader>
            <ScrollArea className="flex-1 w-full">
              <div className="p-1 divide-y divide-slate-50">
                {data.templates.map((t) => (
                  <div
                    key={t.id}
                    onClick={() =>
                      router.push(
                        `/${locale}/organizations/${slug}-${id}/mail-templates/${t.id}`,
                      )
                    }
                    className="p-2.5 hover:bg-slate-50 rounded flex items-center justify-between cursor-pointer group transition-all"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-5 h-5 bg-orange-50 rounded text-orange-600 flex items-center justify-center text-[9px] font-black">
                        {t.name.charAt(0)}
                      </div>
                      <p className="text-[10px] font-bold text-slate-600 truncate group-hover:text-orange-600">
                        {t.name}
                      </p>
                    </div>
                    <ChevronRight
                      size={12}
                      className="text-slate-300 group-hover:text-orange-400"
                    />
                  </div>
                ))}
                {data.templates.length === 0 && (
                  <div className="p-10 text-center text-[10px] text-slate-400 italic">
                    Belum ada template.
                  </div>
                )}
              </div>
            </ScrollArea>
          </Card>
        </div>
      </main>
    </div>
  );
}
