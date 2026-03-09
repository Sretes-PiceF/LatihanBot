"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Trash2,
  MoreVertical,
  Save,
  Undo2,
  Code,
  Eye,
  Type,
  UserPlus,
  X,
  Check,
  ChevronsUpDown,
  Send,
  Table as TableIcon,
  ChevronRight,
  ChevronLeft,
  FileText,
  User,
  Settings2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import DynamicMailFields from "@/components/mail/DynamicMailFields";
import { processMailContent } from "@/utils/mail-utils";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export default function ComposeMailDialog({ open, setOpen }) {
  const { locale, id: orgId } = useParams();

  // -- STEERING STATE --
  const [currentStep, setCurrentStep] = useState(1); // 1, 2, 3

  // -- DATA MASTER --
  const [activeOrg, setActiveOrg] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [orgList, setOrgList] = useState([]);
  const [openOrgSelect, setOpenOrgSelect] = useState(false);

  // -- FORM STATE --
  const [formData, setFormData] = useState({
    name: "Laporan Baru",
    subject: "Perihal Surat Default",
    html: "", // Berisi template mentah
    to: "",
  });

  const [finalContent, setFinalContent] = useState("");
  const [fieldValues, setFieldValues] = useState({});

  // 1. Fetch Data Master
  useEffect(() => {
    if (!open) {
      setCurrentStep(1);
      return;
    }

    const storedOrg = localStorage.getItem("maganghub_active_org");
    if (storedOrg) setActiveOrg(JSON.parse(storedOrg));

    fetch(`/${locale}/api/organization`)
      .then((res) => res.json())
      .then((data) => setOrgList(Array.isArray(data) ? data : data.data || []));

    fetch(`/${locale}/api/templates?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setTemplates(data));
  }, [locale, orgId, open]);

  // Handle pindah ke Tahap 3
  const handleGenerate = () => {
    const processed = processMailContent(formData.html, fieldValues);
    setFinalContent(processed);
    setCurrentStep(3);
  };

  const handleTemplateSelect = (templateId) => {
    const selected = templates.find((t) => String(t.id) === String(templateId));
    if (selected) {
      setFormData({
        ...formData,
        name: selected.name,
        subject: selected.subject,
        html: selected.html || selected.description || "",
      });
    }
  };

  const handleSend = async () => {
    if (!formData.to || !formData.subject || !finalContent) {
      alert("Mohon lengkapi data surat!");
      return;
    }
    alert("Surat Berhasil Dikirim!");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTitle></DialogTitle>
      <DialogContent className="w-full max-w-none sm:max-w-7xl h-screen max-h-[90vh] md:h-[95vh] p-0 flex flex-col overflow-hidden bg-white border-none shadow-2xl">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
            .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
            .content-box-render th { background-color: #f8fafc; font-weight: 600; }
            .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #1e293b; }
            .content-box-render h2 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem; color: #1e293b; }
            .content-box-render p { margin-bottom: 1rem; line-height: 1.6; color: #334155; }
        `,
          }}
        />

        {/* --- NAVBAR DIALOG --- */}
        <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white font-sans text-black z-20">
          <div className="flex items-center gap-2">
            <X
              className="h-5 w-5 cursor-pointer text-slate-400 hover:text-slate-600 mr-2"
              onClick={() => setOpen(false)}
            />
            <Separator orientation="vertical" className="h-6 mx-1" />
            {currentStep > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-slate-500"
              >
                <ChevronLeft size={16} className="mr-1" /> Kembali
              </Button>
            )}
          </div>

          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all",
                    currentStep === s
                      ? "bg-orange-600 border-orange-600 text-white shadow-md"
                      : currentStep > s
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "bg-slate-100 text-slate-400",
                  )}
                >
                  {currentStep > s ? <Check size={12} /> : s}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-bold uppercase tracking-widest hidden sm:inline",
                    currentStep === s ? "text-orange-600" : "text-slate-400",
                  )}
                >
                  {s === 1
                    ? "Konfigurasi"
                    : s === 2
                      ? "Isi Data"
                      : "Finalisasi"}
                </span>
                {s < 3 && <div className="w-4 h-[1px] bg-slate-200" />}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {currentStep === 3 ? (
              <Button
                size="sm"
                className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm font-bold"
                onClick={handleSend}
              >
                <Send size={16} /> Kirim Surat
              </Button>
            ) : (
              <Button
                disabled={currentStep === 1 && (!formData.to || !formData.html)}
                size="sm"
                className="bg-slate-900 hover:bg-black text-white gap-2 px-6"
                onClick={() =>
                  currentStep === 2
                    ? handleGenerate()
                    : setCurrentStep(currentStep + 1)
                }
              >
                {currentStep === 2 ? "Buat Surat" : "Lanjut"}{" "}
                <ChevronRight size={16} />
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="flex-1 bg-slate-50/30 h-full">
          <div className="max-w-4xl mx-auto py-10 px-6 pb-40">
            {/* --- TAHAP 1: KONFIGURASI --- */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Settings2 className="text-orange-600" /> Pengaturan Dasar
                  </h2>

                  <div className="grid gap-6 font-sans">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-500 uppercase tracking-tight">
                        Tujuan Surat
                      </Label>
                      <Popover
                        open={openOrgSelect}
                        onOpenChange={setOpenOrgSelect}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-between h-12 border-slate-200 text-black"
                          >
                            {formData.to
                              ? orgList.find(
                                  (o) => String(o.id) === formData.to,
                                )?.name
                              : "Pilih Organisasi..."}
                            <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[400px] p-0" align="start">
                          <Command>
                            <CommandInput placeholder="Cari organisasi..." />
                            <CommandList>
                              <CommandEmpty>Tidak ditemukan.</CommandEmpty>
                              <CommandGroup>
                                {orgList.map((org) => (
                                  <CommandItem
                                    key={org.id}
                                    onSelect={() => {
                                      setFormData({
                                        ...formData,
                                        to: String(org.id),
                                      });
                                      setOpenOrgSelect(false);
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        formData.to === String(org.id)
                                          ? "opacity-100"
                                          : "opacity-0",
                                      )}
                                    />
                                    {org.name}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-500 uppercase tracking-tight">
                          Judul
                        </Label>
                        <Input
                          className="w-full h-12 px-3 text-black"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-500 uppercase tracking-tight">
                          Pilih Template
                        </Label>
                        <Select onValueChange={handleTemplateSelect}>
                          <SelectTrigger className="h-12 border-slate-200 text-black">
                            <SelectValue placeholder="Pilih Template Surat..." />
                          </SelectTrigger>
                          <SelectContent>
                            {templates.map((t) => (
                              <SelectItem key={t.id} value={String(t.id)}>
                                {t.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {formData.html && (
                      <div className="space-y-3 pt-4">
                        <div className="flex items-center gap-2 px-1 text-slate-400">
                          <Eye size={14} />
                          <span className="text-[10px] font-bold uppercase tracking-widest">
                            Preview Template
                          </span>
                        </div>
                        <div className="bg-slate-50 border border-dashed border-slate-200 rounded-none p-8 content-box-render opacity-70 grayscale-[0.5]">
                          <div
                            dangerouslySetInnerHTML={{ __html: formData.html }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* --- TAHAP 2: INPUT DATA --- */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div className="bg-orange-600 p-6 rounded-2xl text-white shadow-lg flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <FileText size={32} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-tight uppercase tracking-tight">
                      {formData.name}
                    </h2>
                    <p className="text-xs opacity-80 font-sans">
                      Lengkapi variabel di bawah untuk mengisi data otomatis
                      pada surat.
                    </p>
                  </div>
                </div>
                <DynamicMailFields
                  content={formData.html}
                  orgId={orgId}
                  locale={locale}
                  values={fieldValues}
                  onChange={setFieldValues}
                />
              </div>
            )}

            {/* --- TAHAP 3: REVIEW & EDIT --- */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in zoom-in-95 text-black font-sans">
                <div className="flex items-center justify-between px-2">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Code size={16} className="text-orange-600" /> Editor
                      Hasil Render
                    </h3>
                    <p className="text-[10px] text-slate-400 italic">
                      Sistem telah memproses variabel. Anda dapat menyesuaikan
                      isi secara manual.
                    </p>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 border-none px-3 font-bold uppercase">
                    Siap Kirim
                  </Badge>
                </div>

                <div className="bg-white border border-orange-100 rounded-2xl shadow-xl overflow-hidden">
                  <div className="bg-slate-50 px-6 py-3 border-b flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>Editor Akhir</span>
                    <span className="text-orange-600">Mode Manual Edit</span>
                  </div>
                  <textarea
                    className="w-full p-8 outline-none min-h-[400px] text-sm leading-relaxed text-black font-mono bg-white resize-none"
                    value={finalContent}
                    onChange={(e) => setFinalContent(e.target.value)}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 px-1">
                    <Eye size={14} className="text-orange-600" />
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                      Pratinjau Visual Akhir
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl p-12 content-box-render shadow-sm min-h-[400px]">
                    <div dangerouslySetInnerHTML={{ __html: finalContent }} />
                  </div>
                  {/* Spacer tambahan di bawah pratinjau agar tidak kepotong border dialog */}
                  <div className="h-20" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
