"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  ExternalLink,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Globe,
  Link as LinkIcon,
  Layers,
  Code2,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function PortfolioDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { locale, slug, id } = params;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // State untuk form
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    link: "",
    desc: "",
    tools: "", // Akan diconvert ke array saat simpan
  });

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("session_user"));
    if (session && String(session.id) === String(id)) {
      setIsOwner(true);
    }

    const fetchData = async () => {
      try {
        const res = await fetch(`/${locale}/api/users/${id}`);
        const result = await res.json();
        if (result.status === "success") {
          setData(result.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleOpenAdd = () => {
    setEditingIndex(null);
    setFormData({ title: "", link: "", desc: "", tools: "" });
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (index) => {
    const item = data.portfolio[index];
    setEditingIndex(index);
    setFormData({
      ...item,
      // Jika tools adalah array, gabungkan jadi string untuk input
      tools: Array.isArray(item.tools)
        ? item.tools.join(", ")
        : item.tools || "",
    });
    setIsDialogOpen(true);
  };

  const handleSavePortfolio = async () => {
    if (!formData.title) return;
    setIsSaving(true);

    try {
      let updatedPortfolio = [...(data.portfolio || [])];

      // Convert string tools ke array
      const toolsArray =
        typeof formData.tools === "string"
          ? formData.tools
              .split(",")
              .map((t) => t.trim())
              .filter((t) => t !== "")
          : formData.tools;

      const payload = { ...formData, tools: toolsArray };

      if (editingIndex !== null) {
        updatedPortfolio[editingIndex] = payload;
      } else {
        updatedPortfolio.push(payload);
      }

      const updatedData = { ...data, portfolio: updatedPortfolio };

      const res = await fetch(`/${locale}/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      if (res.ok) {
        setData(updatedData);
        setIsDialogOpen(false);
      }
    } catch (error) {
      console.error("Gagal menyimpan portfolio:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePortfolio = async (index) => {
    if (!confirm("Hapus proyek ini dari portfolio Anda?")) return;

    const updatedPortfolio = data.portfolio.filter((_, i) => i !== index);
    const updatedData = { ...data, portfolio: updatedPortfolio };

    try {
      const res = await fetch(`/${locale}/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      if (res.ok) {
        setData(updatedData);
      }
    } catch (error) {
      console.error("Gagal menghapus portfolio:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!data)
    return <div className="p-10 text-center">User tidak ditemukan</div>;

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Portfolio List Card */}
        <Card className="border-none shadow-sm">
          <CardHeader className="border-b border-gray-50 dark:border-gray-800 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              <ExternalLink className="w-5 h-5 text-orange-600" />
              Portfolio / Projects
            </CardTitle>
            {isOwner && (
              <Button
                onClick={handleOpenAdd}
                size="sm"
                className="bg-orange-600 hover:bg-orange-700 text-white rounded-full h-8 w-8 p-0"
              >
                <Plus className="w-5 h-5" />
              </Button>
            )}
          </CardHeader>
          <CardContent className="p-0">
            {data.portfolio && data.portfolio.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.portfolio.map((proj, i) => (
                  <div
                    key={i}
                    className="p-6 group relative hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                  >
                    {/* Tombol Aksi */}
                    {isOwner && (
                      <div className="absolute top-6 right-6 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenEdit(i)}
                          className="h-8 w-8 p-0 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeletePortfolio(i)}
                          className="h-8 w-8 p-0 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}

                    <div className="pr-12">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors">
                          {proj.title}
                        </h3>
                        {proj.link && (
                          <Link href={proj.link} target="_blank" prefetch={false}>
                            <LinkIcon className="w-4 h-4 text-gray-400 hover:text-blue-500 transition-colors" />
                          </Link>
                        )}
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic mb-4">
                        {proj.desc}
                      </p>

                      {proj.tools && proj.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {proj.tools.map((tool, j) => (
                            <Badge
                              key={j}
                              variant="secondary"
                              className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium hover:bg-orange-50 hover:text-orange-600 transition-colors border-none"
                            >
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center text-gray-500">
                <Layers className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Belum ada proyek portfolio yang ditambahkan.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Dialog Form */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingIndex !== null ? "Edit Proyek" : "Tambah Proyek"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-bold">Nama Proyek</label>
              <Input
                placeholder="Contoh: E-Commerce Mobile App"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="focus:ring-orange-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">
                Link Proyek (Opsional)
              </label>
              <Input
                placeholder="https://github.com/... atau https://behance.net/..."
                value={formData.link}
                onChange={(e) =>
                  setFormData({ ...formData, link: e.target.value })
                }
                className="focus:ring-orange-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Deskripsi Proyek</label>
              <Textarea
                placeholder="Jelaskan tentang apa proyek ini dan peran Anda..."
                value={formData.desc}
                onChange={(e) =>
                  setFormData({ ...formData, desc: e.target.value })
                }
                className="focus:ring-orange-600 min-h-[100px] resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">
                Tools / Teknologi (Pisahkan dengan koma)
              </label>
              <Input
                placeholder="Contoh: React, Tailwind, Figma, Node.js"
                value={formData.tools}
                onChange={(e) =>
                  setFormData({ ...formData, tools: e.target.value })
                }
                className="focus:ring-orange-600"
              />
            </div>
          </div>
          <div className="flex justify-between gap-3">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Hapus
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6"
              onClick={handleSavePortfolio}
              disabled={isSaving || !formData.title}
            >
              {isSaving ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
