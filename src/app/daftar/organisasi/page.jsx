"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/auth";

// UI Components
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Icons
import { Loader2, ArrowRight, CheckCircle2 } from "lucide-react";

export default function RegisterOrganizationPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [type, setType] = useState("INDUSTRY");

  const [formData, setFormData] = useState({
    name: "", description: "", website: "", email: "", phone: "",
    internship_policies: [], sector: "", nib: "", level: "",
    npsn: "", accreditation: "",
  });

  useEffect(() => {
    const storedUser = auth.getUser();
    if (!storedUser) {
      router.replace("/signin");
    } else {
      setUser(storedUser);
      setIsMounted(true);
    }
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePolicyToggle = (policy) => {
    setFormData((prev) => {
      const current = prev.internship_policies;
      const updated = current.includes(policy)
        ? current.filter((p) => p !== policy)
        : [...current, policy];
      return { ...prev, internship_policies: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = auth.getToken();
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/organizations`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true"
        },
        body: JSON.stringify({ ...formData, type }),
      });
      if (!res.ok) throw new Error("Gagal mengajukan");
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (!isMounted || !user) return null;

  return (
    <div className="h-full w-full bg-white p-4 lg:p-6 overflow-hidden">
      <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        {/* Header Ringkas */}
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Pendaftaran Organisasi</h1>
            <p className="text-xs text-gray-500">Lengkapi data instansi untuk mulai merekrut.</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100 uppercase">
              User: {user.name}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Baris 1: Tipe & Nama */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Tipe Organisasi</label>
              <Select onValueChange={(val) => setType(val)} defaultValue={type}>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="Pilih Tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INDUSTRY">Industri / Perusahaan</SelectItem>
                  <SelectItem value="EDUCATION">Institusi Pendidikan</SelectItem>
                  <SelectItem value="OTHER">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-gray-600">Nama Organisasi</label>
              <Input name="name" placeholder="Contoh: PT. Tech Indo" className="h-9 text-sm" onChange={handleChange} required />
            </div>
          </div>

          {/* Baris 2: Email & Kontak & Website */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Email Resmi</label>
              <Input name="email" type="email" placeholder="hrd@mail.com" className="h-9 text-sm" onChange={handleChange} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">No. Telepon</label>
              <Input name="phone" placeholder="0812..." className="h-9 text-sm" onChange={handleChange} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Website</label>
              <Input name="website" placeholder="https://..." className="h-9 text-sm" onChange={handleChange} />
            </div>
          </div>

          {/* Baris 3: Deskripsi (Tinggi diperkecil) */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-600">Deskripsi Singkat</label>
            <Textarea 
              name="description" 
              placeholder="Profil singkat..." 
              className="min-h-[60px] max-h-[80px] text-sm py-2" 
              onChange={handleChange} 
            />
          </div>

          {/* Baris 4: Dinamis (Sektor/NIB atau NPSN) */}
          {type === "INDUSTRY" ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">Sektor</label>
                <Input name="sector" placeholder="Teknologi" className="h-9 text-sm" onChange={handleChange} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">NIB</label>
                <Input name="nib" placeholder="Nomor Induk Berusaha" className="h-9 text-sm" onChange={handleChange} />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              <Input name="level" placeholder="Jenjang (SMK/Univ)" className="h-9 text-sm" onChange={handleChange} />
              <Input name="npsn" placeholder="NPSN" className="h-9 text-sm" onChange={handleChange} />
              <Input name="accreditation" placeholder="Akreditasi" className="h-9 text-sm" onChange={handleChange} />
            </div>
          )}

          {/* Baris 5: Kebijakan & Submit */}
          <div className="flex flex-col md:flex-row items-end justify-between gap-4 pt-2 border-t">
            <div className="w-full md:w-auto space-y-2">
              <label className="text-xs font-semibold text-gray-600">Kebijakan Magang</label>
              <div className="flex gap-2">
                {["Onsite", "Hybrid", "Remote"].map((policy) => (
                  <button
                    key={policy}
                    type="button"
                    onClick={() => handlePolicyToggle(policy)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                      formData.internship_policies.includes(policy)
                        ? "border-orange-500 bg-orange-50 text-orange-600"
                        : "border-gray-200 bg-gray-50 text-gray-400 hover:border-gray-300"
                    }`}
                  >
                    {formData.internship_policies.includes(policy) && <CheckCircle2 className="w-3 h-3" />}
                    {policy}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full md:w-64">
              {error && <p className="text-[10px] text-red-500 mb-1">{error}</p>}
              <Button
                className="w-full h-10 text-sm font-bold bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90"
                disabled={loading}
                type="submit"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Daftarkan Organisasi"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}