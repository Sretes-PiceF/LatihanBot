"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Filter,
  Search,
  BookOpen,
  Smile,
  Meh,
  Frown,
  Lightbulb,
  Target,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

// --- MOCK DATA JURNAL ---
const JOURNAL_STATS = [
  {
    label: "Jurnal",
    value: "45 Hari",
    icon: BookOpen,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Streak Menulis",
    value: "12 Hari",
    icon: Target,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    label: "Disetujui Mentor",
    value: "40",
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const JOURNAL_ENTRIES = [
  {
    id: 1,
    date: "17 Des 2025",
    day: "Rabu",
    mood: "happy", // happy, neutral, sad
    title: "Eksplorasi Advanced React Patterns & Animasi",
    keyLearning:
      "Hari ini saya belajar banyak tentang 'Compound Components' di React saat membuat Sidebar. Ternyata pola ini membuat kode jauh lebih bersih dibanding passing props berlebihan.",
    challenge:
      "Sempat kesulitan mengatur state animasi pada Collapsible Menu agar smooth.",
    solution:
      "Membaca dokumentasi Framer Motion dan Radix UI, akhirnya menemukan solusi menggunakan CSS transition group.",
    status: "pending",
    tags: ["React", "UI/UX", "Self-Learning"],
    mentorFeedback: null,
  },
  {
    id: 2,
    date: "16 Des 2025",
    day: "Selasa",
    mood: "neutral",
    title: "Daily Standup & Integrasi API Error Handling",
    keyLearning:
      "Belajar tentang pentingnya konsistensi Error Handling di sisi Frontend. User tidak boleh melihat layar putih (blank) saat server down.",
    challenge:
      "Dokumentasi API backend sedikit berbeda dengan response aslinya.",
    solution:
      "Diskusi langsung dengan Mas Jacky (Backend) untuk menyamakan struktur JSON response.",
    status: "approved",
    tags: ["Collaboration", "API", "Bugfix"],
    mentorFeedback:
      "Inisiatif yang bagus untuk diskusi langsung. Pertahankan komunikasi tim.",
  },
  {
    id: 3,
    date: "15 Des 2025",
    day: "Senin",
    mood: "happy",
    title: "Kick-off Project & Setup Environment",
    keyLearning:
      "Memahami flow kerja Git Flow yang digunakan perusahaan. Setup environment berjalan lancar.",
    challenge: "-",
    solution: "-",
    status: "approved",
    tags: ["Onboarding", "Git"],
    mentorFeedback: "Welcome aboard!",
  },
];

export default function JurnalPage() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8 font-sans text-gray-800">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Jurnal Harian
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Catat progres, kendala, dan hal baru yang kamu pelajari hari ini.
          </p>
        </div>

        <Link
          href="/aktivitas/logbook/new"
          className="group flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl shadow-lg hover:bg-black hover:scale-[1.02] transition-all duration-200 font-medium text-sm"
          prefetch={false}
        >
          <Plus className="size-4" />
          <span>Tulis Jurnal Hari Ini</span>
        </Link>
      </div>

      {/* --- STATS ROW --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {JOURNAL_STATS.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:border-orange-100 transition-colors"
          >
            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                {stat.label}
              </p>
              <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* --- CONTENT GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: JOURNAL TIMELINE (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Filters */}
          <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex gap-1">
              {["all", "pending", "approved"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === tab ? "bg-orange-50 text-orange-600" : "text-gray-500 hover:bg-gray-50"}`}
                >
                  {tab === "all"
                    ? "Semua Jurnal"
                    : tab === "pending"
                      ? "Menunggu Review"
                      : "Sudah Dinilai"}
                </button>
              ))}
            </div>
            <div className="pr-2 flex gap-2 text-gray-400">
              <Search className="size-4 hover:text-gray-600 cursor-pointer" />
              <Filter className="size-4 hover:text-gray-600 cursor-pointer" />
            </div>
          </div>

          {/* Timeline Entries */}
          <div className="relative space-y-8 pl-4">
            {/* Vertical Line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            {JOURNAL_ENTRIES.map((entry) => (
              <div key={entry.id} className="relative pl-8 group">
                {/* Date Dot */}
                <div
                  className={`
                      absolute left-[10.5px] top-6 w-3 h-3 rounded-full border-2 border-white box-content z-10
                      ${entry.status === "approved" ? "bg-green-500" : "bg-orange-500"}
                   `}
                ></div>

                {/* Card */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-all group-hover:border-orange-200">
                  {/* Card Header: Date & Mood */}
                  <div className="flex justify-between items-start mb-4 border-b border-gray-50 pb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-bold text-gray-900">
                          {entry.day}, {entry.date}
                        </span>
                        <StatusBadge status={entry.status} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 leading-tight group-hover:text-orange-600 transition-colors">
                        {entry.title}
                      </h3>
                    </div>
                    <MoodIcon mood={entry.mood} />
                  </div>

                  {/* Content: Learning & Challenges */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold text-blue-600 mb-1.5 uppercase tracking-wide">
                        <BookOpen className="size-3.5" />
                        Yang Dipelajari
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed bg-blue-50/50 p-3 rounded-xl border border-blue-50">
                        {entry.keyLearning}
                      </p>
                    </div>

                    {entry.challenge !== "-" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="flex items-center gap-2 text-xs font-bold text-orange-600 mb-1.5 uppercase tracking-wide">
                            <AlertCircle className="size-3.5" />
                            Kendala
                          </h4>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {entry.challenge}
                          </p>
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-xs font-bold text-green-600 mb-1.5 uppercase tracking-wide">
                            <Lightbulb className="size-3.5" />
                            Solusi
                          </h4>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {entry.solution}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer: Tags & Feedback */}
                  <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-medium px-2 py-1 bg-gray-100 text-gray-500 rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {entry.mentorFeedback && (
                      <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-100 max-w-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></div>
                        <p className="text-xs text-gray-600 italic">
                          <span className="font-bold text-gray-800 not-italic mr-1">
                            Mentor:
                          </span>
                          &quot;{entry.mentorFeedback}&quot;
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: SIDEBAR WIDGETS (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Calendar */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 text-sm">Desember 2025</h3>
              <div className="flex gap-1">
                <button className="p-1 hover:bg-gray-50 rounded">
                  <ChevronLeft className="size-4 text-gray-500" />
                </button>
                <button className="p-1 hover:bg-gray-50 rounded">
                  <ChevronRight className="size-4 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-center text-xs font-medium text-gray-400 mb-2">
              <span>M</span>
              <span>S</span>
              <span>S</span>
              <span>R</span>
              <span>K</span>
              <span>J</span>
              <span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const isFilled = [15, 16, 17].includes(day);
                return (
                  <div
                    key={i}
                    className={`
                          aspect-square flex items-center justify-center rounded-lg transition-all relative
                          ${
                            day === 17
                              ? "bg-orange-500 text-white font-bold shadow-md shadow-orange-500/30"
                              : isFilled
                                ? "bg-orange-50 text-orange-600 font-bold border border-orange-100"
                                : "text-gray-600 hover:bg-gray-50"
                          }
                       `}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tips Card */}
          <div className="bg-gradient-to-br from-[#F04E30] to-[#F9A01B] rounded-xl shadow-lg p-5 text-white relative overflow-hidden">
            <Lightbulb className="absolute -right-4 -top-4 size-24 text-white/10 rotate-12" />
            <h3 className="font-bold text-sm mb-2 relative z-10">
              Tips Menulis Jurnal
            </h3>
            <p className="text-xs text-orange-50 leading-relaxed relative z-10 mb-3">
              Jangan hanya menulis apa yang kamu kerjakan, tapi tulislah apa
              yang kamu <b>pelajari</b> dari kesalahan hari ini.
            </p>
            <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-2 rounded-lg transition-colors relative z-10">
              Contoh Jurnal Baik
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function MoodIcon({ mood }) {
  if (mood === "happy")
    return (
      <div
        className="p-2 bg-green-50 rounded-full text-green-600"
        title="Mood: Senang"
      >
        <Smile className="size-5" />
      </div>
    );
  if (mood === "neutral")
    return (
      <div
        className="p-2 bg-gray-50 rounded-full text-gray-500"
        title="Mood: Biasa"
      >
        <Meh className="size-5" />
      </div>
    );
  return (
    <div
      className="p-2 bg-red-50 rounded-full text-red-500"
      title="Mood: Sedih/Lelah"
    >
      <Frown className="size-5" />
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`
         px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border
         ${
           status === "approved"
             ? "bg-green-50 text-green-700 border-green-200"
             : status === "pending"
               ? "bg-orange-50 text-orange-700 border-orange-200"
               : "bg-red-50 text-red-700 border-red-200"
         }
      `}
    >
      {status}
    </span>
  );
}
