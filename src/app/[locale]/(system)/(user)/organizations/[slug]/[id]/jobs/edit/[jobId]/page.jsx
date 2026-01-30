"use client";

import React, { useState, use, useEffect } from "react";
import {
  ArrowLeft,
  Save,
  Plus,
  X,
  Briefcase,
  Info,
  DollarSign,
  Target,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function EditJobPage({ params }) {
  const resolvedParams = use(params);
  const { locale, slug, id: orgId, jobId } = resolvedParams;
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [orgLocations, setOrgLocations] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    category: "Technology",
    location_type: "Onsite",
    work_location: "",
    quota: 1,
    min_education: "",
    gender: "Semua",
    age_min: "",
    age_max: "",
    skills_required: [],
    stipend_min: "",
    stipend_max: "",
    benefits: [],
    description: "",
  });

  const [tempSkill, setTempSkill] = useState("");
  const [tempBenefit, setTempBenefit] = useState("");

  // FETCH DATA AWAL (LOWONGAN & LOKASI ORG)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Ambil data Lowongan
        const resJob = await fetch(`/${locale}/api/interships`);
        const jobs = await resJob.json();
        const currentJob = jobs.find((j) => String(j.id) === String(jobId));

        if (currentJob) {
          setFormData({
            ...currentJob,
            skills_required: currentJob.skills_required || [],
            benefits: currentJob.benefits || [],
          });
        }

        // 2. Ambil data Lokasi Organisasi
        const resOrg = await fetch(`/${locale}/api/organizations`);
        if (resOrg.ok) {
          const organizations = await resOrg.json();
          const currentOrg = organizations.find(
            (o) => String(o.id) === String(orgId),
          );

          if (currentOrg && currentOrg.locations) {
            setOrgLocations(currentOrg.locations);
          } else if (currentOrg && currentOrg.address) {
            setOrgLocations([{ id: 1, name: currentOrg.address }]);
          }
        }
      } catch (e) {
        console.error("Gagal mengambil data:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [locale, orgId, jobId]);

  const addArrayItem = (field, value, setter) => {
    if (!value || formData[field].includes(value)) return;
    setFormData({ ...formData, [field]: [...formData[field], value] });
    setter("");
  };

  const removeArrayItem = (field, index) => {
    const updated = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: updated });
  };

  const handleUpdate = async () => {
    setUpdating(true);
    // Logika update API kamu di sini
    setTimeout(() => {
      setUpdating(false);
      router.push(`/${locale}/organizations/${slug}/${orgId}/jobs`);
    }, 1000);
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-orange-500" size={32} />
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans pb-20 text-slate-900">
      {/* HEADER ACTIONS */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="rounded-full"
            >
              <Link href={`/${locale}/organizations/${slug}/${orgId}/jobs`} prefetch={false}>
                <ArrowLeft size={20} />
              </Link>
            </Button>
            <h1 className="text-lg font-bold">Edit Lowongan</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="font-bold border-slate-300">
              Batalkan
            </Button>
            <Button
              className="bg-orange-500 hover:bg-orange-600 font-bold gap-2 text-white"
              onClick={handleUpdate}
              disabled={updating}
            >
              {updating ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <Save size={16} />
              )}
              Simpan Perubahan
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-4">
        {/* STEP 1: INFORMASI UTAMA PEKERJAAN */}
        <Card className="shadow-sm border-slate-200 py-0">
          <CardHeader className="bg-slate-50/50 border-b py-4 [.border-b]:pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-slate-600 py-0">
              <Briefcase size={16} className="text-orange-500" /> Detail
              Lowongan
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6 pt-0">
            <div className="space-y-2">
              <Label className="font-bold">Judul Posisi</Label>
              <Input
                placeholder="Contoh: Senior UI/UX Designer"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Bidang Pekerjaan</Label>
                <Select
                  onValueChange={(v) =>
                    setFormData({ ...formData, category: v })
                  }
                  value={formData.category}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-bold">Kuota (Slot)</Label>
                <Input
                  type="number"
                  value={formData.quota}
                  onChange={(e) =>
                    setFormData({ ...formData, quota: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label className="font-bold">Tipe Lokasi</Label>
                <div className="flex p-1 bg-slate-100 rounded-lg h-10 items-center">
                  {["Onsite", "Remote", "Hybrid"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`flex-1 py-1 text-[10px] font-black uppercase rounded-md transition-all h-full ${
                        formData.location_type === t
                          ? "bg-white text-orange-600 shadow-sm"
                          : "text-slate-500 hover:text-slate-700"
                      }`}
                      onClick={() =>
                        setFormData({ ...formData, location_type: t })
                      }
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Label className="font-bold">Pilih Alamat Kantor / Cabang</Label>
              <Select
                value={formData.work_location}
                onValueChange={(v) =>
                  setFormData({ ...formData, work_location: v })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih Alamat Terdaftar Organisasi" />
                </SelectTrigger>
                <SelectContent>
                  {orgLocations.map((loc, index) => (
                    <SelectItem key={index} value={loc.name || loc}>
                      {loc.name || loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* STEP 2: KRITERIA PELAMAR */}
        <Card className="shadow-sm border-slate-200 py-0">
          <CardHeader className="bg-slate-50/50 border-b py-4 [.border-b]:pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-slate-600">
              <Target size={16} className="text-orange-500" /> Kriteria Kandidat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6 pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2">
                  Minimal Pendidikan
                </Label>
                <Select
                  value={formData.min_education}
                  onValueChange={(v) =>
                    setFormData({ ...formData, min_education: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Pendidikan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SMA/SMK">SMA/SMK</SelectItem>
                    <SelectItem value="Diploma (D3)">Diploma (D3)</SelectItem>
                    <SelectItem value="Sarjana (S1)">Sarjana (S1)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2">
                  Preferensi Gender
                </Label>
                <div className="flex gap-2">
                  {["Semua", "Laki-laki", "Perempuan"].map((g) => (
                    <Button
                      key={g}
                      size="sm"
                      type="button"
                      variant={formData.gender === g ? "default" : "outline"}
                      className={`flex-1 text-xs font-bold ${
                        formData.gender === g
                          ? "bg-orange-500 hover:bg-orange-600 text-white"
                          : ""
                      }`}
                      onClick={() => setFormData({ ...formData, gender: g })}
                    >
                      {g}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold">Rentang Usia</Label>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="Min"
                  value={formData.age_min}
                  onChange={(e) =>
                    setFormData({ ...formData, age_min: e.target.value })
                  }
                />
                <span className="text-slate-400">-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={formData.age_max}
                  onChange={(e) =>
                    setFormData({ ...formData, age_max: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Label className="font-bold flex items-center gap-2">
                Keahlian / Skills
              </Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ketik skill lalu tekan Enter"
                  value={tempSkill}
                  onChange={(e) => setTempSkill(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    (e.preventDefault(),
                    addArrayItem("skills_required", tempSkill, setTempSkill))
                  }
                />
                <Button
                  type="button"
                  onClick={() =>
                    addArrayItem("skills_required", tempSkill, setTempSkill)
                  }
                  className="bg-slate-800 text-white"
                >
                  <Plus size={18} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills_required.map((s, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="pl-3 pr-1 py-1 bg-slate-100 text-slate-700 border-slate-200 font-medium"
                  >
                    {s}{" "}
                    <X
                      size={14}
                      className="ml-1 cursor-pointer hover:text-red-500"
                      onClick={() => removeArrayItem("skills_required", i)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* STEP 3: GAJI & BENEFIT */}
        <Card className="shadow-sm border-slate-200 py-0">
          <CardHeader className="bg-slate-50/50 border-b py-4 [.border-b]:pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-slate-600">
              <DollarSign size={16} className="text-orange-500" /> Gaji &
              Benefit
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6 pt-0">
            <div className="space-y-3">
              <Label className="font-bold italic text-slate-500">
                Kisaran Gaji Bulanan (IDR)
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-[10px] font-black text-slate-300 italic">
                    MIN
                  </span>
                  <Input
                    type="number"
                    className="pl-10"
                    value={formData.stipend_min}
                    onChange={(e) =>
                      setFormData({ ...formData, stipend_min: e.target.value })
                    }
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-[10px] font-black text-slate-300 italic">
                    MAX
                  </span>
                  <Input
                    type="number"
                    className="pl-10"
                    value={formData.stipend_max}
                    onChange={(e) =>
                      setFormData({ ...formData, stipend_max: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Label className="font-bold">Benefit / Fasilitas Tambahan</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Contoh: Makan Siang, Laptop, Sertifikat"
                  value={tempBenefit}
                  onChange={(e) => setTempBenefit(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    (e.preventDefault(),
                    addArrayItem("benefits", tempBenefit, setTempBenefit))
                  }
                />
                <Button
                  type="button"
                  onClick={() =>
                    addArrayItem("benefits", tempBenefit, setTempBenefit)
                  }
                  className="bg-slate-800 text-white"
                >
                  <Plus size={18} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.benefits.map((b, i) => (
                  <Badge
                    key={i}
                    className="pl-3 pr-1 py-1 bg-orange-50 text-orange-700 border-orange-100 font-medium"
                  >
                    {b}{" "}
                    <X
                      size={14}
                      className="ml-1 cursor-pointer"
                      onClick={() => removeArrayItem("benefits", i)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* STEP 4: DESKRIPSI LENGKAP */}
        <Card className="shadow-sm border-slate-200 py-0">
          <CardHeader className="bg-slate-50/50 border-b py-4 [.border-b]:pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-slate-600">
              <Info size={16} className="text-orange-500" /> Deskripsi
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <Textarea
              placeholder="Jelaskan detail tanggung jawab..."
              className="min-h-[250px] focus-visible:ring-orange-500 leading-relaxed"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
