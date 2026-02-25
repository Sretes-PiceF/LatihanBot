"use client";

import React from "react";
import {
  Archive,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CornerUpLeft,
  CornerUpRight,
  MoreVertical,
  Printer,
  Star,
  Trash2,
  Inbox,
  Send,
  File,
  Clock,
  Plus,
  Search,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

export default function EmailDetailView() {
  // Mock data untuk isi email (HTML)
  const emailData = {
    subject: "Update Proyek: Desain Dashboard Baru 🎨",
    senderName: "Budi Santoso",
    senderEmail: "budi.santoso@perusahaan.com",
    date: "24 Feb 2024, 14:20",
    htmlContent: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #334155;">
        <h2 style="color: #1e293b;">Halo Tim,</h2>
        <p>Saya baru saja menyelesaikan draf awal untuk desain dashboard baru. Ada beberapa perubahan besar pada:</p>
        <ul style="padding-left: 20px;">
          <li>Skema warna yang lebih modern (Blue-Slate)</li>
          <li>Optimasi loading halaman hingga 40%</li>
          <li>Integrasi langsung dengan <strong>Shadcn UI</strong></li>
        </ul>
        <div style="background-color: #f1f5f9; padding: 15px; border-left: 4px solid #3b82f6; margin: 20px 0;">
          "Kami ingin memastikan user experience tetap simpel namun powerful."
        </div>
        <p>Silakan cek tautan berikut untuk detailnya:</p>
        <a href="#" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; display: inline-block;">Lihat Prototype</a>
        <br/><br/>
        <p>Terima kasih,<br/><strong>Budi</strong></p>
      </div>
    `,
  };

  return (
    <div className="flex h-screen bg-white">
      {/* SIDEBAR */}
      <aside className="w-64 flex flex-col border-r bg-slate-50/30 hidden md:flex">
        <div className="p-4">
          <Button
            className="w-full justify-start gap-2 shadow-sm bg-white text-slate-900 border hover:bg-slate-50"
            variant="outline"
          >
            <Plus className="h-5 w-5 text-blue-600" />
            <span className="font-semibold text-sm">Tulis</span>
          </Button>
        </div>
        <nav className="flex-1 px-2 space-y-0.5">
          <SidebarItem icon={<Inbox size={18} />} label="Kotak Masuk" active />
          <SidebarItem icon={<Star size={18} />} label="Berbintang" />
          <SidebarItem icon={<Clock size={18} />} label="Ditunda" />
          <SidebarItem icon={<Send size={18} />} label="Terkirim" />
          <SidebarItem icon={<File size={18} />} label="Draf" />
          <SidebarItem icon={<Trash2 size={18} />} label="Sampah" />
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TOP SEARCH HEADER */}
        <header className="h-16 border-b flex items-center justify-between px-4 gap-4 bg-white">
          <div className="flex-1 max-w-2xl relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <Input
              placeholder="Telusuri dalam email"
              className="pl-10 bg-slate-100 border-none focus-visible:bg-white focus-visible:ring-1"
            />
          </div>
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </header>

        {/* TOOLBAR */}
        <div className="h-12 border-b flex items-center justify-between px-4 text-slate-600 shrink-0 bg-white">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ArrowLeft size={18} />
            </Button>
            <div className="w-px h-6 bg-slate-200 mx-1" />
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Archive size={18} />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Trash2 size={18} />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <MoreVertical size={18} />
            </Button>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ChevronLeft size={18} />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>

        {/* EMAIL BODY CONTENT */}
        <ScrollArea className="flex-1 bg-white">
          <div className="max-w-4xl mx-auto p-6 lg:p-10">
            {/* Subject */}
            <div className="flex items-start justify-between mb-8">
              <h1 className="text-2xl font-normal text-slate-800 flex-1">
                {emailData.subject}
              </h1>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Printer size={18} />
                </Button>
                <Button variant="ghost" size="icon">
                  <ExternalLink size={18} />
                </Button>
              </div>
            </div>

            {/* Sender Info */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-orange-100 text-orange-700">
                    B
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">
                      {emailData.senderName}
                    </span>
                    <span className="text-slate-500 text-xs">{`<${emailData.senderEmail}>`}</span>
                  </div>
                  <div className="text-xs text-slate-500">kepada saya</div>
                </div>
              </div>
              <div className="text-xs text-slate-500 flex items-center gap-3">
                <span>{emailData.date}</span>
                <Star size={16} className="text-slate-300" />
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <CornerUpLeft size={18} />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical size={18} />
                </Button>
              </div>
            </div>

            {/* Render HTML Content */}
            <div
              className="prose prose-slate max-w-none min-h-[300px]"
              dangerouslySetInnerHTML={{ __html: emailData.htmlContent }}
            />

            <Separator className="my-8" />

            {/* Reply / Forward Actions */}
            <div className="flex gap-3 pb-10">
              <Button variant="outline" className="rounded-full gap-2 px-6">
                <CornerUpLeft size={16} /> Balas
              </Button>
              <Button variant="outline" className="rounded-full gap-2 px-6">
                <CornerUpRight size={16} /> Teruskan
              </Button>
            </div>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active }) {
  return (
    <button
      className={`w-full flex items-center px-4 py-1.5 rounded-r-full text-sm transition-colors ${
        active
          ? "bg-blue-100 text-blue-700 font-semibold"
          : "text-slate-600 hover:bg-slate-200"
      }`}
    >
      <span className="mr-4">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
