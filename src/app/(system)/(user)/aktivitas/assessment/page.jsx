"use client";

import React from "react";
import { 
  Trophy, 
  Star, 
  TrendingUp, 
  Award, 
  FileCheck, 
  Download, 
  Share2, 
  Briefcase, 
  UserCheck,
  Quote
} from "lucide-react";

// --- MOCK DATA NILAI ---
const ASSESSMENT_DATA = {
  finalScore: 92,
  grade: "A",
  status: "LULUS SANGAT BAIK",
  period: "Desember 2025",
  mentor: {
    name: "Budi Santoso",
    role: "Senior Frontend Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    company: "Telkom Indonesia"
  },
  scores: [
    {
      category: "Hard Skills (Kompetensi Teknis)",
      items: [
        { label: "Pemahaman React & Next.js", score: 95 },
        { label: "Kualitas Kode (Clean Code)", score: 88 },
        { label: "Penyelesaian Masalah (Bug Fixing)", score: 90 },
      ]
    },
    {
      category: "Soft Skills (Perilaku & Sikap)",
      items: [
        { label: "Disiplin & Kehadiran", score: 100 },
        { label: "Komunikasi Tim", score: 85 },
        { label: "Inisiatif & Proaktif", score: 92 },
      ]
    }
  ],
  feedback: "Mahasiswa menunjukkan perkembangan yang sangat signifikan dalam penguasaan teknologi frontend modern. Sangat proaktif bertanya dan memberikan solusi. Sedikit catatan untuk lebih teliti dalam penamaan variabel, namun secara keseluruhan kinerjanya di atas ekspektasi kami."
};

export default function AssessmentPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Hasil Penilaian Magang</h1>
          <p className="text-gray-500 mt-1">
            Evaluasi kinerja dari Mentor Industri (DUDI)
          </p>
        </div>
        
        <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-medium text-sm transition-all">
                <Download className="size-4" />
                <span>Unduh Transkrip</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#F04E30] to-[#F9A01B] text-white rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 font-medium text-sm transition-all">
                <Share2 className="size-4" />
                <span>Bagikan Sertifikat</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* KOLOM KIRI: Summary Card (1 Col) */}
        <div className="space-y-6">
            
            {/* 1. SCORE CARD UTAMA */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center relative overflow-hidden group">
                {/* Background Decoration */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#F04E30] to-[#F9A01B]"></div>
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="inline-flex p-3 bg-orange-50 rounded-full text-orange-600 mb-4">
                        <Trophy className="size-8" />
                    </div>
                    
                    <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-1">
                        {ASSESSMENT_DATA.finalScore}
                    </h2>
                    <p className="text-gray-500 font-medium mb-4">Nilai Rata-rata Akhir</p>

                    <div className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 font-bold text-sm mb-6 border border-green-200">
                        GRADE {ASSESSMENT_DATA.grade} : {ASSESSMENT_DATA.status}
                    </div>

                    <div className="border-t border-gray-100 pt-4 flex justify-between text-left">
                         <div>
                            <p className="text-xs text-gray-400 font-medium uppercase">Periode</p>
                            <p className="text-sm font-bold text-gray-800">{ASSESSMENT_DATA.period}</p>
                         </div>
                         <div className="text-right">
                            <p className="text-xs text-gray-400 font-medium uppercase">Status</p>
                            <div className="flex items-center gap-1 text-green-600 font-bold text-sm justify-end">
                                <Award className="size-3" />
                                <span>Final</span>
                            </div>
                         </div>
                    </div>
                </div>
            </div>

            {/* 2. MENTOR PROFILE CARD */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <UserCheck className="size-4" />
                    Dinilai Oleh
                </h3>
                
                <div className="flex items-start gap-4">
                    <img src={ASSESSMENT_DATA.mentor.avatar} alt="Mentor" className="w-12 h-12 rounded-full bg-gray-100" />
                    <div>
                        <h4 className="font-bold text-gray-900">{ASSESSMENT_DATA.mentor.name}</h4>
                        <p className="text-xs text-gray-500 font-medium mb-1">{ASSESSMENT_DATA.mentor.role}</p>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-gray-50 w-fit">
                            <Briefcase className="size-3 text-orange-600" />
                            <span className="text-xs font-bold text-gray-700">{ASSESSMENT_DATA.mentor.company}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* KOLOM KANAN: Detail Nilai (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* 1. MENTOR FEEDBACK */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg p-6 text-white relative">
                <Quote className="absolute top-6 right-6 text-white/10 size-16" />
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <Star className="size-5 text-yellow-400 fill-yellow-400" />
                    Catatan Mentor
                </h3>
                <p className="text-gray-300 leading-relaxed italic relative z-10">
                    &quot;{ASSESSMENT_DATA.feedback}&quot;
                </p>
            </div>

            {/* 2. DETAIL SKOR */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center gap-3">
                    <FileCheck className="size-5 text-[#F04E30]" />
                    <h3 className="font-bold text-gray-900">Rincian Kompetensi</h3>
                </div>

                <div className="p-6 grid gap-8">
                    {ASSESSMENT_DATA.scores.map((section, idx) => (
                        <div key={idx}>
                            <h4 className="text-sm font-bold text-gray-800 mb-4 bg-gray-50 inline-block px-3 py-1 rounded-lg">
                                {section.category}
                            </h4>
                            <div className="space-y-5">
                                {section.items.map((item, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-gray-600 font-medium group-hover:text-orange-600 transition-colors">
                                                {item.label}
                                            </span>
                                            <span className="font-bold text-gray-900">{item.score}/100</span>
                                        </div>
                                        {/* Progress Bar */}
                                        <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full rounded-full bg-gradient-to-r from-[#F04E30] to-[#F9A01B] transition-all duration-1000 ease-out relative"
                                                style={{ width: `${item.score}%` }}
                                            >
                                                {/* Shimmer Effect */}
                                                <div className="absolute top-0 left-0 bottom-0 right-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Info Kelulusan */}
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                <TrendingUp className="size-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <p className="font-bold mb-1">Status Nilai: Finalized</p>
                    <p>Nilai ini telah diverifikasi oleh sistem dan disetujui oleh Dosen Pembimbing. Kamu sudah bisa mengunduh sertifikat kelulusan magang.</p>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}