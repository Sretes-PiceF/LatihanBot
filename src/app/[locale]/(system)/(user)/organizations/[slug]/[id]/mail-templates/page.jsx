"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Settings2,
  Trash2,
  Edit3,
  Eye,
  FileText,
  Lock,
  User,
  X,
  Code,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLang } from "@/components/LanguageProvider";

export default function TemplateManager() {
  const [templates, setTemplates] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    html: "",
    created_by: 1, // ID User saat ini
  });

  const { locale } = useLang();

  // 1. Fetch Templates
  const fetchTemplates = () => {
    fetch(`/${locale}/api/templates`)
      .then((res) => res.json())
      .then((data) => setTemplates(data));
  };

  useEffect(() => {
    fetchTemplates();
  }, [locale]);

  // 2. Handle Search
  const filteredTemplates = useMemo(() => {
    return templates.filter(
      (t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.subject.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [templates, searchQuery]);

  // 3. Handle CRUD Actions
  const handleSave = async () => {
    const method = selectedTemplate ? "PUT" : "POST";
    const url = selectedTemplate
      ? `/${locale}/api/templates/${selectedTemplate.id}`
      : `/${locale}/api/templates`;

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        fetchTemplates();
        closeDialog();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus template ini?")) return;
    try {
      const res = await fetch(`/${locale}/api/templates/${id}`, {
        method: "DELETE",
      });
      if (res.ok) fetchTemplates();
    } catch (err) {
      console.error(err);
    }
  };

  const openEdit = (template) => {
    setSelectedTemplate(template);
    setFormData({
      name: template.name,
      subject: template.subject,
      html: template.html,
      created_by: template.created_by,
    });
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedTemplate(null);
    setFormData({ name: "", subject: "", html: "", created_by: 1 });
  };

  return (
    <div className="p-8 bg-[#f6f8fc] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Template Persuratan
            </h1>
            <p className="text-slate-500 text-sm">
              Kelola template surat untuk pengajuan dan konfirmasi magang.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <Input
                placeholder="Cari template..."
                className="pl-10 w-[250px] bg-slate-50 border-none h-11"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="h-11 rounded-xl bg-blue-600 hover:bg-blue-700 gap-2 px-6 shadow-md shadow-blue-100">
                  <Plus size={18} /> Buat Template
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {selectedTemplate ? (
                      <Edit3 size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                    {selectedTemplate
                      ? "Ubah Template"
                      : "Tambah Template Baru"}
                  </DialogTitle>
                </DialogHeader>

                <div className="grid gap-6 py-4">
                  <div className="grid gap-2">
                    <Label>Nama Template</Label>
                    <Input
                      placeholder="Contoh: Surat Balasan Magang"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Subjek Email</Label>
                    <Input
                      placeholder="Gunakan {{university_name}} untuk variabel"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label className="flex items-center gap-2">
                        <Code size={14} /> HTML Content
                      </Label>
                      <Textarea
                        placeholder="Masukkan kode HTML surat..."
                        className="min-h-[300px] font-mono text-sm leading-relaxed"
                        value={formData.html}
                        onChange={(e) =>
                          setFormData({ ...formData, html: e.target.value })
                        }
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label className="flex items-center gap-2">
                        <Eye size={14} /> Live Preview
                      </Label>
                      <div
                        className="border rounded-md p-4 bg-white overflow-auto h-[300px] prose prose-sm max-w-none shadow-inner"
                        dangerouslySetInnerHTML={{
                          __html:
                            formData.html ||
                            "<p class='text-slate-300 italic'>Pratinjau akan muncul di sini...</p>",
                        }}
                      />
                      <p className="text-[10px] text-slate-400 mt-2 bg-slate-100 p-2 rounded">
                        Info: Gunakan kurung kurawal ganda{" "}
                        <b>{"{{ field_name }}"}</b> untuk membuat kolom dinamis
                        yang dapat diisi otomatis.
                      </p>
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="ghost" onClick={closeDialog}>
                    Batal
                  </Button>
                  <Button className="bg-blue-600" onClick={handleSave}>
                    Simpan Template
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="w-[300px]">Nama Template</TableHead>
                <TableHead>Subjek Default</TableHead>
                <TableHead>Dibuat Oleh</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTemplates.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-32 text-center text-slate-400 italic"
                  >
                    Template tidak ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredTemplates.map((template) => {
                  const isSystem = template.created_by === null;

                  return (
                    <TableRow
                      key={template.id}
                      className="group hover:bg-slate-50/50 transition-colors"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                            <FileText size={18} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-700">
                              {template.name}
                            </p>
                            <p className="text-[11px] text-slate-400 font-mono">
                              ID: {template.id}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[300px] truncate text-slate-600 italic">
                        {template.subject}
                      </TableCell>
                      <TableCell>
                        {isSystem ? (
                          <Badge
                            variant="secondary"
                            className="gap-1.5 font-medium bg-slate-100 text-slate-600 border-none"
                          >
                            <Lock size={12} /> Sistem
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="gap-1.5 font-medium border-blue-100 text-blue-600"
                          >
                            <User size={12} /> Kustom
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-blue-600"
                            onClick={() => openEdit(template)}
                          >
                            <Eye size={16} />
                          </Button>

                          {/* JIKA SISTEM, DISABLE EDIT/DELETE */}
                          {!isSystem && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-slate-400 hover:text-amber-600"
                                onClick={() => openEdit(template)}
                              >
                                <Edit3 size={16} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-slate-400 hover:text-red-600"
                                onClick={() => handleDelete(template.id)}
                              >
                                <Trash2 size={16} />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
