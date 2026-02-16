"use client";

import React from "react";
import {
  Star,
  UserCheck,
  Code,
  Award,
  Info,
  TrendingUp,
  MessageSquare,
  Lightbulb,
  FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// --- SUB-KOMPONEN PENILAIAN ---
const EvaluationItem = ({ label, score, max = 5 }) => (
  <div className="space-y-2 gap-2 group pr-1 pb-1">
    <div className="flex justify-between text-sm">
      <span className="text-slate-500 font-medium group-hover:text-slate-900 transition-colors">
        {label}
      </span>
      <span className="text-[#F04E30] font-bold">
        {score} <span className="text-slate-300 font-normal">/ {max}</span>
      </span>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <div
        className="h-full bg-[#F04E30] rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${(score / max) * 100}%` }}
      />
    </div>
  </div>
);

const EvaluationSection = ({ title, icon: Icon, children }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-orange-50 rounded-lg">
        <Icon className="w-5 h-5 text-[#F04E30]" />
      </div>
      <h3 className="font-bold text-slate-800 tracking-tight">{title}</h3>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
      {children}
    </div>
  </div>
);

export default function EvaluationView() {
  // Data Penilaian Berdasarkan Kriteria yang Diminta
  const evaluationData = {
    softSkills: [
      { label: "Disiplin & Aturan", score: 5 },
      { label: "Tanggung Jawab", score: 4 },
      { label: "Etika & Sopan Santun", score: 5 },
      { label: "Kerja Sama Tim", score: 4 },
      { label: "Inisiatif & Proaktif", score: 4 },
    ],
    hardSkills: [
      { label: "Kemampuan Teknis/Coding", score: 4 },
      { label: "Pemahaman Logika", score: 5 },
      { label: "Kualitas Hasil Kerja", score: 4 },
      { label: "Penguasaan Tools", score: 5 },
    ],
    productivity: [
      { label: "Kuantitas Tugas", score: 4 },
      { label: "Ketepatan Deadline", score: 5 },
      { label: "Konsistensi Performa", score: 4 },
    ],
    communication: [
      { label: "Cara Menerima Feedback", score: 5 },
      { label: "Kemampuan Menjelaskan", score: 4 },
      { label: "Responsivitas", score: 5 },
    ],
    problemSolving: [
      { label: "Penyelesaian Masalah", score: 4 },
      { label: "Kemandirian Mencari Solusi", score: 4 },
    ],
    documentation: [
      { label: "Konsistensi Logbook", score: 5 },
      { label: "Kerapihan Laporan", score: 4 },
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      {/* Kolom Kiri: Detail Semua Kriteria */}
      <div className="lg:col-span-8 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-slate-800">
            Transkrip Nilai Magang
          </h2>
          <div className="flex gap-2">
            <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50">
              Sangat Baik (4.2/5.0)
            </Badge>
          </div>
        </div>

        {/* 1. Soft Skills */}
        <EvaluationSection title="Sikap & Profesionalisme" icon={UserCheck}>
          {evaluationData.softSkills.map((item, i) => (
            <EvaluationItem key={i} {...item} />
          ))}
        </EvaluationSection>

        {/* 2. Hard Skills */}
        <EvaluationSection title="Kompetensi Teknis" icon={Code}>
          {evaluationData.hardSkills.map((item, i) => (
            <EvaluationItem key={i} {...item} />
          ))}
        </EvaluationSection>

        {/* 3. Produktivitas */}
        <EvaluationSection title="Produktivitas & Performa" icon={TrendingUp}>
          {evaluationData.productivity.map((item, i) => (
            <EvaluationItem key={i} {...item} />
          ))}
        </EvaluationSection>

        {/* 4. Komunikasi */}
        <EvaluationSection title="Komunikasi & Interaksi" icon={MessageSquare}>
          {evaluationData.communication.map((item, i) => (
            <EvaluationItem key={i} {...item} />
          ))}
        </EvaluationSection>

        {/* 5. Problem Solving */}
        <EvaluationSection title="Problem Solving" icon={Lightbulb}>
          {evaluationData.problemSolving.map((item, i) => (
            <EvaluationItem key={i} {...item} />
          ))}
        </EvaluationSection>

        {/* 6. Dokumentasi */}
        <EvaluationSection title="Laporan & Dokumentasi" icon={FileText}>
          {evaluationData.documentation.map((item, i) => (
            <EvaluationItem key={i} {...item} />
          ))}
        </EvaluationSection>

        {/* Catatan Akhir */}
        <Card className="rounded-2xl border-slate-100 shadow-sm bg-blue-50/50 border-none">
          <CardContent className="p-6 flex gap-4">
            <div className="p-2 bg-blue-100 rounded-lg h-fit">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-blue-900">
                Evaluasi Pembimbing Industri
              </h4>
              <p className="text-sm text-blue-800/70 leading-relaxed italic">
                "Mahasiswa memiliki disiplin yang sangat tinggi dan etika
                komunikasi yang sangat baik. Secara teknis sudah sangat mumpuni
                dalam menangani tugas rutin. Kedepannya, disarankan untuk lebih
                berani dalam mengambil keputusan pada masalah kompleks."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kolom Kanan: Skor Akhir & Rekomendasi */}
      <div className="lg:col-span-4 space-y-6">
        <Card className="bg-white text-black overflow-hidden roujnded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-2 text-center space-y-6">
            <div className="inline-block px-4 py-1.5 bg-white/10 rounded-full backdrop-blur-md">
              <p className="text-[10px] text-orange-400 uppercase font-black tracking-[0.2em]">
                Final Result
              </p>
            </div>

            <div className="relative inline-block">
              <div className="text-8xl font-black text-[#F04E30]">A</div>
              {/* <div className="absolute -top-2 -right-4 bg-emerald-500 w-8 h-8 rounded-full border-4 border-slate-900 flex items-center justify-center">
                <Star className="w-3 h-3 fill-black text-black" />
              </div> */}
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-bold">
                4.2 <span className="text-slate-500 text-lg">/ 5.0</span>
              </div>
              <p className="text-slate-400 font-medium italic">
                "Sangat Memuaskan"
              </p>
            </div>

            <Separator className="bg-white/10" />

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-left bg-white/5 p-5 rounded-[1.5rem] border border-white/10">
                <div className="bg-[#F04E30] p-3 rounded-2xl">
                  <Award className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-900 font-bold uppercase tracking-wider">
                    Status
                  </p>
                  <p className="text-sm font-bold">Lulus Magang</p>
                </div>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-[1.5rem] text-left">
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mb-1">
                  Rekomendasi Industri
                </p>
                <p className="text-sm font-bold text-emerald-50">
                  Sangat Layak Direkomendasikan Bekerja
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legenda Skor */}
        <Card className="rounded-2xl border-slate-100 bg-white p-6 shadow-sm">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
            Indikator Skor
          </h4>
          <div className="space-y-2">
            {[
              { s: 5, t: "Sangat Baik" },
              { s: 4, t: "Baik" },
              { s: 3, t: "Cukup" },
              { s: 2, t: "Kurang" },
              { s: 1, t: "Sangat Kurang" },
            ].map((item) => (
              <div key={item.s} className="flex items-center gap-3 text-xs">
                <span className="w-4 font-bold text-slate-700">{item.s}</span>
                <div className="flex-1 h-1 bg-slate-100 rounded-full">
                  <div
                    className="h-full bg-slate-300 rounded-full"
                    style={{ width: `${item.s * 20}%` }}
                  />
                </div>
                <span className="text-slate-500 w-20 text-right">{item.t}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
