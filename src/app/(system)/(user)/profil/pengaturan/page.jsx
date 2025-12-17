"use client";

import React, { useState, useRef } from "react";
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
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff
} from "lucide-react";
import { Button } from "@/components/ui/button"; // Asumsi shadcn components
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch"; // Asumsi shadcn switch
import { Separator } from "@/components/ui/separator";

// --- DUMMY STATE ---
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // State untuk Preview Gambar
  const [avatarPreview, setAvatarPreview] = useState("https://github.com/shadcn.png");
  const fileInputRef = useRef(null);

  // Handle Ganti Foto
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Simulasi Save
  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Di sini logika API update profile
      alert("Perubahan berhasil disimpan!");
    }, 1500);
  };

  // --- MENU NAVIGASI ---
  const menuItems = [
    { id: "general", label: "Profil Umum", icon: User, desc: "Foto, Nama, Bio" },
    { id: "account", label: "Akun & Keamanan", icon: Lock, desc: "Email, Password" },
    { id: "notifications", label: "Notifikasi", icon: Bell, desc: "Email & Push" },
  ];

  return (
    <div className="min-h-screen font-sans p-4 md:p-8 animate-in fade-in duration-500">
      
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* HEADER */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Pengaturan Akun</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Kelola informasi profil dan preferensi akun Anda.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          
          {/* SIDEBAR NAVIGATION */}
          <div className="lg:col-span-3 space-y-2">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left group
                    ${activeTab === item.id 
                      ? "bg-orange-50 dark:bg-orange-900/20 text-[#F04E30]" 
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                    }
                  `}
                >
                  <div className={`p-2 rounded-lg transition-colors ${activeTab === item.id ? "bg-white dark:bg-gray-900 shadow-sm" : "bg-gray-100 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-gray-700"}`}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold">{item.label}</span>
                    <span className="block text-[10px] opacity-70 font-medium">{item.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* CONTENT AREA */}
          <div className="lg:col-span-9">
            
            {/* --- TAB: GENERAL PROFILE --- */}
            {activeTab === "general" && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Informasi Publik</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Informasi ini akan ditampilkan di halaman profil publik Anda.</p>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  
                  {/* UPLOAD FOTO (PP) */}
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
                      <Avatar className="w-28 h-28 border-4 border-gray-50 dark:border-gray-800 shadow-md">
                        <AvatarImage src={avatarPreview} className="object-cover" />
                        <AvatarFallback>AD</AvatarFallback>
                      </Avatar>
                      {/* Overlay Hover */}
                      <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Camera className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-0 right-0 bg-[#F04E30] text-white p-1.5 rounded-full border-2 border-white dark:border-gray-900">
                         <Upload className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">Foto Profil</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Disarankan menggunakan gambar berukuran 400x400px. Format: JPG, PNG, atau GIF. Max 2MB.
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
                          onClick={() => fileInputRef.current.click()}
                          className="h-9 text-xs border-gray-200 dark:border-gray-700 hover:text-[#F04E30] hover:bg-orange-50 dark:hover:bg-orange-900/10"
                        >
                          Ganti Foto
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setAvatarPreview("")}
                          className="h-9 text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10"
                        >
                          Hapus
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-gray-100 dark:bg-gray-800" />

                  {/* FORM INPUTS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nama Depan</Label>
                      <Input id="firstName" defaultValue="Ahmad" className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nama Belakang</Label>
                      <Input id="lastName" defaultValue="Dhani" className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                    </div>
                    
                    <div className="col-span-full space-y-2">
                      <Label htmlFor="headline">Headline / Posisi</Label>
                      <Input id="headline" defaultValue="Fullstack Developer" placeholder="Contoh: UI/UX Designer at Tokopedia" className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                    </div>

                    <div className="col-span-full space-y-2">
                      <Label htmlFor="bio">Bio Singkat</Label>
                      <Textarea 
                        id="bio" 
                        rows={4} 
                        placeholder="Ceritakan sedikit tentang diri Anda, keahlian, dan minat karir..." 
                        className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30] resize-none"
                        defaultValue="Saya adalah pengembang web antusias yang suka membangun aplikasi modern dengan teknologi terbaru."
                      />
                      <p className="text-[10px] text-gray-400 text-right">0 / 500 karakter</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Lokasi (Kota)</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input id="location" defaultValue="Jakarta Selatan" className="pl-9 bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="website">Website / Portfolio</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input id="website" defaultValue="https://ahmad.dev" className="pl-9 bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* FOOTER ACTION */}
                <div className="p-6 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
                   <Button variant="ghost" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Batal</Button>
                   <Button onClick={handleSave} disabled={isLoading} className="bg-[#F04E30] hover:bg-[#d64225] text-white min-w-[140px]">
                      {isLoading ? (
                        <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> Menyimpan...</span>
                      ) : (
                        <span className="flex items-center gap-2"><Save className="w-4 h-4"/> Simpan Perubahan</span>
                      )}
                   </Button>
                </div>
              </div>
            )}

            {/* --- TAB: ACCOUNT & SECURITY --- */}
            {activeTab === "account" && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Akun & Keamanan</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Kelola detail login dan keamanan akun Anda.</p>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  
                  {/* EMAIL & PHONE */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Alamat Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input id="email" defaultValue="ahmad.dhani@example.com" className="pl-9 bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor Telepon</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input id="phone" defaultValue="+62 812 3456 7890" className="pl-9 bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-gray-100 dark:bg-gray-800" />

                  {/* CHANGE PASSWORD */}
                  <div className="space-y-4">
                     <h3 className="font-bold text-gray-900 dark:text-white text-sm">Ubah Password</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <Label htmlFor="currentPass">Password Saat Ini</Label>
                           <Input id="currentPass" type="password" className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                        </div>
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <Label htmlFor="newPass">Password Baru</Label>
                           <div className="relative">
                             <Input id="newPass" type={showPassword ? "text" : "password"} className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30] pr-10" />
                             <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
                                {showPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                             </button>
                           </div>
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="confirmPass">Konfirmasi Password</Label>
                           <Input id="confirmPass" type="password" className="bg-gray-50 dark:bg-gray-950 focus-visible:ring-[#F04E30]" />
                        </div>
                     </div>
                  </div>

                  {/* DANGER ZONE */}
                  <div className="mt-8 p-4 rounded-xl border border-red-100 bg-red-50 dark:bg-red-900/10 dark:border-red-900/30">
                     <div className="flex items-start justify-between">
                        <div>
                           <h4 className="text-red-600 dark:text-red-400 font-bold text-sm flex items-center gap-2">
                              <AlertCircle className="w-4 h-4"/> Hapus Akun
                           </h4>
                           <p className="text-xs text-red-500/80 dark:text-red-400/70 mt-1 max-w-md">
                              Tindakan ini bersifat permanen. Semua data lamaran, riwayat, dan profil Anda akan dihapus dan tidak dapat dipulihkan.
                           </p>
                        </div>
                        <Button variant="destructive" size="sm" className="bg-red-600 hover:bg-red-700 text-white text-xs">
                           Hapus Akun Saya
                        </Button>
                     </div>
                  </div>

                </div>
                 {/* FOOTER ACTION */}
                 <div className="p-6 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
                   <Button variant="ghost" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Batal</Button>
                   <Button onClick={handleSave} disabled={isLoading} className="bg-[#F04E30] hover:bg-[#d64225] text-white min-w-[140px]">
                      {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
                   </Button>
                </div>
              </div>
            )}

             {/* --- TAB: NOTIFICATIONS --- */}
             {activeTab === "notifications" && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Preferensi Notifikasi</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Atur bagaimana kami menghubungi Anda.</p>
                </div>
                
                <div className="p-6 md:p-8 space-y-6">
                   {[
                     { title: "Status Lamaran", desc: "Beritahu saya ketika ada update status lamaran (Diterima/Ditolak)." },
                     { title: "Chat & Pesan", desc: "Notifikasi ketika ada pesan masuk dari HR atau Mentor." },
                     { title: "Lowongan Rekomendasi", desc: "Kirim email rekomendasi lowongan yang sesuai minat saya." },
                     { title: "Newsletter Berita", desc: "Info event, webinar, dan tips karir mingguan." }
                   ].map((notif, idx) => (
                     <div key={idx} className="flex items-center justify-between py-2">
                        <div className="pr-4">
                           <h4 className="text-sm font-bold text-gray-900 dark:text-white">{notif.title}</h4>
                           <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{notif.desc}</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-[#F04E30]" defaultChecked={idx < 2} />
                     </div>
                   ))}
                </div>
                <div className="p-6 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                   <Button onClick={handleSave} className="bg-[#F04E30] hover:bg-[#d64225] text-white">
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