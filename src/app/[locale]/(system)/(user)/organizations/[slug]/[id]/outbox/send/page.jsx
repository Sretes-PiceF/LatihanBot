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
  ArrowLeft,
  Archive,
  Type,
  UserPlus,
  Paperclip,
  X,
  FileText,
  Search,
  Check,
  ChevronsUpDown,
  Send,
  Users,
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
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function SendMailPage() {
  const router = useRouter();
  const { locale, slug, id } = useParams(); // 'id' di sini adalah currentOrgId dari URL
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  // State Data Master (Filtered by OrgId)
  const [activeOrg, setActiveOrg] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [orgList, setOrgList] = useState([]); // Daftar instansi tujuan
  const [members, setMembers] = useState([]); // Member dalam organisasi
  const [groups, setGroups] = useState([]); // Group dalam organisasi

  // UI States
  const [openOrgSelect, setOpenOrgSelect] = useState(false);
  const [openMemberSelect, setOpenMemberSelect] = useState(false);

  // State Form
  const [formData, setFormData] = useState({
    to: "",
    name: "Laporan Baru",
    subject: "Perihal Surat Default",
    format: "html",
    html: "<h1>Halo {{ member_name }}</h1>\n<p>Ketik isi pesan Anda di sini...</p>",
    attachments: [],
  });

  // State untuk nilai variabel dinamis {{ }}
  const [fieldValues, setFieldValues] = useState({});

  // 1. Fetch Data (Hanya data milik organisasi ini)
  useEffect(() => {
    const storedOrg = localStorage.getItem("maganghub_active_org");
    if (storedOrg) setActiveOrg(JSON.parse(storedOrg));

    // Ambil Organisasi (untuk tujuan surat)
    fetch(`/${locale}/api/organization`)
      .then((res) => res.json())
      .then((data) => setOrgList(Array.isArray(data) ? data : data.data || []));

    // Ambil Template (Milik sistem atau milik orgId ini)
    fetch(`/${locale}/api/templates?orgId=${id}`)
      .then((res) => res.json())
      .then((data) => setTemplates(data));

    // Ambil Member (Hanya yang ada di orgId ini)
    fetch(`/${locale}/api/users?orgId=${id}`)
      .then((res) => res.json())
      .then((data) => setMembers(data.data || []));

    // Ambil Groups (Hanya yang ada di orgId ini)
    fetch(`/${locale}/api/groups?orgId=${id}`)
      .then((res) => res.json())
      .then((data) => setGroups(data.data || []));
  }, [locale, id]);

  // 2. Deteksi tag {{ }} secara otomatis
  const detectedFields = useMemo(() => {
    const regex = /\{\{\s*(.*?)\s*\}\}/g;
    const fields = [];
    let match;
    while ((match = regex.exec(formData.html)) !== null) {
      const key = match[1].trim();
      if (!fields.includes(key)) fields.push(key);
    }
    return fields;
  }, [formData.html]);

  // 3. Logika Pratinjau (Replace tag dengan value yang dipilih)
  const processedHtml = useMemo(() => {
    let content = formData.html;
    detectedFields.forEach((key) => {
      const val = fieldValues[key];
      const replacement = Array.isArray(val)
        ? val.join(", ")
        : val || `{{ ${key} }}`;
      content = content.replace(
        new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "g"),
        replacement,
      );
    });
    return content;
  }, [formData.html, fieldValues, detectedFields]);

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

  // RENDER SELECT INPUT UNTUK VARIABEL
  const renderFieldOption = (field) => {
    // MULTI SELECT MEMBER
    if (field === "member_name") {
      const selected = fieldValues[field] || [];
      return (
        <Popover open={openMemberSelect} onOpenChange={setOpenMemberSelect}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between h-auto min-h-9 border bg-white"
            >
              <div className="flex flex-wrap gap-1">
                {selected.length > 0 ? (
                  selected.map((name) => (
                    <Badge
                      key={name}
                      className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-[10px] border-none"
                    >
                      {name}
                    </Badge>
                  ))
                ) : (
                  <span className="text-slate-400 text-xs">
                    Pilih Member (Bisa banyak)...
                  </span>
                )}
              </div>
              <ChevronsUpDown className="h-3 w-3 opacity-50 shrink-0" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 w-64" align="start">
            <Command>
              <CommandInput placeholder="Cari member..." />
              <CommandList>
                <CommandEmpty>Member tidak ditemukan.</CommandEmpty>
                <CommandGroup>
                  {members.map((m) => (
                    <CommandItem
                      key={m.id}
                      onSelect={() => {
                        const name = m.name || m.username;
                        const newValue = selected.includes(name)
                          ? selected.filter((i) => i !== name)
                          : [...selected, name];
                        setFieldValues({ ...fieldValues, [field]: newValue });
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selected.includes(m.name || m.username)
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      {m.name || m.username}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      );
    }

    // SELECT GROUP
    if (field === "group_name") {
      return (
        <Select
          onValueChange={(v) => setFieldValues({ ...fieldValues, [field]: v })}
        >
          <SelectTrigger className="border bg-white h-9 text-xs">
            <SelectValue placeholder="Pilih Group..." />
          </SelectTrigger>
          <SelectContent>
            {groups.map((g) => (
              <SelectItem key={g.id} value={g.title}>
                {g.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    // SELECT ORG (Tujuan)
    if (field === "org_name") {
      return (
        <Select
          onValueChange={(v) => setFieldValues({ ...fieldValues, [field]: v })}
        >
          <SelectTrigger className="border bg-white h-9 text-xs">
            <SelectValue placeholder="Pilih Organisasi..." />
          </SelectTrigger>
          <SelectContent>
            {orgList.map((o) => (
              <SelectItem key={o.id} value={o.name}>
                {o.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    // DEFAULT SENDER
    if (field === "sender_name") {
      return (
        <Select
          onValueChange={(v) => setFieldValues({ ...fieldValues, [field]: v })}
        >
          <SelectTrigger className="border bg-white h-9 text-xs">
            <SelectValue placeholder="Pilih Pengirim..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={activeOrg?.name || "Admin"}>
              {activeOrg?.name || "Admin"}
            </SelectItem>
          </SelectContent>
        </Select>
      );
    }

    // Jika ada variabel custom manual lainnya
    return (
      <Input
        className="h-9 border text-xs"
        placeholder={`Isi ${field}...`}
        onChange={(e) =>
          setFieldValues({ ...fieldValues, [field]: e.target.value })
        }
      />
    );
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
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

      {/* Toolbar Atas */}
      <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white font-sans text-black shadow-sm">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft size={18} />
          </Button>
          <Separator orientation="vertical" className="h-6 mx-1" />
          <Button
            size="sm"
            className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm font-semibold"
            onClick={() => alert("Surat Dikirim!")}
          >
            <Send size={16} /> Kirim Surat
          </Button>
        </div>
      </div>

      <div className="flex-1">
        <ScrollArea className="bg-slate-50/30 h-full py-3">
          <div className="flex flex-col pb-12">
            {/* Header Info */}
            <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b">
              <div className="flex gap-4 w-full">
                <Avatar className="h-12 w-12 border bg-white shadow-sm">
                  <AvatarImage
                    src={activeOrg?.image || activeOrg?.logo}
                    alt={activeOrg?.name}
                  />
                  <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                    {activeOrg?.name?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col w-full max-w-2xl gap-3">
                  {/* PILIH TUJUAN (TO) */}
                  <div className="flex items-center gap-2 border-b border-transparent focus-within:border-orange-300">
                    <span className="text-sm font-bold text-slate-900 w-8">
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
                            : "Cari organisasi..."}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[300px] p-0" align="start">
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
                    className="text-lg font-bold text-slate-900 bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all leading-tight"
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
                  <SelectTrigger className="h-8 w-28 text-xs border bg-white shadow-sm text-black font-bold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="html">HTML</SelectItem>
                    <SelectItem value="text">Teks</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="p-6 lg:p-8 space-y-6">
              {/* EDITOR AREA */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="flex flex-wrap gap-1.5">
                    <Select onValueChange={handleTemplateSelect}>
                      <SelectTrigger className="h-7 w-44 text-[10px] font-bold border bg-white text-black text-black shadow-sm uppercase">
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

              {/* DATA FILLER (Hanya muncul jika ada variabel) */}
              {detectedFields.length > 0 && (
                <div className="p-6 bg-white border border rounded-xl shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-black">
                    <Settings2 size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Isi Variabel
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {detectedFields.map((field) => (
                      <div key={field} className="space-y-1.5 text-black">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                          {field.replace("_", " ")}
                        </label>
                        {renderFieldOption(field)}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Separator className="my-8" />

              {/* LIVE PREVIEW */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <Eye size={14} className="text-orange-600" />
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    Live Preview Konten
                  </span>
                </div>
                <div className="bg-white border border-slate-200 rounded-none p-8 content-box-render shadow-sm min-h-[300px] text-black overflow-auto">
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
      </div>
    </div>
  );
}
