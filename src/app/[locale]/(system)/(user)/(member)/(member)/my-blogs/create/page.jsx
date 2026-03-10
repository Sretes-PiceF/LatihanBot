"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Type,
  Tag as TagIcon,
  X,
  Loader2,
  FileText,
  Upload,
  AlertCircle,
} from "lucide-react";

import { useLang } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

// Import Shadcn AlertDialog
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function CreateBlogPage() {
  const { locale } = useLang();
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false); // State untuk kontrol dialog

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    category: "",
    status: "pending", // Default diubah ke pending sesuai instruksi
    image: "",
    content: "",
    tags: [],
  });
  const [currentTag, setCurrentTag] = useState("");

  useEffect(() => {
    const session = localStorage.getItem("session_user");
    if (session) {
      try {
        setCurrentUser(JSON.parse(session));
      } catch (err) {
        console.error("Gagal mengambil session:", err);
      }
    }
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Ukuran gambar terlalu besar (Maks 2MB)");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, image: "" });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const calculateReadTime = (text) => {
    if (!text) return "0 min read";
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / 200);
    return `${time} min read`;
  };

  const handleAddTag = (e) => {
    if (e.key === "Enter" && currentTag.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(currentTag.trim())) {
        setFormData({
          ...formData,
          tags: [...formData.tags, currentTag.trim()],
        });
      }
      setCurrentTag("");
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  // Fungsi validasi sebelum memunculkan dialog
  const handlePreSubmit = (e) => {
    e.preventDefault();

    // Validasi Kelengkapan Dasar
    if (
      !formData.image ||
      !formData.title ||
      !formData.content ||
      !formData.category
    ) {
      alert("Mohon lengkapi semua data (Gambar, Judul, Kategori, dan Konten)");
      return;
    }

    // Validasi Minimal 500 Karakter
    if (formData.content.length < 500) {
      alert(
        `Konten terlalu pendek. Minimal 500 karakter, saat ini baru ${formData.content.length} karakter.`,
      );
      return;
    }

    setIsDialogOpen(true); // Buka dialog jika lengkap & memenuhi syarat
  };
  // Fungsi Final Submit (dipanggil dari dalam Dialog)
  const handleFinalSubmit = async () => {
    if (!currentUser) return alert("Anda harus login terlebih dahulu");

    setLoading(true);
    const payload = {
      ...formData,
      status: "pending", // Paksa status ke pending untuk review admin
      authorId: currentUser.id,
      date: new Date().toISOString(),
      readTime: calculateReadTime(formData.content),
      stats: { likes: 0, comments: 0 },
    };

    try {
      const response = await fetch(`/${locale}/api/blog`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        router.push(`/${locale}/blogs/my-blogs`);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 p-6">
      <form onSubmit={handlePreSubmit} className="max-w-3xl mx-auto space-y-2">
        {/* HEADER */}
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Tulis Artikel Baru
            </h1>
          </div>
        </div>

        <Card className="border-none shadow-none">
          <CardContent className="p-0 space-y-5">
            {/* 1. IMAGE UPLOAD */}
            <div className="space-y-2">
              <Label className="text-sm font-bold flex items-center gap-2">
                <ImageIcon size={16} className="text-orange-500" /> Gambar Utama
              </Label>
              <div className="group relative">
                {formData.image ? (
                  <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border-2 border-orange-100 dark:border-neutral-800">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Ganti
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={removeImage}
                      >
                        <X size={18} />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center aspect-[21/9] w-full border-2 border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl cursor-pointer hover:border-orange-400 hover:bg-orange-50/30 transition-all"
                  >
                    <Upload className="w-8 h-8 text-orange-500" />
                    <p className="text-sm font-semibold mt-2">
                      Pilih Gambar Sampul
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>
            </div>

            {/* 2. JUDUL */}
            <div className="space-y-2">
              <Input
                placeholder="Judul Artikel..."
                className="text-3xl font-bold h-16 border-x-0 border-t-0 border-b-2 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-500 transition-all bg-transparent"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            {/* 3. SUB JUDUL */}
            <div className="space-y-2">
              <Textarea
                placeholder="Tulis deskripsi singkat..."
                className="resize-none text-xl border-none px-0 focus-visible:ring-0 italic bg-transparent text-muted-foreground"
                rows={2}
                value={formData.subtitle}
                onChange={(e) =>
                  setFormData({ ...formData, subtitle: e.target.value })
                }
              />
            </div>

            {/* 4. KATEGORI & TAGS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-1 pb-0">
              <div className="space-y-3">
                <Label className="text-sm font-bold text-orange-500">
                  Kategori
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) =>
                    setFormData({ ...formData, category: v })
                  }
                >
                  <SelectTrigger className="w-full h-11 bg-gray-50/50">
                    <SelectValue placeholder="Pilih Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Personal">Personal</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-bold text-orange-500">
                  Tags
                </Label>
                <Input
                  placeholder="Tag lalu Enter..."
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="h-11 bg-gray-50/50"
                />
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="pl-3 pr-2 py-1.5 flex items-center gap-2 rounded-full"
                    >
                      {tag}
                      <button type="button" onClick={() => removeTag(tag)}>
                        <X size={12} />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. ISI KONTEN */}
            <div className="space-y-4 pt-6 border-t">
              <div className="flex justify-between items-center mb-2">
                <Label className="text-sm font-bold text-orange-500">
                  Isi Konten
                </Label>
                <span
                  className={`text-xs font-medium ${formData.content.length < 500 ? "text-red-500" : "text-green-600"}`}
                >
                  {formData.content.length} / 500 Karakter Minimal
                </span>
              </div>

              <Textarea
                placeholder="Mulai menulis konten di sini..."
                className="min-h-[500px] leading-relaxed text-lg border-none px-0 focus-visible:ring-0 bg-transparent resize-none"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                required
              />

              {/* Pesan Error Visual Jika Kurang dari 500 */}
              {formData.content.length > 0 && formData.content.length < 500 && (
                <p className="text-xs text-red-400 italic">
                  * Butuh {500 - formData.content.length} karakter lagi untuk
                  dapat diterbitkan.
                </p>
              )}
            </div>

            {/* 6. BUTTON AKSI */}
            <div className="flex items-center justify-end gap-4 pt-10 border-t pb-20">
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.back()}
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="bg-[#F04E30] hover:bg-[#d63d22] text-white font-bold px-10 h-11 rounded-lg shadow-lg"
                disabled={loading}
              >
                Terbitkan
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* DIALOG KONFIRMASI (Shadcn UI) */}
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent className="max-w-[400px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="text-orange-500" /> Cek Kembali Artikel
            </AlertDialogTitle>

            {/* TAMBAHKAN asChild DI SINI */}
            <AlertDialogDescription asChild>
              <div className="space-y-3 pt-2">
                <p className="text-sm text-muted-foreground">
                  Pastikan judul, gambar, dan isi konten sudah lengkap dan
                  benar.
                </p>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-700 text-xs leading-relaxed">
                  <strong>Catatan:</strong> Artikel Anda akan masuk ke status
                  <span className="font-bold"> "Pending"</span> untuk ditinjau
                  oleh Admin. Akan otomatis dipublikasikan jika sudah disetujui.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={loading}>
              Periksa Lagi
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleFinalSubmit}
              disabled={loading}
              className="bg-[#F04E30] hover:bg-[#d63d22]"
            >
              {loading ? "Mengirim..." : "Ya, Terbitkan"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
