"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Lock,
  Bell,
  Camera,
  Mail,
  Smartphone,
  MapPin,
  Globe,
  Upload,
  Trash2,
  Save,
  AlertCircle,
  Eye,
  EyeOff,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useLang } from "@/components/LanguageProvider";

export default function SettingsPage() {
  const router = useRouter();
  const { locale } = useLang();
  const [activeTab, setActiveTab] = useState("general");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // LOGIKA DARK MODE
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Cek preferensi saat load pertama kali
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = (checked) => {
    setIsDarkMode(checked);
    if (checked) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // State Utama Data User
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    role_display: "",
    about: "",
    city: "",
    website: "",
    avatar: "",
    phone: "",
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchUserData = async () => {
      setIsLoading(true);
      try {
        const sessionString = localStorage.getItem("session_user");
        if (!sessionString) {
          router.push("/login");
          return;
        }

        const session = JSON.parse(sessionString);
        const userId = session.id;

        const res = await fetch(`/${locale}/api/users/${userId}`);
        const result = await res.json();

        if (result.status === "success") {
          setFormData({
            ...result.data,
            role_display: result.data.role_display || "",
            about: result.data.about || "",
            city: result.data.city || "",
            website: result.data.website || "",
            phone: result.data.phone || "",
          });
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch(`/${locale}/api/users/${formData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const session = JSON.parse(
          localStorage.getItem("session_user") || "{}"
        );
        localStorage.setItem(
          "session_user",
          JSON.stringify({
            ...session,
            name: formData.name,
            avatar: formData.avatar,
          })
        );
        alert("Perubahan berhasil disimpan!");
      } else {
        alert("Gagal memperbarui profil.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Terjadi kesalahan server.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] dark:bg-[#09090b]">
        <div className="w-10 h-10 border-4 border-[#F04E30] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const menuItems = [
    {
      id: "general",
      label: "Profil Umum",
      icon: User,
      desc: "Foto, Nama, Bio",
    },
    {
      id: "account",
      label: "Akun & Keamanan",
      icon: Lock,
      desc: "Email, Password",
    },
    {
      id: "notifications",
      label: "Notifikasi",
      icon: Bell,
      desc: "Email & Push",
    },
  ];

  return (
    <div className="min-h-screen font-sans md:p-8 bg-white dark:bg-[#09090b] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* HEADER */}
        <div className="flex justify-between items-center px-4 md:px-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Pengaturan Akun</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
              Kelola informasi profil dan preferensi akun Anda.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {/* SIDEBAR NAVIGATION */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left group
                    ${
                      activeTab === item.id
                        ? "bg-orange-50 dark:bg-orange-900/30 text-[#F04E30]"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }
                  `}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      activeTab === item.id
                        ? "bg-white dark:bg-gray-800 shadow-sm"
                        : "bg-gray-100 dark:bg-gray-800"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold">
                      {item.label}
                    </span>
                    <span className="block text-[10px] opacity-70 font-medium">
                      {item.desc}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* DARK MODE TOGGLE SIDEBAR */}
          </div>

          {/* CONTENT AREA */}
          <div className="lg:col-span-9">
            {/* --- TAB: GENERAL PROFILE --- */}
            {activeTab === "general" && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold">Informasi Publik</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Informasi ini akan ditampilkan di halaman profil publik
                    Anda.
                  </p>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  {/* UPLOAD FOTO */}
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div
                      className="relative group cursor-pointer"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Avatar className="w-28 h-28 border-4 border-gray-50 dark:border-gray-800 shadow-md">
                        <AvatarImage
                          src={formData.avatar}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-orange-100 dark:bg-gray-800 text-[#F04E30] font-bold text-xl">
                          {formData.name?.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-0 right-0 bg-[#F04E30] text-white p-1.5 rounded-full border-2 border-white dark:border-gray-900">
                        <Upload className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="font-bold text-sm">Foto Profil</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Disarankan gambar 400x400px. Max 2MB.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <input
                          type="file"
                          ref={fileInputRef}
                          className="hidden"
                          accept="image/*"
                          onChange={handleImageChange}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                          className="h-9 text-xs dark:border-gray-700"
                        >
                          Ganti Foto
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setFormData({ ...formData, avatar: "" })
                          }
                          className="h-9 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                        >
                          Hapus
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Separator className="dark:bg-gray-800" />

                  {/* FORM INPUTS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-full space-y-2">
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-gray-50 dark:bg-gray-800 dark:border-gray-700 focus-visible:ring-[#F04E30]"
                      />
                    </div>

                    <div className="col-span-full space-y-2">
                      <Label htmlFor="role_display">Posisi</Label>
                      <Input
                        id="role_display"
                        value={formData.role_display}
                        onChange={handleChange}
                        className="bg-gray-50 dark:bg-gray-800 dark:border-gray-700 focus-visible:ring-[#F04E30]"
                      />
                    </div>

                    <div className="col-span-full space-y-2">
                      <Label htmlFor="about">Bio Singkat</Label>
                      <Textarea
                        id="about"
                        rows={4}
                        value={formData.about}
                        onChange={handleChange}
                        className="bg-gray-50 dark:bg-gray-800 dark:border-gray-700 focus-visible:ring-[#F04E30] resize-none"
                      />
                      <p className="text-[10px] text-gray-400 text-right">
                        {formData.about.length} / 500 karakter
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">Lokasi (Kota)</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="pl-9 bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website">Website / Portfolio</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          id="website"
                          value={formData.website}
                          onChange={handleChange}
                          className="pl-9 bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
                  <Button
                    variant="ghost"
                    className="text-gray-500"
                    onClick={() => window.location.reload()}
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-[#F04E30] hover:bg-[#d64225] text-white min-w-[140px]"
                  >
                    {isSaving ? (
                      "Menyimpan..."
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" /> Simpan Perubahan
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* --- TAB: ACCOUNT & SECURITY --- */}
            {activeTab === "account" && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold">Akun & Keamanan</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Kelola login dan keamanan akun Anda.
                  </p>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Alamat Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          value={formData.email}
                          disabled
                          className="pl-9 bg-gray-100 dark:bg-gray-800 dark:border-gray-700 cursor-not-allowed"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor Telepon</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="pl-9 bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator className="dark:bg-gray-800" />

                  <div className="space-y-4">
                    <h3 className="font-bold text-sm">Ubah Password</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2 col-span-full">
                        <Label htmlFor="newPass">Password Baru</Label>
                        <div className="relative">
                          <Input
                            id="newPass"
                            type={showPassword ? "text" : "password"}
                            className="bg-gray-50 dark:bg-gray-800 dark:border-gray-700 pr-10"
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2.5 text-gray-400"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-4 rounded-xl border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-red-600 dark:text-red-400 font-bold text-sm flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" /> Hapus Akun
                        </h4>
                        <p className="text-xs text-red-500 dark:text-red-400/70 mt-1 max-w-md">
                          Tindakan ini permanen. Semua data akan dihapus secara
                          sistem.
                        </p>
                      </div>
                      <Button variant="destructive" size="sm">
                        Hapus Akun
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                  <Button
                    onClick={handleSave}
                    className="bg-[#F04E30] hover:bg-[#d64225] text-white"
                  >
                    Simpan Perubahan
                  </Button>
                </div>
              </div>
            )}

            {/* --- TAB: NOTIFICATIONS --- */}
            {activeTab === "notifications" && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold">Preferensi Notifikasi</h2>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  {[
                    {
                      title: "Status Pengajuan",
                      desc: "Beritahu saya ketika ada update status pengajuan.",
                    },
                    {
                      title: "Chat & Pesan",
                      desc: "Notifikasi ketika ada pesan masuk.",
                    },
                    {
                      title: "Newsletter",
                      desc: "Info event dan tips karir mingguan.",
                    },
                  ].map((notif, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2"
                    >
                      <div className="pr-4">
                        <h4 className="text-sm font-bold">{notif.title}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {notif.desc}
                        </p>
                      </div>
                      <Switch
                        className="data-[state=checked]:bg-[#F04E30]"
                        defaultChecked
                      />
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                  <Button
                    onClick={handleSave}
                    className="bg-[#F04E30] text-white"
                  >
                    Simpan Pengaturan
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
