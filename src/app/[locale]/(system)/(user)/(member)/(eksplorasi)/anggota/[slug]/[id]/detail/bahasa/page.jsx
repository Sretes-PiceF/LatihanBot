"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Globe,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Languages,
  BadgeCheck,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LanguagesDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { locale, slug, id } = params;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // State untuk manajemen form
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    level: "",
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
    setFormData({ name: "", level: "" });
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (index) => {
    setEditingIndex(index);
    setFormData(data.languages[index]);
    setIsDialogOpen(true);
  };

  const handleSaveLanguage = async () => {
    if (!formData.name || !formData.level) return;
    setIsSaving(true);

    try {
      let updatedLanguages = [...(data.languages || [])];

      if (editingIndex !== null) {
        updatedLanguages[editingIndex] = formData;
      } else {
        updatedLanguages.push(formData);
      }

      const updatedData = { ...data, languages: updatedLanguages };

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
      console.error("Gagal menyimpan bahasa:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteLanguage = async (index) => {
    if (!confirm("Hapus data bahasa ini?")) return;

    const updatedLanguages = data.languages.filter((_, i) => i !== index);
    const updatedData = { ...data, languages: updatedLanguages };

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
      console.error("Gagal menghapus bahasa:", error);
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
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Languages List Card */}
        <Card className="border-none shadow-sm">
          <CardHeader className="border-b border-gray-50 dark:border-gray-800 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              <Globe className="w-5 h-5 text-orange-600" />
              Languages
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
            {data.languages && data.languages.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.languages.map((lang, i) => (
                  <div
                    key={i}
                    className="p-6 group relative flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-orange-50 dark:bg-orange-950 p-2.5 rounded-xl">
                        <Languages className="w-5 h-5 text-orange-600" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 dark:text-white">
                          {lang.name}
                        </span>
                        <span className="text-sm text-gray-500 font-medium">
                          {lang.level}
                        </span>
                      </div>
                    </div>

                    {isOwner && (
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenEdit(i)}
                          className="h-9 w-9 p-0 text-gray-500 hover:text-orange-600 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteLanguage(i)}
                          className="h-9 w-9 p-0 text-gray-400 hover:text-red-600 rounded-full"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center text-gray-500">
                <Globe className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Belum ada informasi bahasa yang ditambahkan.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Dialog Form */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>
              {editingIndex !== null ? "Edit Bahasa" : "Tambah Bahasa"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-bold">Nama Bahasa</label>
              <Input
                placeholder="Contoh: Indonesia, Inggris, Jepang..."
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="focus:ring-orange-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">
                Tingkat Kemahiran (Level)
              </label>
              <Select
                value={formData.level}
                onValueChange={(val) =>
                  setFormData({ ...formData, level: val })
                }
              >
                <SelectTrigger className="focus:ring-orange-600">
                  <SelectValue placeholder="Pilih tingkat kemahiran" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Native or Bilingual Proficiency">
                    Native or Bilingual Proficiency
                  </SelectItem>
                  <SelectItem value="Full Professional Proficiency">
                    Full Professional Proficiency
                  </SelectItem>
                  <SelectItem value="Professional Working Proficiency">
                    Professional Working Proficiency
                  </SelectItem>
                  <SelectItem value="Limited Working Proficiency">
                    Limited Working Proficiency
                  </SelectItem>
                  <SelectItem value="Elementary Proficiency">
                    Elementary Proficiency
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Hapus
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6"
              onClick={handleSaveLanguage}
              disabled={isSaving || !formData.name || !formData.level}
            >
              {isSaving ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
