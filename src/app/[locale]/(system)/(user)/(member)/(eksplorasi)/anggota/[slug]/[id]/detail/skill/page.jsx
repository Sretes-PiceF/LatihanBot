"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Cpu,
  CheckCircle2,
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

export default function SkillsDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { locale, slug, id } = params;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // State untuk manajemen skill
  const [editingIndex, setEditingIndex] = useState(null);
  const [skillInput, setSkillInput] = useState("");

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
    setSkillInput("");
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (index) => {
    setEditingIndex(index);
    setSkillInput(data.skills[index]);
    setIsDialogOpen(true);
  };

  const handleSaveSkill = async () => {
    if (!skillInput.trim()) return;
    setIsSaving(true);

    try {
      let updatedSkills = [...(data.skills || [])];

      if (editingIndex !== null) {
        updatedSkills[editingIndex] = skillInput.trim();
      } else {
        updatedSkills.push(skillInput.trim());
      }

      const updatedData = { ...data, skills: updatedSkills };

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
      console.error("Gagal menyimpan skill:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSkill = async (index) => {
    if (!confirm("Hapus skill ini?")) return;

    const updatedSkills = data.skills.filter((_, i) => i !== index);
    const updatedData = { ...data, skills: updatedSkills };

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
      console.error("Gagal menghapus skill:", error);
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
        {/* Skills List Card */}
        <Card className="border-none shadow-sm">
          <CardHeader className="border-b border-gray-50 dark:border-gray-800 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              <Cpu className="w-5 h-5 text-orange-600" />
              Technical Skills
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
            {data.skills && data.skills.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="p-4 group flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 dark:bg-orange-900/30 p-1.5 rounded-full">
                        <CheckCircle2 className="w-4 h-4 text-orange-600" />
                      </div>
                      <span className="font-bold text-gray-800 dark:text-gray-200">
                        {skill}
                      </span>
                    </div>

                    {isOwner && (
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenEdit(i)}
                          className="h-8 w-8 p-0 text-gray-500 hover:text-orange-600 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteSkill(i)}
                          className="h-8 w-8 p-0 text-gray-400 hover:text-red-600 rounded-full"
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
                <BadgeCheck className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Belum ada keahlian yang ditambahkan.</p>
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
              {editingIndex !== null ? "Edit Keahlian" : "Tambah Keahlian"}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2">
              <label className="text-sm font-bold">
                Nama Skill / Teknologi
              </label>
              <Input
                placeholder="Contoh: React.js, Python, Figma..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSaveSkill();
                }}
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
              onClick={handleSaveSkill}
              disabled={isSaving || !skillInput.trim()}
            >
              {isSaving ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
