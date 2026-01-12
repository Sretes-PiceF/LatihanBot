"use client";

import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Upload,
  Globe,
  Phone,
  Mail,
  MapPin,
  Building2,
  Check,
} from "lucide-react";

// Import Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function RegisterOrganization() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    status: [],
    description: "",
    email: "",
    phone: "",
    website: "",
    addresses: [{ label: "", detail: "" }],
    internship_policies: [],
    logo: null,
    banner: null,
    legal_doc: null,
  });

  const categories = [
    "Perusahaan Teknologi",
    "Manufaktur",
    "Kesehatan",
    "Pendidikan",
    "Finansial",
    "Kreatif",
  ];

  const statusOptions = ["INDUSTRI", "PENDIDIKAN"];
  const policyOptions = ["Hybrid", "Onsite", "Remote"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleStatusToggle = (s) => {
    const updatedStatus = formData.status.includes(s)
      ? formData.status.filter((item) => item !== s)
      : [...formData.status, s];
    setFormData({ ...formData, status: updatedStatus });
  };

  const handleAddressChange = (index, field, value) => {
    const newAddresses = [...formData.addresses];
    newAddresses[index][field] = value;
    setFormData({ ...formData, addresses: newAddresses });
  };

  const addAddress = () => {
    setFormData({
      ...formData,
      addresses: [...formData.addresses, { label: "", detail: "" }],
    });
  };

  const removeAddress = (index) => {
    const newAddresses = formData.addresses.filter((_, i) => i !== index);
    setFormData({ ...formData, addresses: newAddresses });
  };

  const handlePolicyChange = (policy) => {
    const updated = formData.internship_policies.includes(policy)
      ? formData.internship_policies.filter((p) => p !== policy)
      : [...formData.internship_policies, policy];
    setFormData({ ...formData, internship_policies: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Logic submit di sini
    console.log("Submitting:", formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header Orange Chamber (TETAP SAMA) */}
        <div className="bg-[#f26522] p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tight">
              Registrasi Organisasi
            </h1>
            <p className="text-orange-100 mt-2 opacity-90">
              Lengkapi seluruh data untuk memverifikasi organisasi Anda dalam
              satu langkah.
            </p>
          </div>
          <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white opacity-10 rounded-full"></div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          {/* SECTION 1: PROFIL DASAR */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b pb-2">
              <Building2 size={20} className="text-[#f26522]" />
              <h2 className="text-lg font-bold text-gray-800">
                Informasi Dasar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2 space-y-2">
                <Label className="text-sm font-bold text-gray-700">
                  Nama Organisasi
                </Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="rounded-xl border-gray-200 focus-visible:ring-[#f26522]"
                  placeholder="Contoh: Glints Indonesia"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">
                  Tipe Industri Utama
                </Label>
                <Select
                  onValueChange={(value) =>
                    setFormData({ ...formData, type: value })
                  }
                  value={formData.type}
                >
                  <SelectTrigger className="rounded-xl border-gray-200 focus:ring-[#f26522]">
                    <SelectValue placeholder="Pilih Tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">
                  Status Organisasi
                </Label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((s) => (
                    <Button
                      key={s}
                      type="button"
                      variant={
                        formData.status.includes(s) ? "default" : "outline"
                      }
                      onClick={() => handleStatusToggle(s)}
                      className={`rounded-full px-4 h-9 text-xs font-bold transition-all
                        ${
                          formData.status.includes(s)
                            ? "bg-[#f26522] hover:bg-[#d6561d] text-white"
                            : "bg-white text-gray-500 border-gray-200 hover:border-[#f26522] hover:text-[#f26522]"
                        }`}
                    >
                      {formData.status.includes(s) && (
                        <Check size={14} className="mr-1" />
                      )}
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700">
                Deskripsi Singkat
              </Label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="rounded-xl border-gray-200 focus-visible:ring-[#f26522] min-h-[100px]"
                placeholder="Jelaskan visi atau fokus utama organisasi Anda..."
              />
            </div>
          </div>

          {/* SECTION 2: KONTAK & MEDIA SOSIAL */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b pb-2">
              <Mail size={20} className="text-[#f26522]" />
              <h2 className="text-lg font-bold text-gray-800">
                Kontak & Website
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">
                  Email Resmi
                </Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="rounded-xl border-gray-200 focus-visible:ring-[#f26522]"
                  placeholder="corporate@mail.com"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">
                  No. Telepon
                </Label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="rounded-xl border-gray-200 focus-visible:ring-[#f26522]"
                  placeholder="+62..."
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label className="text-sm font-bold text-gray-700">
                  Website
                </Label>
                <Input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="rounded-xl border-gray-200 focus-visible:ring-[#f26522]"
                  placeholder="https://organization.com"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: LOKASI KANTOR */}
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-2">
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-[#f26522]" />
                <h2 className="text-lg font-bold text-gray-800">
                  Lokasi Kantor
                </h2>
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={addAddress}
                className="text-xs bg-orange-50 text-[#f26522] h-8 hover:bg-orange-100 font-bold"
              >
                <Plus size={14} className="mr-1" /> Tambah Cabang
              </Button>
            </div>

            <div className="space-y-4">
              {formData.addresses.map((addr, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-gray-100 rounded-2xl bg-gray-50 relative group space-y-2"
                >
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => removeAddress(idx)}
                      className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                  <Input
                    placeholder="Label Lokasi (Contoh: Head Office)"
                    className="bg-white border-gray-200 rounded-lg focus-visible:ring-[#f26522]"
                    value={addr.label}
                    onChange={(e) =>
                      handleAddressChange(idx, "label", e.target.value)
                    }
                  />
                  <Textarea
                    placeholder="Detail Alamat Lengkap"
                    className="bg-white border-gray-200 rounded-lg focus-visible:ring-[#f26522]"
                    value={addr.detail}
                    onChange={(e) =>
                      handleAddressChange(idx, "detail", e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: KEBIJAKAN & VERIFIKASI */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b pb-2">
              <Check size={20} className="text-[#f26522]" />
              <h2 className="text-lg font-bold text-gray-800">
                Kebijakan & Legalitas
              </h2>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-bold text-gray-700">
                Kebijakan Kerja / Magang
              </Label>
              <div className="flex flex-wrap gap-2">
                {policyOptions.map((policy) => (
                  <Button
                    key={policy}
                    type="button"
                    variant={
                      formData.internship_policies.includes(policy)
                        ? "default"
                        : "outline"
                    }
                    onClick={() => handlePolicyChange(policy)}
                    className={`rounded-full px-6 h-10 text-sm font-bold transition-all
                      ${
                        formData.internship_policies.includes(policy)
                          ? "bg-[#f26522] hover:bg-[#d6561d] text-white shadow-sm"
                          : "bg-white text-gray-500 border-gray-200 hover:border-[#f26522] hover:text-[#f26522]"
                      }`}
                  >
                    {policy}
                  </Button>
                ))}
              </div>
            </div>

            <div className="bg-red-50 border border-red-100 p-6 rounded-2xl space-y-4">
              <h3 className="text-red-700 font-bold flex items-center text-sm uppercase tracking-wide">
                <Upload size={18} className="mr-2" /> Upload Dokumen Legal
                (Wajib)
              </h3>
              <p className="text-xs text-red-600 leading-relaxed">
                Mohon unggah NIB, Akta, atau SK Resmi untuk memverifikasi
                keaslian organisasi Anda.
              </p>
              <div className="bg-white border-2 border-dashed border-red-200 rounded-xl p-6 text-center group hover:border-red-400 transition-colors cursor-pointer relative">
                <Input type="file" className="hidden" id="legal-upload" />
                <Label htmlFor="legal-upload" className="cursor-pointer">
                  <Upload className="mx-auto text-red-300 mb-2 group-hover:text-red-500 transition-colors" />
                  <span className="text-xs font-bold text-red-700">
                    Pilih File (PDF/JPG/PNG)
                  </span>
                </Label>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 transition-colors hover:bg-orange-50/30">
              <Checkbox
                id="agreement"
                required
                className="mt-1 data-[state=checked]:bg-[#f26522] data-[state=checked]:border-[#f26522]"
              />
              <Label
                htmlFor="agreement"
                className="text-[11px] text-gray-500 leading-relaxed font-medium cursor-pointer"
              >
                Saya menyatakan bahwa data organisasi  adalah benar dan sah. Saya
                bersedia menerima sanksi jika ditemukan pemalsuan data.
              </Label>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f26522] hover:bg-[#d6561d] text-white h-14 rounded-xl font-extrabold shadow-lg shadow-orange-100 transition-all transform hover:scale-[1.01]"
          >
            {loading ? "Memproses..." : "Daftarkan Organisasi Sekarang"}
          </Button>
        </form>
      </div>

      <p className="text-center mt-8 text-gray-400 text-xs tracking-wide uppercase">
        &copy; 2024 Orange Chamber System • Secure Verification Hub
      </p>
    </div>
  );
}
