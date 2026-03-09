"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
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
  ListOrdered,
  List as ListIcon,
  Underline,
  Italic,
  Bold,
} from "lucide-react";

// --- LEXICAL IMPORTS ---
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { ListNode, ListItemNode } from "@lexical/list";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableNode, TableCellNode, TableRowNode } from "@lexical/table";
import {
  $getSelection,
  $isRangeSelection,
  FORMAT_TEXT_COMMAND,
  $getRoot,
} from "lexical";
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
} from "@lexical/list";
import { $generateHtmlFromNodes, $generateNodesFromDOM } from "@lexical/html";

// --- UI COMPONENTS ---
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
import DynamicMailFields from "@/components/mail/DynamicMailFields";
import { processMailContent } from "@/utils/mail-utils";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

// --- LEXICAL THEME ---
const theme = {
  paragraph: "mb-2",
  text: { bold: "font-bold", italic: "italic", underline: "underline" },
  list: {
    ul: "list-disc ml-5",
    ol: "list-decimal ml-5",
    listitem: "lexical-list-item",
  },
  heading: { h1: "text-2xl font-bold mb-4", h2: "text-xl font-bold mb-3" },
  table: "border-collapse border border-slate-200 w-full my-4",
  tableCell: "border border-slate-200 p-2",
  tableRow: "border-b border-slate-100",
};

// Plugin untuk memuat konten HTML ke Lexical Nodes
function InitialContentPlugin({ html }) {
  const [editor] = useLexicalComposerContext();
  const isLoaded = useRef(false);

  useEffect(() => {
    // Memasukkan HTML string sebagai Nodes visual di editor agar tidak jadi teks mentah
    if (!isLoaded.current && html && editor) {
      editor.update(() => {
        const parser = new DOMParser();
        const dom = parser.parseFromString(html, "text/html");
        const nodes = $generateNodesFromDOM(editor, dom);
        $getRoot().clear();
        $getRoot().append(...nodes);
      });
      isLoaded.current = true;
    }
  }, [html, editor]);
  return null;
}

// Plugin Toolbar Lexical
function LexicalToolbar() {
  const [editor] = useLexicalComposerContext();
  return (
    <div className="flex items-center gap-1 p-2 border-b bg-slate-50/50">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-600"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")}
      >
        <Bold size={16} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-600"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}
      >
        <Italic size={16} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-600"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")}
      >
        <Underline size={16} />
      </Button>
      <Separator orientation="vertical" className="h-4 mx-1" />
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-600"
        onClick={() =>
          editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)
        }
      >
        <ListIcon size={16} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-600"
        onClick={() =>
          editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)
        }
      >
        <ListOrdered size={16} />
      </Button>
    </div>
  );
}

export default function ComposeMailDialog({ open, setOpen }) {
  const { locale, id: orgId } = useParams();

  // -- STEERING STATE --
  const [currentStep, setCurrentStep] = useState(1);

  // -- DATA MASTER --
  const [activeOrg, setActiveOrg] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [orgList, setOrgList] = useState([]);
  const [openOrgSelect, setOpenOrgSelect] = useState(false);

  // -- FORM STATE --
  const [formData, setFormData] = useState({
    name: "Laporan Baru",
    subject: "Perihal Surat Default",
    html: "",
    to: "",
  });

  const [finalContent, setFinalContent] = useState("");
  const [fieldValues, setFieldValues] = useState({});

  useEffect(() => {
    if (!open) {
      setCurrentStep(1);
      setFinalContent("");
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

  const lexicalConfig = {
    namespace: "FinalComposeEditor",
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      TableNode,
      TableRowNode,
      TableCellNode,
    ],
    onError: (error) => console.error(error),
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTitle></DialogTitle>
      <DialogContent className="w-full max-w-none sm:max-w-7xl h-screen max-h-[90vh] md:h-[95vh] p-0 flex flex-col overflow-hidden bg-white border-none shadow-2xl text-black">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
            .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
            .content-box-render th { background-color: #f8fafc; font-weight: 600; }
            .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #1e293b; }
            .content-box-render h2 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem; color: #1e293b; }
            .content-box-render p { margin-bottom: 1rem; line-height: 1.6; color: #334155; }
            
            /* Visualisasi Lexical agar tidak tampil seperti teks biasa */
            .lexical-content-editable h1 { font-size: 1.875rem !important; font-weight: 800 !important; margin-bottom: 1rem !important; display: block !important; }
            .lexical-content-editable p { margin-bottom: 1rem !important; line-height: 1.6 !important; }
            .lexical-content-editable table { border: 1px solid #cbd5e1 !important; width: 100% !important; border-collapse: collapse !important; margin: 1rem 0; }
            .lexical-content-editable td, .lexical-content-editable th { border: 1px solid #cbd5e1 !important; padding: 8px !important; }
            .lexical-content-editable { min-height: 400px; outline: none; padding: 32px; font-size: 14px; line-height: 1.6; background-color: white; }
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
                className="text-slate-500 font-sans"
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
                        ? "bg-emerald-50 border-emerald-50 text-white"
                        : "bg-slate-100 text-slate-400",
                  )}
                >
                  {currentStep > s ? <Check size={12} /> : s}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-bold uppercase tracking-widest hidden sm:inline",
                    currentStep === s
                      ? "text-orange-600"
                      : "text-slate-400 font-sans",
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
                className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm font-bold font-sans"
                onClick={handleSend}
              >
                <Send size={16} /> Kirim Surat
              </Button>
            ) : (
              <Button
                disabled={currentStep === 1 && (!formData.to || !formData.html)}
                size="sm"
                className="bg-orange-500 hover:bg-orange-600 text-white gap-2 px-6 font-bold font-sans"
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

        <ScrollArea className="flex-1 bg-white h-full font-sans text-black">
          <div className="max-w-4xl mx-auto py-8 px-6 pb-40">
            {/* --- TAHAP 1 --- */}
            {currentStep === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                <div className="space-y-1 text-black font-sans">
                  <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-900">
                    <Settings2 className="h-5 w-5 text-orange-600" />
                    Pengaturan Dasar
                  </h2>
                  <p className="text-sm text-slate-500 font-sans">
                    Tentukan tujuan dan template surat yang akan digunakan.
                  </p>
                </div>

                <div className="grid gap-6 font-sans">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Tujuan Surat
                    </Label>
                    <Popover
                      open={openOrgSelect}
                      onOpenChange={setOpenOrgSelect}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-between h-10 border-slate-200 bg-slate-50/50 text-black font-sans"
                        >
                          {formData.to
                            ? orgList.find((o) => String(o.id) === formData.to)
                                ?.name
                            : "Cari dan pilih organisasi tujuan..."}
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Judul Laporan
                      </Label>
                      <Input
                        className="h-10 bg-slate-50/50 border-slate-200 text-black"
                        placeholder="Masukkan judul..."
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Pilih Template
                      </Label>
                      <Select onValueChange={handleTemplateSelect}>
                        <SelectTrigger className="h-10 bg-slate-50/50 border-slate-200 font-sans text-black">
                          <SelectValue placeholder="Pilih template..." />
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
                    <div className="pt-4 space-y-3 font-sans">
                      <Separator />
                      <div className="flex items-center gap-2 text-slate-400">
                        <Eye size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">
                          Struktur Template Terpilih
                        </span>
                      </div>
                      <div className="rounded-lg border border-dashed border-slate-200 p-6 bg-slate-50/30 opacity-60 pointer-events-none text-black">
                        <div
                          className="content-box-render scale-[0.9] origin-top text-black"
                          dangerouslySetInnerHTML={{ __html: formData.html }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* --- TAHAP 2 --- */}
            {currentStep === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-2 font-sans">
                <div className="bg-orange-50 border border-orange-100 p-4 rounded-lg flex items-center gap-4">
                  <div className="bg-orange-600 p-2 rounded text-white shadow-sm">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-orange-900 uppercase tracking-tight font-sans">
                      {formData.name}
                    </h2>
                    <p className="text-xs text-orange-700 font-sans">
                      Lengkapi variabel untuk memproses surat secara otomatis.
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

            {/* --- TAHAP 3: REVIEW & EDIT WITH LEXICAL --- */}
            {currentStep === 3 && (
              <div className="space-y-8 animate-in fade-in zoom-in-95 font-sans">
                <div className="flex items-end justify-between border-b pb-4">
                  <div className="space-y-1 text-black">
                    <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-900">
                      <Code className="h-5 w-5 text-orange-600" />
                      Finalisasi Surat
                    </h3>
                    <p className="text-sm text-slate-500 font-sans">
                      Sesuaikan isi surat jika diperlukan sebelum dikirim.
                    </p>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 px-3 py-1 font-bold uppercase tracking-wider">
                    Siap Kirim
                  </Badge>
                </div>

                <div className="space-y-3 font-sans text-black rounded-none">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-1 font-sans">
                    Editor
                  </Label>
                  <div className="bg-white border border-slate-200 rounded-noney shadow-sm overflow-hidden relative">
                    <LexicalComposer initialConfig={lexicalConfig}>
                      <LexicalToolbar />
                      <div className="relative">
                        <RichTextPlugin
                          contentEditable={
                            <ContentEditable className="lexical-content-editable prose prose-slate max-w-none text-black font-sans" />
                          }
                          placeholder={
                            <div className="absolute top-8 left-8 text-slate-300 pointer-events-none text-sm font-sans">
                              Memuat konten...
                            </div>
                          }
                          ErrorBoundary={LexicalErrorBoundary}
                        />
                        <HistoryPlugin />
                        <ListPlugin />
                        <TablePlugin />
                        <OnChangePlugin
                          onChange={(editorState, editor) => {
                            editor.read(() => {
                              const htmlString = $generateHtmlFromNodes(editor);
                              setFinalContent(htmlString);
                            });
                          }}
                        />
                        {/* Mengimpor hasil render dari Tahap 2 ke Lexical Nodes */}
                        <InitialContentPlugin html={finalContent} />
                      </div>
                    </LexicalComposer>
                  </div>
                </div>

                <div className="space-y-4 font-sans text-black">
                  <div className="flex items-center gap-2 px-1">
                    <Eye size={14} className="text-orange-600" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-sans">
                      Pratinjau Akhir
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-none p-10 content-box-render shadow-sm min-h-[400px] text-black">
                    <div dangerouslySetInnerHTML={{ __html: finalContent }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
