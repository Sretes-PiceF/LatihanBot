"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// --- IMPORT SHADCN SELECT (BARU) ---
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  Users,
  Building2,
  GraduationCap,
  ChevronsUpDown,
  Check,
  X,
  Laptop,
  Briefcase,
} from "lucide-react";

import { indonesiaLocations } from "@/data/indonesia-locations";

// --- KOMPONEN FILTER SIDEBAR ---
const FilterContent = ({
  openSections,
  toggleSection,
  handleFilterChange,
  activeFilters,
  categories, // Props kategori diterima disini
}) => {
  return (
    <div className="space-y-4">
      {/* 1. Kategori / Industri (BARU) */}
      <div className="border-b border-gray-200">
        <button
          onClick={() => toggleSection("category")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            Kategori Industri
          </span>
          {openSections.category ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {openSections.category && (
          <div className="pb-5 pt-0">
            <Select
              value={activeFilters.category || "Semua Kategori"}
              onValueChange={
                (val) => handleFilterChange("category", val, true, true) // Parameter true, true menandakan ini select/radio
              }
            >
              <SelectTrigger className="w-full h-10 bg-white border-gray-300 focus:ring-orange-500 text-sm">
                <SelectValue placeholder="Pilih Industri" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat, idx) => (
                  <SelectItem key={idx} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* 2. Kebijakan Magang */}
      <div className="border-b border-gray-200 lg:last:border-none">
        <button
          onClick={() => toggleSection("policy")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            Kebijakan Magang
          </span>
          {openSections.policy ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        {openSections.policy && (
          <div className="pb-4 space-y-3">
            {["Onsite", "Hybrid", "Remote"].map((item) => (
              <label
                key={item}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={activeFilters.policy.includes(item)}
                  onChange={(e) =>
                    handleFilterChange("policy", item, e.target.checked)
                  }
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
  );
};

export default function OrganizationPage() {
  // Data Master
  const [allOrganizations, setAllOrganizations] = useState([]);
  // Data Tampil (Hasil Filter)
  const [filteredOrganizations, setFilteredOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- STATE PENCARIAN & LOKASI ---
  const [openLocation, setOpenLocation] = useState(false);
  const [locationValue, setLocationValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDistricts, setActiveDistricts] = useState([]);

  // --- STATE FILTER ---
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // State Section Accordion
  const [openSections, setOpenSections] = useState({
    category: true, // Baru
    type: true,
    policy: true,
  });

  // State Nilai Filter Aktif
  const [activeFilters, setActiveFilters] = useState({
    category: "Semua Kategori", // Baru
    type: [],
    policy: [],
  });

  // Toggle Accordion Sidebar
  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    if (locationValue) {
      const selectedCityData = indonesiaLocations.find(
        (loc) => loc.city.toLowerCase() === locationValue.toLowerCase()
      );
      if (selectedCityData) {
        setActiveDistricts(selectedCityData.districts.sort());
      } else {
        setActiveDistricts([]);
      }
    } else {
      setActiveDistricts([]);
    }
    setActiveFilters((prev) => ({ ...prev, districts: [] }));
  }, [locationValue]);

  // Handler Filter Sidebar
  const handleFilterChange = (
    category,
    value,
    isChecked,
    isSingleValue = false
  ) => {
    setActiveFilters((prev) => {
      if (isSingleValue) {
        // Untuk Select/Radio (seperti Kategori)
        return { ...prev, [category]: value };
      } else {
        // Untuk Checkbox (Array)
        const current = prev[category];
        if (isChecked) {
          return { ...prev, [category]: [...current, value] };
        } else {
          return {
            ...prev,
            [category]: current.filter((item) => item !== value),
          };
        }
      }
    });
  };

  // --- 1. FETCHING DATA & INITIALIZATION ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [orgRes, jobsRes] = await Promise.all([
          fetch("/api/organization"),
          fetch("/api/interships"),
        ]);

        let orgData = [];
        let jobData = [];

        if (orgRes.ok) {
          const allOrgs = await orgRes.json();
          orgData = allOrgs.filter((org) => org.status === "Tempat Magang");
        } else {
          // Fallback Mock (Ditambahkan field industry/category)
          orgData = [
            {
              id: 1,
              name: "Glints",
              type: "Perusahaan",
              industry: "Technology & Recruitment", // Field baru untuk kategori
              status: "Tempat Magang",
              logo: "/images/glints.png",
              addresses: [
                { detail: "Menara Standard Chartered, Jakarta Selatan" },
              ],
              total_alumni: 120,
              total_active_interns: 15,
              internship_policies: ["Hybrid", "Onsite"],
              website: "https://glints.com",
            },
            {
              id: 2,
              name: "Telkom Indonesia",
              type: "BUMN",
              industry: "Telecommunication",
              status: "Tempat Magang",
              logo: "/images/telkom.png",
              addresses: [{ detail: "Bandung, Jawa Barat" }],
              total_alumni: 500,
              total_active_interns: 40,
              internship_policies: ["Onsite"],
              website: "https://telkom.co.id",
            },
          ];
        }

        if (jobsRes.ok) {
          jobData = await jobsRes.json();
        }

        // Hitung Lowongan
        const vacancyCounts = {};
        jobData.forEach((job) => {
          if (job.organization_id) {
            vacancyCounts[job.organization_id] =
              (vacancyCounts[job.organization_id] || 0) + 1;
          }
        });

        // Merge Data
        const mergedOrganizations = orgData.map((org) => ({
          ...org,
          calculated_vacancies: vacancyCounts[org.id] || 0,
          industry: org.type || "General",
        }));

        setAllOrganizations(mergedOrganizations);
        setFilteredOrganizations(mergedOrganizations);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Gagal memuat data organisasi.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // --- EXTRACT CATEGORIES (DYNAMIC) ---
  // Mengambil daftar industri unik dari data yang ada
  const availableCategories = useMemo(() => {
    if (!allOrganizations.length) return ["Semua Kategori"];
    const uniqueCats = [
      ...new Set(allOrganizations.map((item) => item.industry).filter(Boolean)),
    ].sort();
    return ["Semua Kategori", ...uniqueCats];
  }, [allOrganizations]);

  const locationOptions = useMemo(() => {
    return indonesiaLocations
      .map((loc) => ({
        value: loc.city,
        label: `${loc.city}`,
        fullLabel: `${loc.type} ${loc.city}, ${loc.province}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  // --- 2. FILTERING LOGIC (useEffect) ---
  useEffect(() => {
    let result = allOrganizations;

    // A. Filter Search Term (Nama)
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter((org) =>
        org.name.toLowerCase().includes(lowerTerm)
      );
    }

    // B. Filter Lokasi (Combobox)
    if (locationValue) {
      const lowerLoc = locationValue.toLowerCase();
      result = result.filter((org) =>
        org.addresses?.some((addr) =>
          addr.detail.toLowerCase().includes(lowerLoc)
        )
      );
    }

    // C. Filter Kategori Industri (BARU)
    if (activeFilters.category && activeFilters.category !== "Semua Kategori") {
      result = result.filter((org) => org.industry === activeFilters.category);
    }

    // D. Filter Tipe Organisasi (Sidebar)
    if (activeFilters.type.length > 0) {
      result = result.filter((org) =>
        activeFilters.type.some((filterType) =>
          org.type.toLowerCase().includes(filterType.toLowerCase())
        )
      );
    }

    // E. Filter Kebijakan Magang (Sidebar)
    if (activeFilters.policy.length > 0) {
      result = result.filter((org) =>
        activeFilters.policy.some((filterPolicy) =>
          org.internship_policies?.includes(filterPolicy)
        )
      );
    }

    setFilteredOrganizations(result);
  }, [searchTerm, locationValue, activeFilters, allOrganizations]);

  // --- HELPER UI ---
  const getLogoUrl = (org) => {
    if (org?.logo && org.logo.trim() !== "") {
      return org.logo;
    }
    return "/images/company.png";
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
                placeholder="Cari Nama Perusahaan..."
                className="pl-10 h-11 bg-gray-50 border-gray-200 focus-visible:ring-orange-500 hover:bg-white transition-all w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                        className={`w-5 h-5 flex-shrink-0 ${
                          openLocation ? "text-orange-500" : "text-gray-400"
                        }`}
                      />
                      <span className="truncate">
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
                            value={loc.value}
                            onSelect={(currentValue) => {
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
          </div>
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          Tempat Magang <span className="text-orange-600">Terverifikasi</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* --- SIDEBAR FILTER --- */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 self-start h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm px-4">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                categories={availableCategories} // Pass categories props
              />
              <div className="p-4 border-t border-gray-100 text-center">
                <Button
                  variant="link"
                  className="text-xs text-orange-600"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationValue("");
                    setActiveFilters({
                      category: "Semua Kategori",
                      type: [],
                      policy: [],
                    });
                  }}
                >
                  Reset Semua Filter
                </Button>
              </div>
            </div>
          </aside>

          {/* --- MAIN GRID DATA --- */}
          <main className="lg:col-span-3">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(true)}
                className="w-full flex gap-2 border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
              >
                <Filter className="w-4 h-4" /> Filter Organisasi
              </Button>
            </div>

            {loading && (
              <div className="text-center py-10 space-y-2">
                <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mx-auto"></div>
                <p className="text-gray-500">Memuat data organisasi...</p>
              </div>
            )}

            {!loading && filteredOrganizations.length === 0 && (
              <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
                <p className="text-gray-500">
                  Tidak ada organisasi yang sesuai kriteria pencarian.
                </p>
                <Button
                  variant="link"
                  className="mt-2 text-orange-600"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationValue("");
                    setActiveFilters({
                      category: "Semua Kategori",
                      type: [],
                      policy: [],
                    });
                  }}
                >
                  Hapus Filter
                </Button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredOrganizations.map((org) => (
                <Link
                  key={org.id}
                  href={`/tempat-magang/${org.id}`}
                  className="block h-full"
                >
                  <Card className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                    <CardContent className="flex flex-col h-full relative">
                      {/* HEADER INFO */}
                      <div className="flex items-start gap-4 mt-auto mb-5 relative z-20 pointer-events-none">
                        {/* 1. Logo Diperbesar */}
                        <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 border border-gray-100 rounded-xl overflow-hidden bg-white p-0.5 flex items-center justify-center shadow-sm">
                          <img
                            src={getLogoUrl(org)}
                            alt={org.name}
                            className="w-full h-full object-contain rounded-lg"
                            onError={(e) => {
                              e.target.src = "/images/company.png";
                              e.target.onerror = null;
                            }}
                          />
                        </div>

                        <div className="flex flex-col min-w-0 justify-center">
                          <div className="pr-2 mb-1">
                            {/* 2. Badge Tipe Diperbesar */}
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                              {org.type}
                            </span>
                            {/* 3. Judul Diperbesar */}
                            <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors line-clamp-1">
                              {org.name}
                            </h2>
                          </div>
                          {/* 4. Lokasi Diperbesar */}
                          <div className="flex items-center gap-1.5 text-sm text-gray-600 mt-1">
                            <MapPin className="w-4 h-4 flex-shrink-0 text-orange-500" />
                            <span className="truncate max-w-[220px] leading-tight">
                              {org.addresses?.[0]?.detail ||
                                "Lokasi belum tersedia"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 5. Policy Tags Diperbesar */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {org.internship_policies?.map((policy, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md border border-gray-200 font-medium"
                          >
                            {policy}
                          </span>
                        ))}
                      </div>

                      <div className="border-t border-gray-100"></div>

                      {/* FOOTER CARD - STATS */}
                      <div className="flex justify-between items-center mt-2 relative z-30 ">
                        {/* 6. Stats Diperbesar */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          {/* Lowongan */}
                          <div className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-gray-600">
                            <Briefcase className="w-4 h-4 text-orange-500" />
                            <span>
                              {org.calculated_vacancies || 0} Lowongan
                            </span>
                          </div>

                          <span className="text-gray-300 hidden sm:inline">
                            •
                          </span>

                          {/* Magang Aktif */}
                          <div className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-gray-500">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span>{org.total_active_interns || 0} Aktif</span>
                          </div>

                          <span className="text-gray-300 hidden sm:inline">
                            •
                          </span>

                          {/* Alumni */}
                          <div className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-gray-500">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                            <span>{org.total_alumni || 0} Alumni</span>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-400 hover:text-orange-500 hover:bg-transparent p-0"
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
                Filter Organisasi
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMobileFilter(false)}
              >
                <X className="w-5 h-5 text-gray-500" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 px-6">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                categories={availableCategories}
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
