"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  GraduationCap,
  ArrowLeft,
  Plus,
  Pencil,
  Calendar,
  School,
  BookOpen,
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

export default function EducationDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { locale, slug, id } = params;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // State untuk membedakan Edit atau Tambah
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    school: "",
    degree: "",
    year: "",
    details: "",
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

  // Fungsi untuk membuka modal tambah
  const handleOpenAdd = () => {
    setEditingIndex(null);
    setFormData({
      school: "",
      degree: "",
      year: "",
      details: "",
    });
    setIsDialogOpen(true);
  };

  // Fungsi untuk membuka modal edit
  const handleOpenEdit = (index) => {
    setEditingIndex(index);
    setFormData(data.education[index]);
    setIsDialogOpen(true);
  };

  const handleSaveEducation = async () => {
    setIsSaving(true);
    try {
      let updatedEducation = [...(data.education || [])];

      if (editingIndex !== null) {
        // Logika Update
        updatedEducation[editingIndex] = formData;
      } else {
        // Logika Tambah Baru
        updatedEducation.push(formData);
      }

      const updatedData = { ...data, education: updatedEducation };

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
      console.error("Gagal menyimpan:", error);
    } finally {
      setIsSaving(false);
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
        {/* Education List Card (Desain sama dengan Experience) */}
        <Card className="border-none shadow-sm">
          <CardHeader className="border-b border-gray-50 dark:border-gray-800 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              <GraduationCap className="w-5 h-5 text-orange-600" />
              Education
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
            {data.education && data.education.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.education.map((edu, i) => (
                  <div
                    key={i}
                    className="p-6 group relative hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                  >
                    {/* Tombol Edit per item */}
                    {isOwner && (
                      <button
                        onClick={() => handleOpenEdit(i)}
                        className="absolute top-6 right-6 p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}

                    <div className="flex justify-between items-start mb-2 pr-8">
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                          {edu.school}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-orange-600">
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4 text-gray-400" />
                            {edu.degree}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md mb-3">
                      <Calendar className="w-3 h-3" />
                      {edu.year}
                    </div>

                    {edu.details && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center text-gray-500">
                <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Belum ada riwayat pendidikan yang ditambahkan.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Reusable Dialog (Tambah & Edit) */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingIndex !== null ? "Edit Pendidikan" : "Tambah Pendidikan"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-bold">
                Nama Sekolah / Universitas
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 outline-none"
                placeholder="Contoh: Universitas Indonesia"
                value={formData.school}
                onChange={(e) =>
                  setFormData({ ...formData, school: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Gelar / Jurusan</label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 outline-none"
                placeholder="Contoh: S1 Teknik Informatika"
                value={formData.degree}
                onChange={(e) =>
                  setFormData({ ...formData, degree: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Tahun / Periode</label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 outline-none"
                placeholder="Contoh: 2019 - 2023"
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">
                Detail Tambahan (Opsional)
              </label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 outline-none"
                placeholder="IPK, Organisasi, atau Pencapaian..."
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex justify-between gap-3">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Hapus
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6"
              onClick={handleSaveEducation}
              disabled={isSaving || !formData.school || !formData.degree}
            >
              {isSaving ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
