"use client";

import React, { useState } from "react";
import { 
  Plus, X, Zap, Flame, Target, Briefcase, 
  Wallet, Users, MapPin, Layers, CheckCircle2, 
  LayoutGrid, Info, ListChecks, Settings2
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter 
} from "@/components/ui/card";

export default function PasangLowonganSingleForm() {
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
  const handleInputChange = (field, value) => {
  setFormData(prev => ({
    ...prev,
    [field]: value
  }));
};

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section diluar Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Pasang <span className="text-orange-500">Lowongan</span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Isi formulir di bawah untuk memasang lowongan magang baru.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="h-9 rounded-xl hidden sm:flex">Simpan Draft</Button>
            <Button className="h-9 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 hover:opacity-90 text-white border-none shadow-md gap-2 font-bold px-6">
              <CheckCircle2 size={18} /> Publish
            </Button>
          </div>
        </div>

        {/* MAIN SINGLE CARD */}
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121214] overflow-hidden rounded-2xl">
          
          <CardContent className="p-2 md:p-8 space-y-3">
            
            {/* SECTION 1: INFO DASAR */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Judul</Label>
                <Input 
                  placeholder="Contoh: Senior Fullstack Developer" 
                  className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus-visible:ring-orange-500"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Tipe & Kuota</Label>
                <div className="flex gap-2">
                  <Select>
                    <SelectTrigger className="flex-1 h-10 px-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20">
                      <SelectValue placeholder="Pilih tipe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wfo">WFO</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="relative w-1/3">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <Input type="number" placeholder="0" className="pl-9 rounded-xl bg-slate-50 dark:bg-slate-900/50" />
                  </div>
                </div>
              </div>

      <div className="space-y-2">
  <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Informasi Gaji</Label>
  <div className="flex flex-col gap-3">
    {/* Pilihan Tipe Gaji */}
    <Select 
      value={formData.salary_type} 
      onValueChange={(val) => handleInputChange('salary_type', val)}
    >
      <SelectTrigger className="h-10 px-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20">
        <SelectValue placeholder="Pilih tipe gaji" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="unpaid">Tidak dibayar</SelectItem>
        <SelectItem value="paid">Dibayar</SelectItem>
      </SelectContent>
    </Select>

    {/* Input Nominal Muncul Hanya Jika Memilih 'Paid' */}
  {formData.salary_type === "paid" && (
  <div className="space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
    {/* Input jumlah gaji */}
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
        <Wallet className="text-slate-400" size={14} />
        <span className="text-[10px] font-bold text-slate-400">IDR</span>
      </div>
      <Input
        type="number"
        placeholder="Contoh: 2000000"
        className="pl-16 rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus-visible:ring-orange-500"
        value={formData.salary_amount || ""}
        onChange={(e) => handleInputChange("salary_amount", e.target.value)}
      />
    </div>

    {/* Pilihan tampilkan / sembunyikan */}
    <div className="flex items-center gap-4">
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        <input
          type="radio"
          name="salary_visibility"
          value="show"
          checked={formData.salary_visibility === "show"}
          onChange={(e) => handleInputChange("salary_visibility", e.target.value)}
        />
        Tampilkan gaji
      </label>

      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        <input
          type="radio"
          name="salary_visibility"
          value="hide"
          checked={formData.salary_visibility === "hide"}
          onChange={(e) => handleInputChange("salary_visibility", e.target.value)}
        />
        Jangan tampilkan gaji
      </label>
    </div>
  </div>
)}

    
    {/* Info Tambahan */}
    {/* {formData.salary_type === 'unpaid' && (
      <p className="text-[10px] text-slate-500 italic px-1">
        * Lowongan akan ditandai sebagai magang sukarela.
      </p>
    )} */}
  </div>
</div>
            </div>

            <Separator className="bg-slate-100 dark:bg-slate-800" />

            {/* SECTION 2: DESKRIPSI & PERSYARATAN */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Deskripsi</Label>

                <Textarea 
                  placeholder="Tuliskan deskripsi lengkap mengenai lowongan magang yang Anda tawarkan..." 
                  className="min-h-[100px] rounded-xl bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Dynamic List: Responsibilities */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Tanggung Jawab</Label>
                    <Button variant="ghost" size="sm" onClick={() => addListItem('responsibilities')} className="h-7 text-orange-500 hover:text-orange-600 p-0">
                      <Plus size={16} className="mr-1" />
                    </Button>
                  </div>
                  {formData.responsibilities.map((val, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input 
                        value={val}
                        onChange={(e) => handleListChange(idx, e.target.value, 'responsibilities')}
                        placeholder="Contoh: Maintenance server..."
                        className="rounded-xl bg-slate-50 dark:bg-slate-900/50"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeListItem(idx, 'responsibilities')} className="text-slate-400 hover:text-red-500">
                        <X size={16} />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Dynamic List: Benefits */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Benefit / Keuntungan</Label>
                    <Button variant="ghost" size="sm" onClick={() => addListItem('benefits')} className="h-7 text-orange-500 hover:text-orange-600 p-0">
                      <Plus size={16} className="mr-1" />
                    </Button>
                  </div>
                  {formData.benefits.map((val, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input 
                        value={val}
                        onChange={(e) => handleListChange(idx, e.target.value, 'benefits')}
                        placeholder=""
                        className="rounded-xl bg-slate-50 dark:bg-slate-900/50"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeListItem(idx, 'benefits')} className="text-slate-400 hover:text-red-500">
                        <X size={16} />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="bg-slate-100 dark:bg-slate-800" />

            {/* SECTION 3: SKILLS & KLASIFIKASI */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Skills</Label>

                  <div className="flex flex-wrap gap-2 p-3 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                    {formData.skills_required.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 flex items-center gap-1 py-1">
                        <input 
                          className="bg-transparent border-none outline-none w-14 text-[10px]"
                          value={skill}
                          onChange={(e) => handleListChange(idx, e.target.value, 'skills_required')}
                        />
                        <X size={12} className="cursor-pointer" onClick={() => removeListItem(idx, 'skills_required')} />
                      </Badge>
                    ))}
                    <button onClick={() => addListItem('skills_required')} className="text-[10px] text-slate-400 hover:text-orange-500 flex items-center">
                      <Plus size={12} /> Add
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                                 <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Kategori</Label>
                  <Select className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teknologi">Teknologi</SelectItem>
                      <SelectItem value="desain">Desain</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* SECTION 4: PENGATURAN TAMBAHAN */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <Settings2 size={16} className="text-orange-500" />
                  <span className="text-sm font-semibold">Opsi Promosi</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg group-hover:scale-110 transition-transform">
                        <Zap size={16} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Premium Job</p>
                        <p className="text-[10px] text-slate-500">Prioritas hasil pencarian</p>
                      </div>
                    </div>
                    <Checkbox className="accent-orange-500 h-4 w-4 rounded-full" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 text-orange-600 rounded-lg group-hover:scale-110 transition-transform">
                        <Flame size={16} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Hot Listing</p>
                        <p className="text-[10px] text-slate-500">Tag Hot pada kartu lowongan</p>
                      </div>

                    </div>
                    <Checkbox className="accent-orange-500 h-4 w-4 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
                 <p className="mt-6 text-center text-xs text-slate-400">
          Dengan menekan tombol publish, Anda menyetujui <span className="underline cursor-pointer hover:text-orange-500">Syarat & Ketentuan</span> yang berlaku.
        </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}