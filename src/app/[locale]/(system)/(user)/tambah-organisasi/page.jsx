"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import {
  Building2,
  Check,
  Camera,
  Mail,
  Phone,
  MapPin,
  ChevronsUpDown,
} from "lucide-react";

// Import Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// Import Data Dummy
import { indonesiaLocations } from "@/data/indonesia-locations";

export default function RegisterOrganization() {
  const [loading, setLoading] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [isBrandEdited, setIsBrandEdited] = useState(false);
  const fileInputRef = useRef(null);

  const [openProv, setOpenProv] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  const [openDistrict, setOpenDistrict] = useState(false);
  const [openType, setOpenType] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    type: [], // Array untuk multi-select
    status: [],
    description: "",
    email: "",
    phone: "",
    logo: null,
    province: "",
    city: "",
    district: "",
    addressDetail: "",
  });

  // --- AUTO-FILL DARI LOCALSTORAGE ---
  useEffect(() => {
    const savedUser = localStorage.getItem("session_user");
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setFormData((prev) => ({
          ...prev,
          email: user.email || "",
          phone: user.phone || "",
        }));
      } catch (error) {
        console.error("Error parsing session_user:", error);
      }
    }
  }, []);

  // --- LOGIKA KATEGORI DINAMIS ---
  const industryOptions = [
    "Teknologi",
    "Manufaktur",
    "Finansial",
    "Kreatif",
    "Kesehatan",
    "Logistik",
    "Konstruksi",
    "Pertambangan",
  ];
  const educationOptions = [
    "SMK",
    "SMA",
    "Perguruan Tinggi",
    "Lembaga Pelatihan",
    "Yayasan Pendidikan",
    "Kursus",
    "Pesantren",
  ];

  const currentCategories = useMemo(() => {
    let opts = [];
    if (formData.status.includes("INDUSTRI"))
      opts = [...opts, ...industryOptions];
    if (formData.status.includes("PENDIDIKAN"))
      opts = [...opts, ...educationOptions];
    return Array.from(new Set(opts)).sort();
  }, [formData.status]);

  // --- HANDLERS ---
  const handleStatusToggle = (s) => {
    setFormData((prev) => {
      const updatedStatus = prev.status.includes(s)
        ? prev.status.filter((item) => item !== s)
        : [...prev.status, s];
      return { ...prev, status: updatedStatus, type: [] }; // Reset tipe saat status berubah
    });
  };

  const handleTypeToggle = (val) => {
    setFormData((prev) => ({
      ...prev,
      type: prev.type.includes(val)
        ? prev.type.filter((t) => t !== val)
        : [...prev.type, val],
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };
      if (name === "name" && !isBrandEdited) newData.brand = value;
      return newData;
    });
    if (name === "brand") setIsBrandEdited(true);
  };

  // --- LOGIKA LOKASI (PROVINSI, KOTA, KECAMATAN) ---
  const provinces = useMemo(
    () =>
      Array.from(new Set(indonesiaLocations.map((loc) => loc.province))).sort(),
    [],
  );
  const availableCities = useMemo(
    () =>
      indonesiaLocations
        .filter((loc) => loc.province === formData.province)
        .map((loc) => loc.city)
        .sort(),
    [formData.province],
  );
  const availableDistricts = useMemo(() => {
    const cityData = indonesiaLocations.find(
      (loc) => loc.city === formData.city,
    );
    return cityData ? [...cityData.districts].sort() : [];
  }, [formData.city]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("Final Data:", formData);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans text-gray-900">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-[#f26522] p-8 text-white relative">
          <h1 className="text-3xl font-extrabold tracking-tight">
            Registrasi Organisasi
          </h1>
          <p className="text-orange-100 mt-2 opacity-90">
            Lengkapi profil untuk verifikasi sistem.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          {/* SECTION 1: DASAR */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b pb-2">
              <Building2 size={20} className="text-[#f26522]" />
              <h2 className="text-lg font-bold">Informasi Dasar</h2>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="space-y-2 flex-shrink-0">
                <Label className="text-sm font-bold text-gray-700">Logo</Label>
                <div
                  onClick={() => fileInputRef.current.click()}
                  className="w-32 h-32 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-[#f26522] transition-colors relative overflow-hidden bg-gray-50"
                >
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      className="w-full h-full object-cover"
                      alt="Preview"
                    />
                  ) : (
                    <div className="text-center p-2 text-gray-400">
                      <Camera className="mx-auto mb-1" size={24} />
                      <span className="text-[10px] font-bold">UPLOAD</span>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setFormData({ ...formData, logo: file });
                      setLogoPreview(URL.createObjectURL(file));
                    }
                  }}
                />
              </div>

              <div className="flex-1 w-full space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Nama Resmi</Label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="PT / Yayasan / CV..."
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Nama Brand</Label>
                  <Input
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    placeholder="Nama populer..."
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-bold">Status Organisasi</Label>
                <div className="flex gap-2">
                  {["INDUSTRI", "PENDIDIKAN"].map((s) => (
                    <Button
                      key={s}
                      type="button"
                      variant={
                        formData.status.includes(s) ? "default" : "outline"
                      }
                      onClick={() => handleStatusToggle(s)}
                      className={cn(
                        "rounded-full px-5 text-xs font-bold transition-all",
                        formData.status.includes(s)
                          ? "bg-[#f26522] text-white"
                          : "text-gray-500 border-gray-200",
                      )}
                    >
                      {formData.status.includes(s) && (
                        <Check size={14} className="mr-1" />
                      )}
                      {s}
                    </Button>
                  ))}
                </div>
              </div>

              {/* MULTI-SELECT OPTIMIZED */}
              <div
                className={cn(
                  "space-y-2",
                  formData.status.length === 0 && "opacity-40",
                )}
              >
                <Label className="text-sm font-bold">Tipe Organisasi</Label>
                <Popover open={openType} onOpenChange={setOpenType}>
                  <PopoverTrigger
                    asChild
                    disabled={formData.status.length === 0}
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-between rounded-xl border-gray-200 font-normal h-11"
                    >
                      <span className="truncate">
                        {formData.type.length === 0
                          ? "Pilih Tipe"
                          : formData.type.length === 1
                            ? formData.type[0]
                            : `${formData.type[0]} (+${formData.type.length - 1} lainnya)`}
                      </span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[var(--radix-popover-trigger-width)] p-0"
                    align="start"
                  >
                    <Command>
                      <CommandInput placeholder="Cari tipe..." />
                      <CommandList>
                        <CommandEmpty>Tidak ditemukan.</CommandEmpty>
                        <CommandGroup>
                          {currentCategories.map((c) => (
                            <CommandItem
                              key={c}
                              value={c}
                              onSelect={() => handleTypeToggle(c)}
                              className="flex items-center justify-between"
                            >
                              {c}
                              <Check
                                className={cn(
                                  "h-4 w-4 text-[#f26522]",
                                  formData.type.includes(c)
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold">Deskripsi</Label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Jelaskan fokus organisasi..."
                className="rounded-xl min-h-[80px]"
              />
            </div>
          </div>

          {/* SECTION 2: KONTAK */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b pb-2">
              <Mail size={20} className="text-[#f26522]" />
              <h2 className="text-lg font-bold">Kontak</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold">Email</Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold">No. Telepon</Label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: LOKASI */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b pb-2">
              <MapPin size={20} className="text-[#f26522]" />
              <h2 className="text-lg font-bold">Lokasi</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Provinsi */}
              <div className="space-y-2">
                <Label className="text-sm font-bold">Provinsi</Label>
                <Popover open={openProv} onOpenChange={setOpenProv}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between rounded-xl border-gray-200 font-normal"
                    >
                      <span className="truncate">
                        {formData.province || "Cari..."}
                      </span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                      <CommandInput placeholder="Cari..." />
                      <CommandList>
                        <CommandEmpty>Tidak ditemukan.</CommandEmpty>
                        <CommandGroup>
                          {provinces.map((p) => (
                            <CommandItem
                              key={p}
                              value={p}
                              onSelect={(v) => {
                                setFormData({
                                  ...formData,
                                  province: v,
                                  city: "",
                                  district: "",
                                });
                                setOpenProv(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  formData.province === p
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                              {p}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Kota */}
              <div
                className={cn("space-y-2", !formData.province && "opacity-40")}
              >
                <Label className="text-sm font-bold">Kota</Label>
                <Popover open={openCity} onOpenChange={setOpenCity}>
                  <PopoverTrigger asChild disabled={!formData.province}>
                    <Button
                      variant="outline"
                      className="w-full justify-between rounded-xl border-gray-200 font-normal"
                    >
                      <span className="truncate">
                        {formData.city || "Cari..."}
                      </span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                      <CommandInput placeholder="Cari..." />
                      <CommandList>
                        <CommandEmpty>Tidak ditemukan.</CommandEmpty>
                        <CommandGroup>
                          {availableCities.map((c) => (
                            <CommandItem
                              key={c}
                              value={c}
                              onSelect={(v) => {
                                setFormData({
                                  ...formData,
                                  city: v,
                                  district: "",
                                });
                                setOpenCity(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  formData.city === c
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                              {c}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Kecamatan */}
              <div className={cn("space-y-2", !formData.city && "opacity-40")}>
                <Label className="text-sm font-bold">Kecamatan</Label>
                <Popover open={openDistrict} onOpenChange={setOpenDistrict}>
                  <PopoverTrigger asChild disabled={!formData.city}>
                    <Button
                      variant="outline"
                      className="w-full justify-between rounded-xl border-gray-200 font-normal"
                    >
                      <span className="truncate">
                        {formData.district || "Cari..."}
                      </span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                      <CommandInput placeholder="Cari..." />
                      <CommandList>
                        <CommandEmpty>Tidak ditemukan.</CommandEmpty>
                        <CommandGroup>
                          {availableDistricts.map((d) => (
                            <CommandItem
                              key={d}
                              value={d}
                              onSelect={(v) => {
                                setFormData({ ...formData, district: v });
                                setOpenDistrict(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  formData.district === d
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                              {d}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div
              className={cn("space-y-2", !formData.district && "opacity-40")}
            >
              <Label className="text-sm font-bold">Alamat Lengkap</Label>
              <Textarea
                name="addressDetail"
                value={formData.addressDetail}
                onChange={handleChange}
                disabled={!formData.district}
                placeholder="Nama jalan, RT/RW, gedung..."
                className="rounded-xl"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f26522] hover:bg-[#d6561d] text-white h-14 rounded-xl font-extrabold shadow-lg active:scale-95 transition-all"
          >
            {loading ? "Memproses..." : "Daftarkan Organisasi Sekarang"}
          </Button>
        </form>
      </div>
    </div>
  );
}
