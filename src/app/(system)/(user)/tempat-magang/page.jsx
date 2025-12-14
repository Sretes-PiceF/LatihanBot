"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils"; // Pastikan path utils shadcn sesuai
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Import komponen Shadcn untuk Searchable Select (Combobox)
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

import {
  MapPin,
  CheckCircle2,
  Bookmark,
  Search,
  ChevronUp,
  ChevronDown,
  Filter,
  ClipboardList,
  Check,
  ChevronsUpDown,
  Building2,
  Clock,
  Briefcase,
  Globe,
} from "lucide-react";

export default function OrganizationPage() {
  // --- STATE LOGIC DARI KODE 1 ---
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- STATE UI DARI KODE 2 ---
  const [openLocation, setOpenLocation] = useState(false);
  const [locationValue, setLocationValue] = useState("");
  const [openSections, setOpenSections] = useState({
    industry: true,
    lastUpdated: true,
    locationFilter: true,
  });

  // --- HELPER DATA ---
  const locations = [
    { value: "bali", label: "Bali" },
    { value: "jakarta", label: "Jakarta" },
    { value: "bandung", label: "Bandung" },
    { value: "surabaya", label: "Surabaya" },
  ];

  const industryTypes = ["Perusahaan", "Pendidikan", "Agensi", "Lainnya"];

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const formatType = (type) => {
    const types = {
      company: "Perusahaan",
      education: "Pendidikan",
      other: "Lainnya",
    };
    return types[type] || "Construction";
  };

  // --- FETCHING DATA ---
  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        const res = await fetch("/api/organization");

        if (!res.ok) {
          const msg = await res.text();
          throw new Error(msg || "Gagal mengambil data organisasi");
        }

        const data = await res.json();
        setOrganizations(data);
      } catch (err) {
        setError("Tidak dapat mengambil daftar organisasi");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrgs();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* --- HEADER / SEARCH BAR (Gaya Kode 2) --- */}
      <div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-3 pt-6 px-4">
          {/* Input Pencarian */}
          <div className="relative flex-grow group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500 transition-colors" />
            <Input
              placeholder="Cari Nama Organisasi atau Industri"
              className="pl-10 h-11 bg-gray-50 border-gray-200 focus-visible:ring-orange-500 hover:bg-white transition-all"
            />
          </div>

          {/* Combobox Location */}
          <div className="relative md:w-1/3 group">
            <Popover open={openLocation} onOpenChange={setOpenLocation}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openLocation}
                  className="w-full justify-between h-11 bg-gray-50 border-gray-200 hover:bg-white text-gray-600 font-normal px-3"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <MapPin
                      className={`w-5 h-5 ${
                        openLocation ? "text-orange-500" : "text-gray-400"
                      }`}
                    />
                    <span className="truncate">
                      {locationValue
                        ? locations.find((loc) => loc.value === locationValue)
                            ?.label
                        : "Lokasi"}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[300px] p-0 bg-white" align="start">
                <Command>
                  <CommandInput placeholder="Cari lokasi..." />
                  <CommandList>
                    <CommandEmpty>Lokasi tidak ditemukan.</CommandEmpty>
                    <CommandGroup>
                      {locations.map((loc) => (
                        <CommandItem
                          key={loc.value}
                          value={loc.value}
                          onSelect={(currentValue) => {
                            setLocationValue(
                              currentValue === locationValue ? "" : currentValue
                            );
                            setOpenLocation(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              locationValue === loc.value
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          {loc.label}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          <Button className="h-11 px-8 bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold tracking-wide hover:opacity-90 transition-opacity">
            CARI
          </Button>
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
          Daftar Organisasi di{" "}
          <span className="text-orange-600">Indonesia</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* --- SIDEBAR FILTER (Gaya Kode 2) --- */}
          <aside className="hidden lg:block lg:col-span-1 space-y-4 sticky top-4 h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
              {/* Filter Industri */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection("industry")}
                  className="w-full flex justify-between items-center p-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-700 text-[15px]">
                    Tipe Industri
                  </span>
                  {openSections.industry ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {openSections.industry && (
                  <div className="px-4 pb-4 space-y-3">
                    {industryTypes.map((item, idx) => (
                      <label
                        key={idx}
                        className="flex items-center space-x-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                        />
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Filter Terakhir Diperbarui */}
              <div>
                <button
                  onClick={() => toggleSection("lastUpdated")}
                  className="w-full flex justify-between items-center p-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-700 text-[15px]">
                    Status
                  </span>
                  {openSections.lastUpdated ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {openSections.lastUpdated && (
                  <div className="px-4 pb-4 space-y-3">
                    {["Aktif Merekrut", "Verified"].map((item, idx) => (
                      <label
                        key={idx}
                        className="flex items-center space-x-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                        />
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* --- MAIN GRID DATA --- */}
          <main className="lg:col-span-3">
            {/* Tombol Filter Mobile */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                className="w-full flex gap-2 border-gray-300"
              >
                <Filter className="w-4 h-4" /> Filter
              </Button>
            </div>

            {/* Loading & Error States */}
            {loading && (
              <div className="text-center py-10 space-y-2">
                <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mx-auto"></div>
                <p className="text-gray-500">Memuat data organisasi...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg text-center">
                {error}
              </div>
            )}

            {!loading && !error && organizations.length === 0 && (
              <p className="text-center text-gray-500 py-10">
                Tidak ada organisasi ditemukan.
              </p>
            )}

            {/* Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {organizations.map((org) => (
                <Link
                  key={org.id}
                  href={`/tempat-magang/${org.id}`}
                  className="block h-full"
                >
                  <Card className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full">
                    {/* Style Garis Brand (Orange Gradient) */}
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                    <CardContent className="p-5 pl-7 flex flex-col h-full relative">
                      {/* HEADER CARD: Nama & Tipe */}
                      <div className="flex justify-between items-start mb-3 relative z-20 pointer-events-none">
                        <h2 className="text-[17px] font-bold text-gray-900 leading-tight pr-4 group-hover:text-orange-600 transition-colors">
                          {org.name}
                        </h2>
                        {/* Tipe Industri sebagai ganti Gaji */}
                        <span className="text-[13px] font-semibold text-[#0086b3] bg-blue-50 px-2 py-1 rounded-sm whitespace-nowrap flex items-center gap-1">
                          <Building2 className="w-3 h-3" />{" "}
                          {formatType(org.type)}
                        </span>
                      </div>

                      {/* TAGS SECTION */}
                      <div className="flex flex-wrap gap-2 mb-4 relative z-20 pointer-events-none">
                        {/* Badge Verified (Static) */}
                        <span className="flex items-center gap-1 bg-[#0f7c5e]/10 text-[#0f7c5e] px-2 py-1 rounded-sm text-[11px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          TERVERIFIKASI
                        </span>

                        {/* Jika ada website */}
                        {org.website && (
                          <span className="flex items-center gap-1 bg-gray-100 text-gray-600 px-2 py-1 rounded-sm text-[11px] font-medium">
                            <Globe className="w-3 h-3" /> Website
                          </span>
                        )}
                      </div>

                      {/* INFO TENGAH: Logo & Lokasi */}
                      <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                        <div className="w-12 h-12 flex-shrink-0 border border-gray-100 rounded-md overflow-hidden bg-gray-50">
                          <img
                            src={
                              org.logo_url && org.logo_url.trim() !== ""
                                ? org.logo_url
                                : `https://ui-avatars.com/api/?name=${org.name}&background=random&color=fff&size=128`
                            }
                            alt={org.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col min-w-0 justify-center h-12">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <span className="font-semibold text-gray-700">
                              Alamat:
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                            <MapPin className="w-3 h-3 flex-shrink-0 text-orange-500" />
                            <span className="truncate max-w-[200px] leading-tight">
                              {org.address || "Kab. Badung, Bali, Indonesia"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* SEPARATOR */}
                      <div className="border-t border-gray-100 my-1"></div>

                      {/* FOOTER CARD */}
                      <div className="flex justify-between items-center mt-3 relative z-30">
                        <div className="flex items-center gap-3">
                          {/* Jumlah Lowongan (HOT/Hiring Badge Style) */}
                          <div className="flex items-center gap-1 bg-[#f58320] text-white px-2 py-0.5 rounded-sm text-[11px] font-bold shadow-sm">
                            <Briefcase className="w-3 h-3" />
                            <span>{org.vacancy_count || 4} Lowongan</span>
                          </div>

                          {/* Waktu Aktif */}
                          <span className="text-[11px] text-gray-400 font-medium ml-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> 1 jam lalu
                          </span>
                        </div>

                        {/* Tombol Bookmark */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-[#0086b3] hover:text-[#006d9e] hover:bg-transparent p-0"
                        >
                          <Bookmark className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
