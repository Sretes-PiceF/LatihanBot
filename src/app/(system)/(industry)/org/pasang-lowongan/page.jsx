"use client";

import React, { useState } from "react";
import { 
  Plus, X, Zap, Flame, Target, Briefcase, 
  Wallet, Users, MapPin, Layers, CheckCircle2 
} from "lucide-react";

// Shadcn UI (Jika Anda ingin menggunakan komponen asli, pastikan sudah diinstall)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function PasangLowonganCompact() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    type: "WFO",
    salary: "",
    quota: "",
    benefits: [""],
    responsibilities: [""],
    skills_required: [""]
  });

  const handleListChange = (index, value, field) => {
    const newList = [...formData[field]];
    newList[index] = value;
    setFormData({ ...formData, [field]: newList });
  };

  const addListItem = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const removeListItem = (index, field) => {
    const newList = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newList.length ? newList : [""] });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] p-4 md:p-8 font-sans transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Pasang <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">Lowongan Baru</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Lengkapi detail di bawah untuk mempublikasikan peluang magang Anda
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-10 px-4">
              Simpan Draft
            </Button>
            <Button size="sm" className="rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold h-10 px-6">
              <CheckCircle2 size={18} strokeWidth={3} /> Publish Lowongan
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: MAIN FORM */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* BOX 1: INFO UTAMA */}
            <div className="bg-white dark:bg-[#121214] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 block">Judul Posisi</label>
                  <Input 
                    placeholder="Contoh: UI/UX Designer Intern"
                    className="h-11 rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 focus-visible:ring-orange-500/30"
                  />
                </div>
                
                <div>
                  <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 block">Tipe & Kuota</label>
                  <div className="flex gap-2">
                    <select className="flex-1 h-11 px-3 text-sm bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-700 dark:text-slate-200">
                      <option>WFO</option>
                      <option>REMOTE</option>
                      <option>HYBRID</option>
                    </select>
                    <div className="relative w-28">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <Input 
                        type="number" 
                        placeholder="Kuota"
                        className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 block">Salary Estimasi (IDR)</label>
                  <div className="relative">
                    <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <Input 
                      type="number" 
                      placeholder="Contoh: 1500000"
                      className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* BOX 2: DESKRIPSI & SYARAT */}
            <div className="bg-white dark:bg-[#121214] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <div>
                <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 block">Deskripsi Pekerjaan</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 text-sm bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-700 dark:text-slate-200"
                  placeholder="Jelaskan peran ini secara singkat..."
                ></textarea>
              </div>
              <div>
                <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 block">Requirements Utama</label>
                <textarea 
                  rows={3}
                  className="w-full px-4 py-3 text-sm bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-700 dark:text-slate-200"
                  placeholder="Kriteria wajib bagi pendaftar..."
                ></textarea>
              </div>
            </div>

            {/* BOX 3: DYNAMIC LISTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['responsibilities', 'benefits'].map((field) => (
                <div key={field} className="bg-white dark:bg-[#121214] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">{field}</label>
                    <button 
                      onClick={() => addListItem(field)} 
                      className="p-1.5 hover:bg-orange-50 dark:hover:bg-orange-900/20 text-orange-500 rounded-lg transition-colors border border-transparent hover:border-orange-200"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {formData[field].map((val, idx) => (
                      <div key={idx} className="flex gap-2">
                        <Input 
                          value={val}
                          onChange={(e) => handleListChange(idx, e.target.value, field)}
                          placeholder={`Isi item ${field}...`}
                          className="h-10 rounded-xl bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-xs"
                        />
                        <button 
                          onClick={() => removeListItem(idx, field)} 
                          className="text-slate-300 dark:text-slate-600 hover:text-red-500 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: SETTINGS & CATEGORIES */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* BOX: KATEGORI */}
            <div className="bg-white dark:bg-[#121214] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Layers size={18} className="text-orange-500" /> Klasifikasi
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Organisasi & Cabang</label>
                  <select className="w-full h-10 px-3 text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-300">
                    <option>Pilih Organisasi...</option>
                  </select>
                  <select className="w-full h-10 mt-2 px-3 text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-300">
                    <option>Pilih Cabang...</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Kategori Lowongan</label>
                  <select className="w-full h-10 px-3 text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-300">
                    <option>Pilih Kategori...</option>
                  </select>
                </div>
              </div>
            </div>

            {/* BOX: SKILLS */}
            <div className="bg-white dark:bg-[#121214] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <Target size={18} className="text-orange-500" /> Skills
                </h3>
                <button onClick={() => addListItem('skills_required')} className="text-[10px] font-bold text-orange-500">Tambah</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills_required.map((skill, idx) => (
                  <Badge key={idx} variant="outline" className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-900/50 py-1 px-3 rounded-lg">
                    <input 
                      className="bg-transparent border-none text-[10px] font-bold text-orange-700 dark:text-orange-400 outline-none w-16"
                      value={skill}
                      onChange={(e) => handleListChange(idx, e.target.value, 'skills_required')}
                      placeholder="Skill..."
                    />
                    <button onClick={() => removeListItem(idx, 'skills_required')}><X size={10} className="text-orange-400" /></button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* BOX: PROMOTIONAL */}
            <div className="bg-white dark:bg-[#121214] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white">Pengaturan Tambahan</h3>
              
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-orange-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-400/20 text-yellow-600 dark:text-yellow-500 rounded-lg"><Zap size={16} fill="currentColor" /></div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-none mb-1">Premium Job</p>
                    <p className="text-[9px] text-slate-500 font-medium leading-none">Tampil di atas pencarian</p>
                  </div>
                </div>
                <input type="checkbox" className="accent-orange-500 size-4 cursor-pointer" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-orange-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/20 text-orange-600 dark:text-orange-500 rounded-lg"><Flame size={16} fill="currentColor" /></div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-none mb-1">Hot Job</p>
                    <p className="text-[9px] text-slate-500 font-medium leading-none">Label Hot di kartu lowongan</p>
                  </div>
                </div>
                <input type="checkbox" className="accent-orange-500 size-4 cursor-pointer" />
              </div>
            </div>

            {/* STATUS PREVIEW */}
            <div className="bg-slate-900 dark:bg-slate-800 rounded-2xl p-5 text-white shadow-xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Status Preview</p>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="size-3 bg-yellow-400 rounded-full animate-ping absolute opacity-75"></div>
                  <div className="size-3 bg-yellow-400 rounded-full relative"></div>
                </div>
                <p className="text-sm font-bold italic opacity-90">Menunggu Kelengkapan Data</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}