"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Pencil,
  Plus,
  Trash2,
  Save,
  X,
  Camera,
  CheckCircle2,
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
  DialogFooter,
} from "@/components/ui/dialog";

export default function ProfileEditPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // State bantuan untuk form di dalam modal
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

        const userRes = await fetch(`/api/users/${userId}`);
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

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/users/${data.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("Profil berhasil diperbarui!");
        const session = JSON.parse(localStorage.getItem("session_user"));
        localStorage.setItem(
          "session_user",
          JSON.stringify({ ...session, name: data.name, avatar: data.avatar })
        );
      }
    } catch (error) {
      alert("Gagal menyimpan perubahan");
    } finally {
      setIsSaving(false);
    }
  };

  const addItem = (field, newItem) => {
    setData((prev) => ({
      ...prev,
      [field]: [newItem, ...(prev[field] || [])],
    }));
  };

  const removeItem = (field, index) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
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
      {/* Floating Save Bar */}

      <div className="max-w-6xl mx-auto py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
        <div className="lg:col-span-8 space-y-4">
          <Card className="border-none shadow-sm overflow-hidden bg-white dark:bg-gray-900 pt-0 gap-0">
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>
            <div
              className="h-40 bg-cover bg-center"
              style={{
                backgroundImage: `url(${
                  data.bannerUrl ||
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073"
                })`,
              }}
            ></div>

            <div className="px-8 pb-10">
              <div className="relative md:flex-row gap-6 -mt-20 mb-8 items-end">
                <Avatar className="w-32 h-32 border-4 border-white dark:border-gray-900 shadow-lg">
                  <AvatarImage src={data.avatar} className="object-cover" />
                  <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                    {data.name?.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 pb-2 pt-4">
                  {/* Bagian ini Statis */}
                  <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                    {data.name}
                  </h1>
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

              {/* 1. Professional Summary + Edit Icon */}
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                  <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    Professional Summary
                    <Dialog>
                      <DialogTrigger asChild>
                        <Pencil className="w-4 h-4 text-orange-600 cursor-pointer hover:scale-110 transition-transform" />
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

              {/* 2. Work Experience + Edit Icon */}
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                  <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    Work Experience
                    <Dialog>
                      <DialogTrigger asChild>
                        <Plus className="w-4 h-4 text-orange-600 cursor-pointer hover:scale-110 transition-transform" />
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
                            placeholder="Periode (Cth: 2020 - 2022)"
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
                        <p className="text-sm text-gray-500 italic mt-1">
                          {exp.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Skills + Edit Icon */}
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                  <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    Technical Skills
                    <Dialog>
                      <DialogTrigger asChild>
                        <Plus className="w-4 h-4 text-orange-600 cursor-pointer hover:scale-110 transition-transform" />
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
          <Card className="border-none shadow-sm bg-white p-6">
            <h4 className="font-black text-sm uppercase tracking-wider mb-4">
              Status Profil
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 font-bold">Kekuatan Profil</span>
                <span className="font-bold text-orange-600">85%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[85%]"></div>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Sesi Aktif:{" "}
                {data.name}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
