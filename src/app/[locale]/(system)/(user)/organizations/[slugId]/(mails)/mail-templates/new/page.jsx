"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Bold,
  Italic,
  Underline,
  List as ListIcon,
  ListOrdered,
} from "lucide-react";

// Lexical Core & React
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";

// Lexical Nodes (PENTING: Harus didaftarkan di initialConfig)
import { ListNode, ListItemNode } from "@lexical/list";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";

// Lexical Utilities
import { $getSelection, $isRangeSelection, FORMAT_TEXT_COMMAND } from "lexical";
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
} from "@lexical/list";
import { $generateHtmlFromNodes } from "@lexical/html";

// UI Components
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- Lexical Configuration ---
const theme = {
  paragraph: "mb-2",
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
  },
  list: {
    ul: "list-disc ml-5",
    ol: "list-decimal ml-5",
    listitem: "lexical-list-item",
  },
  heading: {
    h1: "text-2xl font-bold mb-4",
    h2: "text-xl font-bold mb-3",
  },
};

// --- Toolbar Plugin ---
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

// --- Placeholder Inserter Plugin ---
function InsertPlaceholderPlugin({ trigger }) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (trigger.tag) {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          selection.insertText(`{{ ${trigger.tag} }}`);
        }
      });
      trigger.onDone();
    }
  }, [trigger, editor]);

  return null;
}

export default function CreateTemplatePage() {
  const router = useRouter();
  const { locale, slug, id } = useParams();

  const [activeOrg, setActiveOrg] = useState(null);
  const [placeholderTrigger, setPlaceholderTrigger] = useState({
    tag: null,
    onDone: () => {},
  });

  const [formData, setFormData] = useState({
    name: "Template Baru",
    subject: "Subjek Surat Default",
    format: "html",
    html: "<h1>Halo {{ member_name }}</h1><p>Ketik isi template Anda di sini...</p>",
  });

  useEffect(() => {
    const storedOrg = localStorage.getItem("maganghub_active_org");
    if (storedOrg) {
      try {
        setActiveOrg(JSON.parse(storedOrg));
      } catch (e) {
        console.error("Gagal parse active org:", e);
      }
    }
  }, []);

  const handleEditorChange = (editorState, editor) => {
    editor.read(() => {
      const htmlString = $generateHtmlFromNodes(editor);
      setFormData((prev) => ({ ...prev, html: htmlString }));
    });
  };

  const insertPlaceholder = (tag) => {
    setPlaceholderTrigger({
      tag,
      onDone: () => setPlaceholderTrigger({ tag: null, onDone: () => {} }),
    });
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`/${locale}/api/templates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, created_by: 1 }),
      });
      if (res.ok) {
        const result = await res.json();
        router.push(
          `/${locale}/organizations/${slug}-${id}/mail-templates/${result.id}`,
        );
      }
    } catch (err) {
      console.error("Gagal menyimpan:", err);
    }
  };

  const initialConfig = {
    namespace: "TemplateRichEditor",
    theme: theme,
    // SOLUSI: Daftarkan semua node yang diperlukan di sini
    nodes: [HeadingNode, ListNode, ListItemNode, QuoteNode],
    onError: (error) => console.error(error),
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white text-black font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .content-box-render table { width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e2e8f0; }
        .content-box-render th, .content-box-render td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
        .content-box-render th { background-color: #f8fafc; font-weight: 600; }
        .content-box-render h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #1e293b; }
        .content-box-render p { margin-bottom: 1rem; line-height: 1.6; color: #334155; }
        .lexical-content-editable { min-height: 300px; outline: none; padding: 24px; font-size: 14px; line-height: 1.6; background-color: white; }
      `,
        }}
      />

      {/* Toolbar Atas */}
      <div className="h-14 border-b flex items-center px-4 justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft size={18} />
          </Button>
          <Separator orientation="vertical" className="h-6 mx-1" />
          <Button
            size="sm"
            className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-6 shadow-sm ml-2 font-semibold"
            onClick={handleSave}
          >
            <Save size={16} /> Simpan
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-slate-50/30">
        <div className="flex flex-col pb-12">
          {/* Header Detail */}
          <div className="p-6 flex items-start justify-between bg-slate-50/30 border-b text-black">
            <div className="flex gap-4 w-full">
              <Avatar className="h-12 w-12 border bg-white shadow-sm">
                <AvatarImage
                  src={activeOrg?.image || activeOrg?.logo}
                  alt={activeOrg?.name}
                />
                <AvatarFallback className="bg-orange-100 text-orange-600 font-bold uppercase">
                  {activeOrg?.name ? activeOrg.name.charAt(0) : "T"}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col w-full max-w-2xl">
                <input
                  className="text-lg font-bold text-slate-900 bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all mb-1"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                <input
                  className="text-sm text-slate-700 font-medium bg-transparent outline-none border-b border-transparent focus:border-orange-300 transition-all"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="text-[13px] text-slate-400 font-medium whitespace-nowrap">
              Baru Saja
            </div>
          </div>

          <div className="p-6 lg:p-8 space-y-6">
            {/* LEXICAL EDITOR BOX */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                {/* Tombol Sisipkan Variabel */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "Member Name", value: "member_name" },
                    { label: "Group Name", value: "group_name" },
                    { label: "Org Name", value: "org_name" },
                    { label: "Sender Name", value: "sender_name" },
                  ].map((btn) => (
                    <Button
                      key={btn.value}
                      variant="outline"
                      size="sm"
                      className="h-7 px-2.5 text-[10px] font-bold border-orange-200 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                      onClick={() => insertPlaceholder(btn.value)}
                    >
                      <UserPlus size={10} className="mr-1" /> {btn.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden relative">
                <LexicalComposer initialConfig={initialConfig}>
                  <LexicalToolbar />
                  <div className="relative">
                    <RichTextPlugin
                      contentEditable={
                        <ContentEditable className="lexical-content-editable prose prose-slate max-w-none" />
                      }
                      placeholder={
                        <div className="absolute top-6 left-6 text-slate-300 pointer-events-none text-sm">
                          Mulai menulis isi surat...
                        </div>
                      }
                      ErrorBoundary={LexicalErrorBoundary}
                    />
                    <HistoryPlugin />
                    <ListPlugin />
                    <OnChangePlugin onChange={handleEditorChange} />
                    <InsertPlaceholderPlugin trigger={placeholderTrigger} />
                  </div>
                </LexicalComposer>
              </div>
            </div>

            <Separator className="my-8" />

            {/* LIVE PREVIEW */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <Eye size={14} className="text-orange-600" />
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest text-black">
                  Live Preview
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-none p-10 shadow-sm min-h-[300px]">
                <div
                  className="content-box-render text-black"
                  dangerouslySetInnerHTML={{ __html: formData.html }}
                />
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
