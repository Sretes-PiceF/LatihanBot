"use client";

import { useEffect, useState, useRef } from "react"; // Tambah useRef
import { useRouter } from "next/navigation";
import {
  Briefcase,
  MapPin,
  Mail,
  Pencil,
  Plus,
  Trash2,
  X,
  Camera,
  CheckCircle2,
  Loader2,
  Edit, // Tambah Loader2 untuk indikator save
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLang } from "@/components/LanguageProvider";

export default function ProfileEditPage() {
  const router = useRouter();
  const { locale } = useLang();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Ref untuk input file
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  const [tempExp, setTempExp] = useState({
    title: "",
    organization: "",
    period: "",
    desc: "",
  });
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        const sessionString = localStorage.getItem("session_user");
        if (!sessionString) {
          setLoading(false);
          return;
        }
        const sessionUser = JSON.parse(sessionString);
        const userId = sessionUser.id;

        const userRes = await fetch(`/${locale}/api/users/${userId}`);
        const userResult = await userRes.json();

        if (userResult.status === "success") {
          setData(userResult.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  // Fungsi Auto-Save
  const autoSave = async (updatedData) => {
    setIsSaving(true);
    try {
      const response = await fetch(`/${locale}/api/users/${updatedData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        const session = JSON.parse(localStorage.getItem("session_user"));
        localStorage.setItem(
          "session_user",
          JSON.stringify({
            ...session,
            name: updatedData.name,
            avatar: updatedData.avatar,
          })
        );
      }
    } catch (error) {
      console.error("Gagal menyimpan otomatis");
    } finally {
      setIsSaving(false);
    }
  };

  // Handler Pilih File
  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        const newData = { ...data, [field]: base64String };
        setData(newData);
        autoSave(newData); // Save langsung setelah pilih foto
      };
      reader.readAsDataURL(file);
    }
  };

  const addItem = (field, newItem) => {
    const newData = {
      ...data,
      [field]: [newItem, ...(data[field] || [])],
    };
    setData(newData);
    autoSave(newData); // Save langsung
  };

  const removeItem = (field, index) => {
    const newData = {
      ...data,
      [field]: data[field].filter((_, i) => i !== index),
    };
    setData(newData);
    autoSave(newData); // Save langsung
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F2EF]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-orange-600"></div>
      </div>
    );

  if (!data)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F3F2EF]">
        <h2 className="text-xl font-bold">Sesi tidak ditemukan</h2>
        <Button onClick={() => router.push("/login")} className="mt-4">
          Ke Login
        </Button>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 font-sans pb-20">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={avatarInputRef}
        hidden
        accept="image/*"
        onChange={(e) => handleFileChange(e, "avatar")}
      />
      <input
        type="file"
        ref={bannerInputRef}
        hidden
        accept="image/*"
        onChange={(e) => handleFileChange(e, "bannerUrl")}
      />

      <div className="max-w-6xl mx-auto py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
        <div className="lg:col-span-8 space-y-4">
          <Card className="border-none shadow-sm overflow-hidden bg-white dark:bg-gray-900 pt-0 gap-0">
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>

            {/* BANNER: Klik untuk ganti file */}
            <div
              className="h-48 bg-cover bg-center relative group cursor-pointer transition-all"
              style={{
                backgroundImage: `url(${
                  data.bannerUrl ||
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073"
                })`,
              }}
              onClick={() => bannerInputRef.current.click()}
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Edit className="text-white w-8 h-8" />
              </div>
            </div>

            <div className="px-8 pb-10">
              <div className="relative md:flex-row gap-6 -mt-20 mb-8 items-end">
                {/* AVATAR: Klik untuk ganti file */}
                <div
                  className="relative group cursor-pointer w-32 h-32 rounded-full border-4 border-white dark:border-gray-900 shadow-lg overflow-hidden"
                  onClick={() => avatarInputRef.current.click()}
                >
                  <Avatar className="w-full h-full">
                    <AvatarImage src={data.avatar} className="object-cover" />
                    <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-2xl">
                      {data.name?.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Edit className="text-white w-6 h-6" />
                  </div>
                </div>

                <div className="flex-1 pb-2 pt-4">
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                      {data.name}
                    </h1>
                    {/* Auto save saat dialog ditutup */}
                    <Dialog onOpenChange={(open) => !open && autoSave(data)}>
                      <DialogTrigger asChild>
                        <Pencil className="w-4 h-4 text-gray-400 cursor-pointer hover:text-orange-600" />
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Nama & Lokasi</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3 py-4">
                          <label className="text-sm font-bold">
                            Nama Lengkap
                          </label>
                          <Input
                            value={data.name}
                            onChange={(e) =>
                              setData({ ...data, name: e.target.value })
                            }
                          />
                          <label className="text-sm font-bold">Kota</label>
                          <Input
                            value={data.city}
                            onChange={(e) =>
                              setData({ ...data, city: e.target.value })
                            }
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <p className="text-lg font-bold text-orange-600">
                    {data.role_display || "Member"}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {data.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" /> {data.email}
                    </span>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Summary dengan Auto-save */}
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                  <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    Professional Summary
                    <Dialog onOpenChange={(open) => !open && autoSave(data)}>
                      <DialogTrigger asChild>
                        <Pencil className="w-4 h-4 text-orange-600 cursor-pointer" />
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Summary</DialogTitle>
                        </DialogHeader>
                        <Textarea
                          className="min-h-[200px]"
                          value={data.about}
                          onChange={(e) =>
                            setData({ ...data, about: e.target.value })
                          }
                        />
                      </DialogContent>
                    </Dialog>
                  </h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px] whitespace-pre-line">
                  {data.about || "Belum ada informasi."}
                </p>
              </section>

              {/* Work Experience */}
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                  <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    Work Experience
                    <Dialog>
                      <DialogTrigger asChild>
                        <Plus className="w-4 h-4 text-orange-600 cursor-pointer" />
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Tambah Pengalaman</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3 py-4">
                          <Input
                            placeholder="Jabatan"
                            value={tempExp.title}
                            onChange={(e) =>
                              setTempExp({ ...tempExp, title: e.target.value })
                            }
                          />
                          <Input
                            placeholder="Perusahaan"
                            value={tempExp.organization}
                            onChange={(e) =>
                              setTempExp({
                                ...tempExp,
                                organization: e.target.value,
                              })
                            }
                          />
                          <Input
                            placeholder="Periode"
                            value={tempExp.period}
                            onChange={(e) =>
                              setTempExp({ ...tempExp, period: e.target.value })
                            }
                          />
                          <Textarea
                            placeholder="Deskripsi"
                            value={tempExp.desc}
                            onChange={(e) =>
                              setTempExp({ ...tempExp, desc: e.target.value })
                            }
                          />
                          <Button
                            className="w-full bg-orange-600"
                            onClick={() => {
                              addItem("experience", tempExp);
                              setTempExp({
                                title: "",
                                organization: "",
                                period: "",
                                desc: "",
                              });
                            }}
                          >
                            Tambah
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </h2>
                </div>
                {/* Item List */}
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-slate-200">
                  {data.experience?.map((exp, i) => (
                    <div key={i} className="relative flex items-start group">
                      <div className="absolute left-0 w-10 h-10 bg-white dark:bg-gray-900 border-2 border-orange-600 rounded-full flex items-center justify-center z-10">
                        <Briefcase className="w-5 h-5 text-orange-600" />
                      </div>
                      <div className="ml-14 w-full">
                        <div className="flex justify-between">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {exp.title}
                          </h3>
                          <button
                            onClick={() => removeItem("experience", i)}
                            className="text-red-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-orange-600">
                          {exp.organization}
                        </p>
                        <p className="text-xs font-bold text-slate-400">
                          {exp.period}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills */}
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                  <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    Technical Skills
                    <Dialog>
                      <DialogTrigger asChild>
                        <Plus className="w-4 h-4 text-orange-600 cursor-pointer" />
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Kelola Skill</DialogTitle>
                        </DialogHeader>
                        <div className="flex gap-2 py-4">
                          <Input
                            placeholder="Skill Baru"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                          />
                          <Button
                            className="bg-orange-600"
                            onClick={() => {
                              if (newSkill) addItem("skills", newSkill);
                              setNewSkill("");
                            }}
                          >
                            Add
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {data.skills?.map((s, idx) => (
                            <Badge
                              key={idx}
                              variant="secondary"
                              className="flex items-center gap-1"
                            >
                              {s}{" "}
                              <X
                                className="w-3 h-3 cursor-pointer"
                                onClick={() => removeItem("skills", idx)}
                              />
                            </Badge>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.skills?.map((skill, i) => (
                    <Badge
                      key={i}
                      className="bg-slate-100 text-slate-700 border-none px-3 py-1"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </section>
            </div>
          </Card>
        </div>

        {/* KOLOM KANAN */}
        <div className="lg:col-span-4">
          <Card className="border-none shadow-sm bg-white p-6 sticky top-5">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-black text-sm uppercase tracking-wider">
                Status Profil
              </h4>
              {isSaving && (
                <Loader2 className="w-4 h-4 animate-spin text-orange-600" />
              )}
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 font-bold">Kekuatan Profil</span>
                <span className="font-bold text-orange-600">85%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[85%]"></div>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500 italic">
                {isSaving
                  ? "Menyimpan perubahan..."
                  : "Semua perubahan tersimpan otomatis"}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
