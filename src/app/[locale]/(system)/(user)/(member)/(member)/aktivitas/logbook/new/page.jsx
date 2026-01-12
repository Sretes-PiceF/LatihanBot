"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Save, 
  X, 
  Calendar, 
  Clock, 
  Smile, 
  Meh, 
  Frown, 
  Image as ImageIcon, 
  Paperclip, 
  HelpCircle,
  ChevronLeft,
  Sparkles,
  AlertCircle,
  CheckCircle2
} from "lucide-react";

export default function InputJournalPage() {
  const [mood, setMood] = useState("neutral");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Simulasi submit
  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Jurnal berhasil disimpan!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <div className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tulis Jurnal Baru</h1>
            <p className="text-sm text-gray-500">Ceritakan aktivitas dan pembelajaranmu hari ini.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 font-medium hidden md:block">
            Terakhir disimpan: Barusan
          </span>
          <button className="px-4 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            Simpan Draft
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-[#F04E30] to-[#F9A01B] rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>Menyimpan...</>
            ) : (
              <>
                <Save className="size-4" />
                <span>Submit Jurnal</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN: MAIN FORM (2 COLS) --- */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. INFORMASI DASAR */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Judul Aktivitas Utama <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                placeholder="Contoh: Implementasi Redux State Management..." 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Kategori</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-500 transition-all">
                  <option>Frontend Development</option>
                  <option>Backend Development</option>
                  <option>UI/UX Design</option>
                  <option>Meeting / Diskusi</option>
                  <option>Self Learning</option>
                </select>
              </div>
              <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">Durasi Pengerjaan</label>
                 <div className="relative">
                    <Clock className="absolute left-3.5 top-3.5 size-4 text-gray-400" />
                    <input 
                      type="number" 
                      placeholder="Jam" 
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-500 transition-all"
                    />
                 </div>
              </div>
            </div>
          </div>

          {/* 2. REFLEKSI & PEMBELAJARAN (CORE JOURNAL) */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6 relative overflow-hidden">
             {/* Decorative Top Border */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F04E30] to-[#F9A01B]"></div>
             
             <div className="flex items-center gap-2 mb-2">
                <Sparkles className="size-5 text-orange-500 fill-orange-100" />
                <h3 className="text-lg font-bold text-gray-900">Refleksi Pembelajaran</h3>
             </div>

             {/* Key Learning */}
             <div>
                <label className="flex items-center justify-between text-sm font-bold text-gray-700 mb-2">
                   Apa hal baru yang kamu pelajari hari ini?
                   <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">Wajib diisi</span>
                </label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-blue-50/30 border border-blue-100 rounded-xl text-sm outline-none focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                  placeholder="Ceritakan konsep teknis atau soft skill baru yang kamu pahami..."
                ></textarea>
             </div>

             {/* Challenge & Solution */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                      <AlertCircle className="size-3.5 text-red-500" /> Kendala / Masalah
                   </label>
                   <textarea 
                     rows={3}
                     className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-orange-500 transition-all"
                     placeholder="Kesulitan yang dihadapi..."
                   ></textarea>
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-green-500" /> Solusi / Penyelesaian
                   </label>
                   <textarea 
                     rows={3}
                     className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-green-500 transition-all"
                     placeholder="Bagaimana kamu mengatasinya..."
                   ></textarea>
                </div>
             </div>
          </div>

          {/* 3. ATTACHMENT */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="text-sm font-bold text-gray-900 mb-4">Bukti Kegiatan (Opsional)</h3>
             <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 hover:border-orange-300 transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                   <ImageIcon className="size-6" />
                </div>
                <p className="text-sm font-medium text-gray-700">Klik untuk upload atau drag & drop</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG, atau PDF (Max. 5MB)</p>
             </div>
          </div>

        </div>

        {/* --- RIGHT COLUMN: META & SIDEBAR (1 COL) --- */}
        <div className="space-y-6">
          
          {/* 1. DATE & TIME */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
             <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tanggal Jurnal</label>
             <div className="relative">
                <input 
                  type="date" 
                  defaultValue="2025-12-17"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 outline-none focus:border-orange-500"
                />
                <Calendar className="absolute right-3.5 top-2.5 size-4 text-gray-400 pointer-events-none" />
             </div>
             <p className="text-[10px] text-gray-400 mt-2">
                *Jurnal hanya bisa diisi maksimal H+3 dari tanggal kegiatan.
             </p>
          </div>

          {/* 2. MOOD TRACKER */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
             <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Bagaimana Perasaanmu?</label>
             <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => setMood("happy")}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${mood === 'happy' ? 'bg-green-50 border-green-200 text-green-700 ring-2 ring-green-500/20' : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'}`}
                >
                   <Smile className="size-6" />
                   <span className="text-[10px] font-bold">Senang</span>
                </button>
                <button 
                  onClick={() => setMood("neutral")}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${mood === 'neutral' ? 'bg-gray-100 border-gray-300 text-gray-800 ring-2 ring-gray-400/20' : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'}`}
                >
                   <Meh className="size-6" />
                   <span className="text-[10px] font-bold">Biasa</span>
                </button>
                <button 
                  onClick={() => setMood("sad")}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${mood === 'sad' ? 'bg-red-50 border-red-200 text-red-700 ring-2 ring-red-500/20' : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'}`}
                >
                   <Frown className="size-6" />
                   <span className="text-[10px] font-bold">Lelah</span>
                </button>
             </div>
          </div>

          {/* 3. TIPS CARD */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-5 text-white relative overflow-hidden">
             <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
             <div className="flex items-start gap-3 relative z-10">
                <div className="p-2 bg-white/10 rounded-lg">
                   <HelpCircle className="size-5 text-orange-400" />
                </div>
                <div>
                   <h4 className="font-bold text-sm mb-1">Tips Penulisan</h4>
                   <p className="text-xs text-gray-300 leading-relaxed">
                      Mentor lebih menyukai jurnal yang detail pada bagian <b>Solusi</b>. Jelaskan bagaimana kamu memecahkan masalah error tadi.
                   </p>
                </div>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
}