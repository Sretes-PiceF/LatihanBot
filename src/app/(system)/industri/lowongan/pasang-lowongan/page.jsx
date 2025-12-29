"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, X, CheckCircle2, PencilLine, ClipboardList, 
  MapPin, Clock, QrCode, Trash2, Edit3, DollarSign, 
  Laptop, ScanLine, Building2, Save, LayoutDashboard 
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Komponen Preview Terpisah
const ExactPreview = ({ formData }) => (
  <div className="lg:col-span-2 text-left">
    <Card className="border-0 w-full shadow-lg rounded-xl overflow-hidden bg-white dark:bg-slate-900 dark:shadow-slate-900/50 pt-0 pb-0 mb-8 transition-colors">
      <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>

      <CardContent className="p-0">
        <div className="px-6 border-b border-gray-100 dark:border-slate-800 pb-6">
          <div className="flex flex-col md:flex-row gap-5 items-start mt-6">
            <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-1 flex items-center justify-center">
              <div className="w-full h-full bg-slate-50 rounded-lg flex items-center justify-center text-orange-500 font-bold text-xl">
                {formData.company_name?.charAt(0) || "?"}
              </div>
            </div>

            <div className="flex-grow w-full text-left">
              <div className="mb-2">
                <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300">
                  {formData.category}
                </Badge>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                {formData.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                <span className="font-semibold text-orange-600 hover:underline cursor-pointer text-sm md:text-base dark:text-orange-400">
                  {formData.company_name}
                </span>
                <CheckCircle2 className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                <span className="text-gray-300 dark:text-slate-600 hidden sm:inline">|</span>
                <span className="text-xs md:text-sm text-gray-500 dark:text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Draft
                </span>
              </div>

              <div className="hidden md:flex items-center gap-3 mt-4">
                <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-8 shadow-md transition-all">
                  Ajukan Lamaran
                </Button>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center justify-center p-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-sm flex-shrink-0 ml-2">
              <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-400 font-semibold mb-2">
                <ScanLine className="w-3 h-3" /> <span>Scan Me</span>
              </div>
              <div className="p-1 bg-white rounded-md">
                 <QrCode size={80} className="text-slate-800" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 py-3 border-t border-dashed border-gray-200 dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-xs text-gray-500 dark:text-slate-400 font-bold tracking-wide flex items-center gap-1">
                <DollarSign className="w-3 h-3 md:hidden" /> Gaji
              </p>
              <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                {formData.stipend || "Tidak dicantumkan"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 dark:text-slate-400 font-bold tracking-wide flex items-center gap-1">
                <Laptop className="w-3 h-3 md:hidden" /> Tipe Lokasi
              </p>
              <p className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                {formData.location_type || "Onsite"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 dark:text-slate-400 font-bold tracking-wide flex items-center gap-1">
                <MapPin className="w-3 h-3 md:hidden" /> Lokasi Kantor
              </p>
              <span className="text-sm font-semibold text-gray-800 dark:text-slate-200 truncate block">
                {formData.work_location}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <section>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">Deskripsi Pekerjaan</h3>
            <p className="text-gray-600 dark:text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-line">{formData.description}</p>
          </section>

          {formData.responsibilities?.filter(Boolean).length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">Tanggung Jawab</h3>
              <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 dark:text-slate-300 text-sm md:text-base">
                {formData.responsibilities.map((item, idx) => item && <li key={idx}>{item}</li>)}
              </ul>
            </section>
          )}

          {formData.requirements?.filter(Boolean).length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">Kualifikasi</h3>
              <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600 dark:text-slate-300 text-sm md:text-base">
                {formData.requirements.map((item, idx) => item && <li key={idx}>{item}</li>)}
              </ul>
            </section>
          )}

          <section>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">Skill yang Dibutuhkan</h3>
            <div className="flex flex-wrap gap-2">
              {formData.skills_required?.map((skill, idx) => (
                <Badge key={idx} variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-0 px-3 py-1 font-normal text-sm dark:bg-slate-800 dark:text-slate-300">{skill}</Badge>
              ))}
            </div>
          </section>

          {formData.benefits?.filter(Boolean).length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-orange-500 pl-3">Benefit Magang</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {formData.benefits.map((item, idx) => item && (
                  <div key={idx} className="flex items-start gap-2 text-gray-700 dark:text-slate-300 text-sm md:text-base bg-orange-50/50 p-2.5 rounded-lg border border-orange-100/50 dark:bg-orange-900/10 dark:border-orange-800/30">
                    <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="bg-gray-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-800 p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-gray-400 dark:text-slate-500" />
            <h3 className="font-bold text-gray-900 dark:text-white">Tentang Perusahaan</h3>
          </div>
          <div className="bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm group">
            <div className="flex items-center gap-3 text-left">
              <div className="w-12 h-12 bg-gray-50 dark:bg-slate-900 rounded-lg flex items-center justify-center border border-gray-100 font-bold text-orange-500">
                {formData.company_name?.charAt(0) || "?"}
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-orange-600 transition-colors">{formData.company_name}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">{formData.company_type}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default function PasangLowonganStepForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formData, setFormData] = useState({
    title: "Software Engineer (Intern)",
    category: "Technology",
    company_name: "Glints Indonesia",
    organization_id: "123",
    location_type: "Onsite",
    work_location: "Malang, Jawa Timur",
    stipend: "Rp 3.000.000 - Rp 5.000.000",
    description: "Kami mencari mahasiswa tingkat akhir yang bersemangat untuk belajar membangun aplikasi skala besar menggunakan teknologi modern.",
    responsibilities: ["Mengembangkan komponen UI dengan React", "Integrasi API dengan tim backend"],
    requirements: ["Mahasiswa S1 Informatika", "Memahami dasar-dasar JavaScript"],
    skills_required: ["React", "Tailwind CSS", "Git"],
    benefits: ["Mentoring Gratis", "Sertifikat Magang"],
    company_type: "Technology Company",
    posted_at: new Date().toISOString(),
    date_start: "2023-12-01",
    date_end: "2024-01-01"
  });

  const steps = [
    { id: 1, label: "Informasi", icon: PencilLine },
    { id: 2, label: "Kualifikasi", icon: ClipboardList },
    { id: 3, label: "Preview", icon: LayoutDashboard },
  ];

  const handleInputChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));
  
  const handleListChange = (index, value, field) => {
    const newList = [...formData[field]];
    newList[index] = value;
    setFormData(prev => ({ ...prev, [field]: newList }));
  };

  const addListItem = (field) => {
    setFormData(prev => ({ ...prev, [field]: [...prev[field], ""] }));
  };

  const removeListItem = (index, field) => {
    const newList = formData[field].filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, [field]: newList.length ? newList : [""] }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] p-4 md:p-8 text-slate-900 dark:text-slate-100">
      <div className="max-w-6xl mx-auto">
        
        {/* STEPPER */}
        <div className="mb-10">
          <div className="flex items-center justify-between relative max-w-lg mx-auto">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2" />
            {steps.map((step) => (
              <button 
                key={step.id} 
                onClick={() => setCurrentStep(step.id)} 
                className="relative z-10 flex flex-col items-center"
              >
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all",
                  currentStep >= step.id ? "bg-orange-500 border-orange-500 text-white shadow-md" : "bg-white dark:bg-slate-900 border-slate-200 text-slate-400"
                )}>
                  <step.icon size={16} />
                </div>
                <span className={cn("absolute -bottom-6 text-[12px] font-bold whitespace-nowrap", currentStep === step.id ? "text-orange-500" : "text-slate-400")}>
                  {step.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {currentStep < 3 ? (
          /* FORM AREA */
          <Card className="max-w-3xl mx-auto border-0 shadow-xl rounded-xl overflow-hidden bg-white dark:bg-slate-950">
            <CardContent className="p-6 md:p-8 text-left">
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2 space-y-1.5">
                      <Label className="text-[10px] font-bold text-slate-500">Judul Lowongan</Label>
                      <Input placeholder="Contoh: UI/UX Designer" className="h-9 rounded-lg" value={formData.title} onChange={(e) => handleInputChange('title', e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] font-bold text-slate-500">Kategori</Label>
                      <Select value={formData.category} onValueChange={(v) => handleInputChange('category', v)}>
                        <SelectTrigger className="h-9 rounded-lg w-full"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Technology">Technology</SelectItem>
                          <SelectItem value="Design">Design</SelectItem>
                          <SelectItem value="Marketing">Marketing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] font-bold text-slate-500">Nama Perusahaan</Label>
                      <Input className="h-9 rounded-lg" value={formData.company_name} onChange={(e) => handleInputChange('company_name', e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] font-bold text-slate-500">Tipe Kerja</Label>
                      <Select value={formData.location_type} onValueChange={(v) => handleInputChange('location_type', v)}>
                        <SelectTrigger className="h-9 rounded-lg w-full"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Onsite">Onsite</SelectItem>
                          <SelectItem value="Remote">Remote</SelectItem>
                          <SelectItem value="Hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] font-bold text-slate-500">Lokasi Kantor</Label>
                      <Input className="h-9 rounded-lg" value={formData.work_location} onChange={(e) => handleInputChange('work_location', e.target.value)} />
                    </div>
                    <div className="md:col-span-2 space-y-1.5">
                      <Label className="text-[10px] font-bold text-slate-500">Gaji</Label>
                      <Input placeholder="Rp 2jt - 3jt atau 'Competitive'" className="h-9 rounded-lg" value={formData.stipend} onChange={(e) => handleInputChange('stipend', e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="space-y-1.5">
                    <Label className="text-[10px] font-bold text-slate-500">Deskripsi</Label>
                    <Textarea className="min-h-[80px] rounded-lg text-sm" value={formData.description} onChange={(e) => handleInputChange('description', e.target.value)} />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Responsibilities */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="text-[10px] font-bold text-slate-500">Tanggung Jawab</Label>
                        <Plus size={14} className="cursor-pointer text-orange-500" onClick={() => addListItem('responsibilities')} />
                      </div>
                      {formData.responsibilities.map((v, i) => (
                        <div key={i} className="flex gap-2">
                          <Input className="h-8 text-xs" value={v} onChange={(e) => handleListChange(i, e.target.value, 'responsibilities')} />
                          <X size={14} className="mt-2 cursor-pointer text-slate-400" onClick={() => removeListItem(i, 'responsibilities')} />
                        </div>
                      ))}
                    </div>

                    {/* Requirements */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="text-[10px] font-bold text-slate-500">Kualifikasi</Label>
                        <Plus size={14} className="cursor-pointer text-orange-500" onClick={() => addListItem('requirements')} />
                      </div>
                      {formData.requirements.map((v, i) => (
                        <div key={i} className="flex gap-2">
                          <Input className="h-8 text-xs" value={v} onChange={(e) => handleListChange(i, e.target.value, 'requirements')} />
                          <X size={14} className="mt-2 cursor-pointer text-slate-400" onClick={() => removeListItem(i, 'requirements')} />
                        </div>
                      ))}
                    </div>

                    {/* Skills */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="text-[10px] font-bold text-slate-500">Skill Dibutuhkan</Label>
                        <Plus size={14} className="cursor-pointer text-orange-500" onClick={() => addListItem('skills_required')} />
                      </div>
                      {formData.skills_required.map((v, i) => (
                        <div key={i} className="flex gap-2">
                          <Input className="h-8 text-xs" value={v} onChange={(e) => handleListChange(i, e.target.value, 'skills_required')} />
                          <X size={14} className="mt-2 cursor-pointer text-slate-400" onClick={() => removeListItem(i, 'skills_required')} />
                        </div>
                      ))}
                    </div>

                    {/* Benefits */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="text-[10px] font-bold text-slate-500">Keuntungan</Label>
                        <Plus size={14} className="cursor-pointer text-orange-500" onClick={() => addListItem('benefits')} />
                      </div>
                      {formData.benefits.map((v, i) => (
                        <div key={i} className="flex gap-2">
                          <Input className="h-8 text-xs" value={v} onChange={(e) => handleListChange(i, e.target.value, 'benefits')} />
                          <X size={14} className="mt-2 cursor-pointer text-slate-400" onClick={() => removeListItem(i, 'benefits')} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-4 border-t flex justify-between">
                <Button variant="ghost" size="sm" onClick={() => setCurrentStep(prev => prev - 1)} disabled={currentStep === 1}>Kembali</Button>
                <Button size="sm" onClick={() => setCurrentStep(prev => prev + 1)} className="bg-orange-500 hover:bg-orange-600 px-6">
                  Lanjut
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* STEP 3: PREVIEW & MANAGEMENT */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {/* KIRI: PREVIEW PERSIS (Sekarang sudah menerima data) */}
            <div className="lg:col-span-2">
               <ExactPreview formData={formData} />
            </div>

            {/* KANAN: MENU MANAJEMEN */}
            <div className="w-full">
              <p className="text-2xl py-2 font-semibold text-left">Preview</p>
              <Card className="rounded-lg border border-slate-200 shadow-sm bg-white dark:bg-slate-900 dark:border-slate-800">
                <CardContent className="p-4 space-y-4">
                  <div className="space-y-2 text-[11px] text-left">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Status</span>
                      <span className="font-medium text-orange-500">Draft</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Tgl Dibuat</span>
                      <span className="text-slate-700 dark:text-slate-300">26 July 2022</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Tgl Ditutup</span>
                      <span className="text-slate-700 dark:text-slate-300">31 July 2022</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <Button 
                      onClick={() => router.push("/industri/lowongan")}
                      className="w-full h-9 text-xs font-bold bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white"
                    >
                      Simpan Draft
                    </Button>
                    <Button className="w-full h-9 text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-sm">
                      Pasang Sekarang
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      className="w-full h-9 text-xs border-slate-200"
                    >
                      Edit Kembali
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}