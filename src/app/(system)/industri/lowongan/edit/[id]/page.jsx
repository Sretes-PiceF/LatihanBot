"use client";

import React, { useState, use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, X, Zap, Flame, Briefcase, 
  Wallet, Users, CheckCircle2, 
  Settings2, ChevronLeft, ArrowLeft
} from "lucide-react";

// Shadcn UI Components
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

export default function EditLowongan({ params }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  // State awal diisi dengan Mock Data (Seolah-olah hasil fetch dari API berdasarkan ID)
  const [formData, setFormData] = useState({
    title: "Frontend Engineer Intern",
    description: "Kami mencari mahasiswa berbakat untuk bergabung dalam tim pengembang antarmuka kami...",
    type: "remote",
    quota: "5",
    salary_type: "paid",
    salary_amount: "2500000",
    salary_visibility: "show",
    category: "teknologi",
    benefits: ["Sertifikat Magang", "Uang Saku Bulanan", "Mentoring dari Senior"],
    responsibilities: ["Membangun UI menggunakan React", "Slicing desain dari Figma", "Bug fixing"],
    skills_required: ["React JS", "Next.js", "Tailwind CSS"],
    is_premium: true,
    is_hot: false
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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

  const handleSave = () => {
    // Logika simpan data ke API disini
    console.log("Data Terupdate:", formData);
    alert("Perubahan berhasil disimpan!");
    router.push(`/industri/lowongan`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] p-4 md:p-10 font-sans text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
           
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                Edit <span className="text-orange-500">Lowongan</span>
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => router.back()} className="h-9 rounded-xl px-6">Batal</Button>
            <Button 
                onClick={handleSave}
                className="h-9 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold px-6"
            >
              <CheckCircle2 size={18} /> Simpan
            </Button>
          </div>
        </div>

        {/* MAIN FORM CARD */}
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121214] overflow-hidden rounded-2xl">
          <CardContent className="p-2 md:p-8 space-y-6">
            
            {/* SECTION 1: INFO DASAR */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Judul Lowongan</Label>
                <Input 
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="Contoh: Senior Fullstack Developer" 
                  className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus-visible:ring-orange-500 "
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tipe & Kuota</Label>
                <div className="flex gap-2">
                  <Select value={formData.type} onValueChange={(val) => handleInputChange("type", val)}>
                    <SelectTrigger className="flex-1  px-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20">
                      <SelectValue placeholder="Pilih tipe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wfo">WFO (Office)</SelectItem>
                      <SelectItem value="remote">Remote (WFH)</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
               <div className="relative w-1/3">
                                   <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                   <Input 
                        type="number" 
                        value={formData.quota}
                        onChange={(e) => handleInputChange("quota", e.target.value)}
                        placeholder="0" 
                        className="pl-9 rounded-xl bg-slate-50 dark:bg-slate-900/50" 
                    />
                                 </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Informasi Gaji</Label>
                <div className="flex flex-col gap-3">
                  <Select 
                    value={formData.salary_type} 
                    onValueChange={(val) => handleInputChange('salary_type', val)}
                  >
                    <SelectTrigger className=" px-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20">
                      <SelectValue placeholder="Pilih tipe gaji" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unpaid">Tidak dibayar (Unpaid)</SelectItem>
                      <SelectItem value="paid">Dibayar (Paid)</SelectItem>
                    </SelectContent>
                  </Select>

                  {formData.salary_type === "paid" && (
                    <div className="space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                          <Wallet className="text-slate-400" size={14} />
                          <span className="text-[10px] font-bold text-slate-400">IDR</span>
                        </div>
                        <Input
                          type="number"
                          placeholder="Contoh: 2000000"
                          className="pl-16  rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                          value={formData.salary_amount}
                          onChange={(e) => handleInputChange("salary_amount", e.target.value)}
                        />
                      </div>
                      <div className="flex items-center gap-4 ml-1">
                        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                          <input
                            type="radio"
                            name="salary_visibility"
                            value="show"
                            checked={formData.salary_visibility === "show"}
                            onChange={(e) => handleInputChange("salary_visibility", e.target.value)}
                            className="accent-orange-500"
                          /> Tampilkan gaji
                        </label>
                        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                          <input
                            type="radio"
                            name="salary_visibility"
                            value="hide"
                            checked={formData.salary_visibility === "hide"}
                            onChange={(e) => handleInputChange("salary_visibility", e.target.value)}
                            className="accent-orange-500"
                          /> Jangan tampilkan gaji
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <Separator className="bg-slate-100 dark:bg-slate-800" />

            {/* SECTION 2: DESKRIPSI & DETAIL */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Deskripsi Lowongan</Label>
                <Textarea 
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Tuliskan deskripsi lengkap..." 
                  className="min-h-[120px] rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 p-4"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tanggung Jawab */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tanggung Jawab</Label>
                    <Button variant="ghost" size="sm" onClick={() => addListItem('responsibilities')} className="h-7 text-orange-500 hover:text-orange-600 p-0">
                      <Plus size={16} className="mr-1" /> Tambah
                    </Button>
                  </div>
                  {formData.responsibilities.map((val, idx) => (
                    <div key={idx} className="flex gap-2 group">
                      <Input 
                        value={val}
                        onChange={(e) => handleListChange(idx, e.target.value, 'responsibilities')}
                        className="rounded-xl bg-slate-50 dark:bg-slate-900/50 h-10 border-transparent focus:border-slate-200"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeListItem(idx, 'responsibilities')} className="text-slate-300 hover:text-red-500">
                        <X size={16} />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Benefit */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Benefit</Label>
                    <Button variant="ghost" size="sm" onClick={() => addListItem('benefits')} className="h-7 text-orange-500 hover:text-orange-600 p-0">
                      <Plus size={16} className="mr-1" /> Tambah
                    </Button>
                  </div>
                  {formData.benefits.map((val, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input 
                        value={val}
                        onChange={(e) => handleListChange(idx, e.target.value, 'benefits')}
                        className="rounded-xl bg-slate-50 dark:bg-slate-900/50 h-10 border-transparent focus:border-slate-200"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeListItem(idx, 'benefits')} className="text-slate-300 hover:text-red-500">
                        <X size={16} />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="bg-slate-100 dark:bg-slate-800" />

            {/* SECTION 3: SKILLS & CATEGORY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Skills Required</Label>
                  <div className="flex flex-wrap gap-2 p-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                    {formData.skills_required.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400 flex items-center gap-1.5 py-1.5 px-3 rounded-lg">
                        <input 
                          className="bg-transparent border-none outline-none w-20 text-[10px] font-bold"
                          value={skill}
                          onChange={(e) => handleListChange(idx, e.target.value, 'skills_required')}
                        />
                        <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => removeListItem(idx, 'skills_required')} />
                      </Badge>
                    ))}
                    <button onClick={() => addListItem('skills_required')} className="text-[10px] font-bold text-slate-400 hover:text-orange-500 flex items-center gap-1 ml-2">
                      <Plus size={12} /> Add Skill
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Kategori</Label>
                  <Select value={formData.category} onValueChange={(val) => handleInputChange("category", val)}>
                    <SelectTrigger className="w-full  rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800">
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teknologi">Teknologi & IT</SelectItem>
                      <SelectItem value="desain">Desain & Kreatif</SelectItem>
                      <SelectItem value="marketing">Marketing & Sales</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* SECTION 4: PROMOTION OPTIONS */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <Settings2 size={16} className="text-orange-500" />
                  <span className="text-sm font-bold tracking-tight">Opsi Promosi</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/20">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-100 text-yellow-600 rounded-xl">
                        <Zap size={18} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Premium Job</p>
                        <p className="text-[10px] text-slate-500">Tampil di posisi paling atas pencarian</p>
                      </div>
                    </div>
                    <Checkbox 
                        checked={formData.is_premium} 
                        onCheckedChange={(val) => handleInputChange("is_premium", val)}
                        className="accent-orange-500 h-5 w-5 rounded-full border-slate-300" 
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/20">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                        <Flame size={18} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Hot Listing</p>
                        <p className="text-[10px] text-slate-500">Gunakan badge Hot untuk menarik perhatian</p>
                      </div>
                    </div>
                    <Checkbox 
                        checked={formData.is_hot} 
                        onCheckedChange={(val) => handleInputChange("is_hot", val)}
                        className="accent-orange-500 h-5 w-5 rounded-full border-slate-300" 
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <p className="mt-6 text-center text-xs text-slate-400">
             <span className="underline cursor-pointer hover:text-orange-500">Kebijakan Penggunaan</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}