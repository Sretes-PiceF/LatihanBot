"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  X,
} from "lucide-react";

// --- IMPORT DATA LOKASI ---
import { indonesiaLocations } from "@/data/indonesia-locations";

// --- KOMPONEN FILTER (Updated) ---
const FilterContent = ({
  openSections,
  toggleSection,
  districts, // Array kecamatan yang aktif
  selectedCityName, // Nama kota yang sedang dipilih
  lastUpdatedOptions,
}) => {
  return (
    <div className="space-y-4">
      {/* 1. Prioritaskan (Tetap Sama) */}
      <div className="border-b border-gray-200">
        <button
          onClick={() => toggleSection("priority")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            Prioritaskan
          </span>
          {openSections.priority ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        {openSections.priority && (
          <div className="pb-5 pt-0">
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                className="h-8 text-xs rounded-full border-orange-500 text-orange-600 bg-orange-50 hover:bg-orange-100 hover:text-orange-700"
              >
                Paling Relevan
              </Button>
              <Button
                variant="outline"
                className="h-8 text-xs rounded-full border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                Baru Ditambahkan
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 2. Filter Kecamatan (DINAMIS) */}
      <div className="border-b border-gray-200">
        <button
          onClick={() => toggleSection("district")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <div className="text-left">
            <span className="font-semibold text-gray-700 text-[15px] block">
              Kecamatan
            </span>
            {/* Indikator Kota yang dipilih */}
          </div>
          {openSections.district ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {openSections.district && (
          <div className="pb-4">
            {/* LOGIKA TAMPILAN KECAMATAN */}
            {selectedCityName && districts.length > 0 ? (
              <div className="space-y-3 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent pr-2">
                {districts.map((district, idx) => (
                  <label
                    key={idx}
                    className="flex items-center space-x-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                    />
                    <span className="text-sm text-gray-600 group-hover:text-gray-900">
                      {district}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              // Tampilan jika belum pilih kota atau data kosong
              <div className="text-center py-4 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                {!selectedCityName ? (
                  <p className="text-xs text-gray-500 px-4">
                    Pilih <strong>Kota/Kabupaten</strong> di pencarian atas
                    untuk melihat kecamatan.
                  </p>
                ) : (
                  <p className="text-xs text-gray-500">
                    Data kecamatan tidak ditemukan.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Last Updated & Work Policy (Tetap Sama) */}
      {[
        {
          id: "lastUpdated",
          title: "Terakhir Diperbarui",
          items: lastUpdatedOptions,
          type: "radio",
        },
        {
          id: "workPolicy",
          title: "Kebijakan Magang",
          items: ["Magang di kantor", "Hybrid", "Magang dari rumah"],
          type: "checkbox",
        },
      ].map((section) => (
        <div
          key={section.id}
          className="border-b border-gray-200 lg:last:border-none"
        >
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-700 text-[15px]">
              {section.title}
            </span>
            {openSections[section.id] ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {openSections[section.id] && (
            <div className="pb-4 space-y-3">
              {section.items.map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-center space-x-3 cursor-pointer group"
                >
                  <input
                    type={section.type}
                    name={section.type === "radio" ? section.id : undefined}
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
      ))}
    </div>
  );
};

export default function InternshipsPage() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- STATE LOKASI & KECAMATAN ---
  const [openLocation, setOpenLocation] = useState(false);
  const [locationValue, setLocationValue] = useState(""); // Menyimpan Nama Kota
  const [activeDistricts, setActiveDistricts] = useState([]); // Menyimpan List Kecamatan

  // Transform data untuk Combobox Options (Memakai useMemo agar tidak render ulang terus)
  const locationOptions = useMemo(() => {
    return indonesiaLocations
      .map((loc) => ({
        value: loc.city, // Value untuk state
        label: `${loc.city}`, // Tampilan di dropdown
        fullLabel: `${loc.type} ${loc.city}, ${loc.province}`, // Info tambahan
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  // --- LOGIKA UTAMA: UPDATE KECAMATAN ---
  useEffect(() => {
    if (locationValue) {
      // 1. Cari data kota yang dipilih dari file JSON
      const selectedCityData = indonesiaLocations.find(
        (loc) => loc.city.toLowerCase() === locationValue.toLowerCase()
      );

      // 2. Jika ketemu, update state activeDistricts
      if (selectedCityData) {
        setActiveDistricts(selectedCityData.districts.sort());
      } else {
        setActiveDistricts([]);
      }
    } else {
      // 3. Jika input lokasi dikosongkan, kosongkan juga kecamatan
      setActiveDistricts([]);
    }
  }, [locationValue]);

  // State Mobile Filter & Accordion
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [openSections, setOpenSections] = useState({
    priority: true,
    education: true,
    lastUpdated: true,
    workPolicy: true,
    district: true, // Default terbuka agar user langsung lihat instruksi
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const lastUpdatedOptions = [
    "24 Jam Terakhir",
    "Seminggu Terakhir",
    "Sebulan Terakhir",
    "Kapan pun",
  ];

  useEffect(() => {
    const getLowongan = async () => {
      try {
        // Simulasi Fetch
        const res = await fetch("/api/interships");
        if (!res.ok) {
          // MOCK DATA (Dipendekkan untuk contoh)
          const mockData = [
            {
              id: 1,
              title: "Software Engineer (Intern)",
              company_name: "Glints",
              company_logo:
                "https://upload.wikimedia.org/wikipedia/commons/4/4d/Glints_Logo.png",
              stipend: null,
              work_location: "Setiabudi, Jakarta Selatan, DKI Jakarta",
              posted_at: new Date().toISOString(),
              is_premium: true,
              is_hot: true,
              is_hiring: true,
              skills_required: ["React", "Node.js"],
            },
            // ... data lain
          ];
          setInternships(mockData);
        } else {
          const data = await res.json();
          setInternships(data);
        }
      } catch (err) {
        console.error("Error fetching data");
      } finally {
        setLoading(false);
      }
    };
    getLowongan();
  }, []);

  // Helper UI
  const getTimeAgo = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.ceil(Math.abs(now - date) / (1000 * 60 * 60));
    return diffHours < 24
      ? `${diffHours} jam yang lalu`
      : `${Math.ceil(diffHours / 24)} hari yang lalu`;
  };

  const getLogoUrl = (job) => {
    if (job?.company_logo) return job.company_logo;
    return `https://ui-avatars.com/api/?name=${
      job?.company_name?.charAt(0) || "C"
    }&background=random&color=fff&size=128`;
  };

  return (
    <div className="min-h-screen bg-white font-sans pb-10">
      {/* --- SEARCH BAR SECTION --- */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm md:shadow-none md:static">
        <div className="max-w-7xl mx-auto p-4 md:py-6">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Input Pencarian */}
            <div className="relative flex-grow group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500 transition-colors" />
              <Input
                placeholder="Cari PeMagangan, Skill, atau Perusahaan"
                className="pl-10 h-11 bg-gray-50 border-gray-200 focus-visible:ring-orange-500 hover:bg-white transition-all w-full"
              />
            </div>

            {/* --- COMBOBOX LOCATION (UPDATED) --- */}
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
                        className={`w-5 h-5 flex-shrink-0 ${
                          openLocation ? "text-orange-500" : "text-gray-400"
                        }`}
                      />
                      <span className="truncate">
                        {/* Menampilkan label yang dipilih atau placeholder */}
                        {locationValue
                          ? locationOptions.find(
                              (loc) =>
                                loc.value.toLowerCase() ===
                                locationValue.toLowerCase()
                            )?.label
                          : "Pilih Kota / Kabupaten"}
                      </span>
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[300px] p-0 bg-white"
                  align="start"
                >
                  <Command>
                    <CommandInput placeholder="Cari kota..." />
                    <CommandList>
                      <CommandEmpty>Kota tidak ditemukan.</CommandEmpty>
                      <CommandGroup className="max-h-[200px] overflow-y-auto">
                        {locationOptions.map((loc) => (
                          <CommandItem
                            key={loc.value}
                            value={loc.value} // Penting: value pencarian
                            onSelect={(currentValue) => {
                              // Shadcn Command kadang mengembalikan lowercase.
                              // Kita atur logic toggle (pilih/batal pilih)
                              const newValue =
                                currentValue.toLowerCase() ===
                                locationValue.toLowerCase()
                                  ? ""
                                  : currentValue;
                              setLocationValue(newValue);
                              setOpenLocation(false);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                locationValue.toLowerCase() ===
                                  loc.value.toLowerCase()
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            <div className="flex flex-col text-left">
                              <span className="font-medium">{loc.label}</span>
                              <span className="text-[10px] text-gray-400">
                                {loc.fullLabel}
                              </span>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>

            <Button className="h-11 px-8 bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold tracking-wide w-full md:w-auto hover:opacity-90 transition-opacity">
              CARI
            </Button>
          </div>
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          Lowongan Magang di <span className="text-orange-600">Indonesia</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* --- SIDEBAR DESKTOP --- */}
          <aside className="hidden lg:block lg:col-span-1 space-y-4 sticky top-4 h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm px-4">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                districts={activeDistricts} // Pass data kecamatan dinamis
                selectedCityName={locationValue} // Pass nama kota terpilih
                lastUpdatedOptions={lastUpdatedOptions}
              />
            </div>
          </aside>

          {/* --- MAIN CONTENT --- */}
          <main className="lg:col-span-3 w-full">
            {/* Tombol Filter Mobile */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(true)}
                className="w-full flex gap-2 border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
              >
                <Filter className="w-4 h-4" /> Filter Lowongan
              </Button>
            </div>

            {loading && (
              <p className="text-center text-gray-500 py-10">Memuat data...</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {internships.map((job) => (
                <Card
                  key={job.id}
                  className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col"
                >
                  {/* Decorative Bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                  <CardContent className="p-4 md:p-5 pl-6 md:pl-7 flex flex-col h-full relative">
                    <Link
                      href={`/lowongan/${job.id}`}
                      className="absolute inset-0 z-10"
                    />

                    {/* Header Card */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 relative z-20 pointer-events-none gap-1 sm:gap-0">
                      <h2
                        className="text-[16px] md:text-[17px] font-bold text-gray-900 capitalize leading-tight pr-4 line-clamp-2"
                        title={job.title}
                      >
                        {job.title}
                      </h2>
                      {job.stipend ? (
                        <span className="text-[13px] md:text-[14px] font-semibold text-[#0086b3] whitespace-nowrap">
                          {job.stipend}
                        </span>
                      ) : (
                        <span className="text-[12px] md:text-[13px] font-medium text-gray-500 whitespace-nowrap">
                          Gaji Tidak Ditampilkan
                        </span>
                      )}
                    </div>

                    {/* Tags & Skills */}
                    <div className="flex flex-col gap-2 mb-4 relative z-20 pointer-events-none">
                      <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                        {job.is_premium && (
                          <span className="bg-[#fff4e5] text-[#d97706] px-2 py-1 rounded-sm">
                            Perusahaan Premium
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                        {job.skills_required?.[0] && (
                          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase">
                            {job.skills_required[0]}
                          </span>
                        )}
                        {job.skills_required?.length > 1 && (
                          <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-sm">
                            +{job.skills_required.length - 1}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Company Info */}
                    <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                      <div className="w-10 h-10 flex-shrink-0 bg-gray-50 rounded-md p-1">
                        <img
                          src={getLogoUrl(job)}
                          alt="logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold text-[#0086b3] truncate max-w-[150px] md:max-w-[200px]">
                            {job.company_name}
                          </span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00bfa5] fill-white flex-shrink-0" />
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                          <MapPin className="w-3 h-3 flex-shrink-0 text-gray-400" />
                          <span className="truncate max-w-[150px] md:max-w-[200px]">
                            {job.work_location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 my-1"></div>

                    {/* Footer Card */}
                    <div className="flex justify-between items-center mt-3 relative z-30">
                      <div className="flex flex-wrap items-center gap-2">
                        {job.is_hot && (
                          <span className="text-[10px] bg-[#f58320] text-white px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-wide">
                            HOT
                          </span>
                        )}
                        {job.is_hiring && (
                          <div className="flex items-center gap-1 bg-[#0f7c5e] text-white px-2 py-0.5 rounded-sm text-[10px] font-bold">
                            <ClipboardList className="w-3 h-3" />
                            <span className="hidden sm:inline">
                              Aktif Merekrut
                            </span>
                          </div>
                        )}
                        <span className="text-[10px] md:text-[11px] text-[#0f7c5e] font-medium">
                          • {getTimeAgo(job.posted_at)}
                        </span>
                      </div>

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
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* --- MOBILE FILTER --- */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="relative w-[85%] max-w-[320px] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h2 className="font-bold text-gray-800 text-lg">
                Filter Lowongan
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMobileFilter(false)}
              >
                <X className="w-5 h-5 text-gray-500" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                districts={activeDistricts} // Pass data yang sama ke mobile
                selectedCityName={locationValue}
                lastUpdatedOptions={lastUpdatedOptions}
              />
            </div>
            <div className="p-4 border-t border-gray-200">
              <Button
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                onClick={() => setShowMobileFilter(false)}
              >
                Terapkan Filter
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
