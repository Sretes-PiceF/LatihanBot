"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Type,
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

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function EditBlogPage() {
  const { locale } = useLang();
  const router = useRouter();
  const params = useParams();
  const blogId = params.id; // Kita ambil ID dari URL

  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    category: "",
    status: "pending",
    image: "",
    content: "",
    tags: [],
  });
  const [currentTag, setCurrentTag] = useState("");

  // 1. Ambil Data Berdasarkan ID
  useEffect(() => {
    const session = localStorage.getItem("session_user");
    if (session) {
      setCurrentUser(JSON.parse(session));
    }

    const fetchBlogData = async () => {
      if (!blogId) return;

      try {
        setFetching(true);
        // FETCH MENGGUNAKAN ID, BUKAN SLUG
        const response = await fetch(`/${locale}/api/blog/${blogId}`);

        if (!response.ok) throw new Error("Data tidak ditemukan");

        const result = await response.json();
        const data = result.data || result;

        // Isi form dengan data yang ada
        setFormData({
          title: data.title || "",
          subtitle: data.subtitle || "",
          category: data.category || "",
          status: data.status || "pending",
          image: data.image || "",
          content: data.content || "",
          tags: data.tags || [],
        });
      } catch (error) {
        console.error("Error:", error);
        alert("Artikel tidak ditemukan di database (Pastikan ID benar)");
        router.push(`/${locale}/my-blogs`);
      } finally {
        setFetching(false);
      }
    };

    fetchBlogData();
  }, [locale, blogId, router]);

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

  const handlePreSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.image ||
      !formData.title ||
      !formData.content ||
      !formData.category
    ) {
      alert("Mohon lengkapi semua data utama");
      return;
    }
    setIsDialogOpen(true);
  };

  const handleFinalSubmit = async () => {
    if (!currentUser) return;

    setLoading(true);
    const payload = {
      ...formData,
      status: "pending", // Reset ke pending agar direview ulang admin setelah edit
      readTime: calculateReadTime(formData.content),
      updatedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(`/${locale}/api/blog/${blogId}`, {
        method: "PUT", // Gunakan PUT/PATCH untuk update
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        router.push(`/${locale}/my-blogs`);
      } else {
        alert("Gagal menyimpan perubahan");
      }
    } catch (error) {
      console.error("Error updating blog:", error);
    } finally {
      setLoading(false);
      setIsDialogOpen(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-2">
        <Loader2 className="animate-spin text-orange-500 w-10 h-10" />
        <p className="text-sm text-muted-foreground animate-pulse">
          Memuat data artikel...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 p-6">
      <form onSubmit={handlePreSubmit} className="max-w-3xl mx-auto space-y-2">
        {/* HEADER */}
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Edit Artikel</h1>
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
                        onClick={() => setFormData({ ...formData, image: "" })}
                      >
                        <X size={18} />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center aspect-[21/9] w-full border-2 border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl cursor-pointer hover:border-orange-400 transition-all"
                  >
                    <Upload className="w-8 h-8 text-orange-500" />
                    <p className="text-sm font-semibold mt-2">
                      Unggah Gambar Baru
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
                placeholder="Deskripsi singkat..."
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
              <Textarea
                placeholder="Isi konten..."
                className="min-h-[500px] leading-relaxed text-lg border-none px-0 focus-visible:ring-0 bg-transparent resize-none"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                required
              />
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
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-10 h-11 rounded-lg shadow-lg"
              >
                Ajukan Perubahan
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* DIALOG KONFIRMASI */}
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent className="max-w-[400px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="text-orange-500" /> Konfirmasi Edit
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 pt-2">
                <p className="text-sm text-muted-foreground">
                  Apakah Anda yakin ingin menyimpan perubahan pada artikel ini?
                </p>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-700 text-xs leading-relaxed">
                  <strong>Catatan:</strong> Status artikel akan kembali menjadi
                  <span className="font-bold"> "Pending"</span> untuk divalidasi
                  ulang oleh Admin.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleFinalSubmit}
              className="bg-orange-600 hover:bg-orange-700"
            >
              {loading ? "Mengajukan..." : "Ajukan Perubahan"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
