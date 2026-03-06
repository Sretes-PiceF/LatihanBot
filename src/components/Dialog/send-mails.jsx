"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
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

export default function ComposeMailDialog({ open, setOpen }) {
  const { locale, id: orgId } = useParams();
  const textareaRef = useRef(null);

  // State Data Master
  const [activeOrg, setActiveOrg] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [orgList, setOrgList] = useState([]);
  const [openOrgSelect, setOpenOrgSelect] = useState(false);

  // State Form
  const [formData, setFormData] = useState({
    name: "Laporan Baru",
    subject: "Perihal Surat Default",
    format: "html",
    html: "<h1>Halo {{ member_name }}</h1>\n{{ table_members }}",
    to: "",
  });
  const [fieldValues, setFieldValues] = useState({});

  // 1. Fetch Data Master
  useEffect(() => {
    if (!open) return;

    const storedOrg = localStorage.getItem("maganghub_active_org");
    if (storedOrg) setActiveOrg(JSON.parse(storedOrg));

    fetch(`/${locale}/api/organization`)
      .then((res) => res.json())
      .then((data) => setOrgList(Array.isArray(data) ? data : data.data || []));

    fetch(`/${locale}/api/templates?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setTemplates(data));
  }, [locale, orgId, open]);

  // Preview Logic
  const processedHtml = useMemo(() => {
    return processMailContent(formData.html, fieldValues);
  }, [formData.html, fieldValues]);

  const insertPlaceholder = (placeholder) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const tag = `{{ ${placeholder} }}`;
    const newValue =
      formData.html.substring(0, start) + tag + formData.html.substring(end);
    setFormData({ ...formData, html: newValue });
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + tag.length, start + tag.length);
    }, 0);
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
    if (!formData.to || !formData.subject || !formData.html) {
      alert("Mohon lengkapi data surat!");
      return;
    }
    alert("Surat Berhasil Dikirim!");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-5xl h-[90vh] p-0 flex flex-col overflow-hidden bg-white border-none shadow-2xl">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
            .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
            .content-box-render th { background-color: #f8fafc; font-weight: 600; }
            .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #1e293b; }
            .content-box-render p { margin-bottom: 1rem; line-height: 1.6; color: #334155; }
          `,
          }}
        />

        {/* Toolbar Atas - Orange Chamber Style */}
        <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white font-sans text-black z-10">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
              <X size={18} />
            </Button>
            <Separator orientation="vertical" className="h-6 mx-1" />
            <Button
              size="sm"
              className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm font-semibold transition-all active:scale-95"
              onClick={handleSend}
            >
              <Send size={16} /> Kirim
            </Button>
          </div>
          <DialogTitle className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Tulis Pesan Baru
          </DialogTitle>
          <div className="flex items-center gap-1 text-slate-400">
            <Button variant="ghost" size="icon">
              <MoreVertical size={18} />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 bg-slate-50/30">
          <div className="flex flex-col pb-12">
            {/* Header Info Pesan */}
            <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b">
              <div className="flex gap-4 w-full text-black">
                <Avatar className="h-12 w-12 border bg-white shadow-sm">
                  <AvatarImage
                    src={activeOrg?.image || activeOrg?.logo}
                    alt={activeOrg?.name}
                  />
                  <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                    {activeOrg?.name ? activeOrg.name.charAt(0) : "O"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col w-full max-w-2xl gap-3">
                  {/* PILIH TUJUAN */}
                  <div className="flex items-center gap-2 border-b border-transparent focus-within:border-orange-300">
                    <span className="text-sm font-bold text-slate-400 w-8">
                      Ke:
                    </span>
                    <Popover
                      open={openOrgSelect}
                      onOpenChange={setOpenOrgSelect}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          className="justify-between h-8 p-0 hover:bg-transparent font-bold text-slate-900 flex-1"
                        >
                          {formData.to
                            ? orgList.find((o) => String(o.id) === formData.to)
                                ?.name
                            : "Cari organisasi tujuan..."}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[400px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Ketik nama organisasi..." />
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
                  <input
                    className="text-lg font-bold text-slate-900 bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Judul Surat..."
                  />
                  <input
                    className="text-sm text-slate-700 font-medium bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Perihal (Email Subject)..."
                  />
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <Select
                  value={formData.format}
                  onValueChange={(v) => setFormData({ ...formData, format: v })}
                >
                  <SelectTrigger className="h-8 w-28 text-xs border-orange-200 bg-white shadow-sm text-black font-bold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="html">HTML</SelectItem>
                    <SelectItem value="text">Teks</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="p-6 lg:p-8 space-y-8">
              {/* EDITOR AREA */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="flex flex-wrap gap-1.5">
                    <Select onValueChange={handleTemplateSelect}>
                      <SelectTrigger className="h-7 w-44 text-[10px] font-bold border bg-white text-black shadow-sm uppercase">
                        <SelectValue placeholder="PAKAI TEMPLATE" />
                      </SelectTrigger>
                      <SelectContent>
                        {templates.map((t) => (
                          <SelectItem key={t.id} value={String(t.id)}>
                            {t.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Separator orientation="vertical" className="h-7 mx-1" />
                    {[
                      "member_name",
                      "group_name",
                      "org_name",
                      "sender_name",
                    ].map((v) => (
                      <Button
                        key={v}
                        variant="outline"
                        size="sm"
                        className="h-7 px-2.5 text-[10px] font-bold border-slate-200 text-slate-600 hover:bg-orange-50"
                        onClick={() => insertPlaceholder(v)}
                      >
                        <UserPlus size={10} className="mr-1" />{" "}
                        {v.replace("_", " ")}
                      </Button>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 px-2.5 text-[10px] font-bold border-blue-200 text-blue-600 bg-blue-50/50 hover:bg-blue-100"
                      onClick={() => insertPlaceholder("table_members")}
                    >
                      <TableIcon size={10} className="mr-1" /> Insert Table
                    </Button>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
                  <textarea
                    ref={textareaRef}
                    className={`w-full min-h-[250px] p-6 outline-none text-sm resize-none leading-relaxed bg-white text-black ${formData.format === "html" ? "font-mono text-blue-800 bg-slate-50/10" : "text-slate-700"}`}
                    placeholder="Tulis isi surat di sini..."
                    value={formData.html}
                    onChange={(e) =>
                      setFormData({ ...formData, html: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* DYNAMIC FIELDS COMPONENT */}
              <DynamicMailFields
                content={formData.html}
                orgId={orgId}
                locale={locale}
                values={fieldValues}
                onChange={setFieldValues}
              />

              <Separator className="my-8" />

              {/* LIVE PREVIEW */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <Eye size={14} className="text-orange-600" />
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest text-black">
                    Live Preview Konten
                  </span>
                </div>
                <div className="bg-white border border-slate-200 rounded-none p-10 content-box-render shadow-sm min-h-[300px] text-black">
                  {formData.format === "html" ? (
                    <div dangerouslySetInnerHTML={{ __html: processedHtml }} />
                  ) : (
                    <div className="text-sm text-slate-700 font-sans whitespace-pre-wrap leading-relaxed">
                      {processedHtml}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
