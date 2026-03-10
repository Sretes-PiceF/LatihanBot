"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Import komponen Shadcn
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useLang } from "@/components/LanguageProvider";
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
  Briefcase,
  ChevronsUpDown,
  Check,
  X,
  List,
  LayoutGrid,
} from "lucide-react";

import { indonesiaLocations } from "@/data/indonesia-locations";

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Ganti spasi dengan -
    .replace(/[^\w-]+/g, "") // Hapus karakter non-word
    .replace(/--+/g, "-") // Ganti multiple - dengan single -
    .replace(/^-+/, "") // Hapus - di awal
    .replace(/-+$/, ""); // Hapus - di akhir
};

// --- KOMPONEN FILTER SIDEBAR ---
const FilterContent = ({
  openSections,
  toggleSection,
  handleFilterChange,
  activeFilters,
  activeDistricts,
  educationTypes,
}) => {
  return (
    <div className="space-y-4">
      {/* 1. Tingkat Pendidikan (DINAMIS) */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => toggleSection("type")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-[15px]">
            Tingkat Pendidikan
          </span>
          {openSections.type ? (
            <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          )}
        </button>
        {openSections.type && (
          <div className="pb-4 space-y-3">
            {educationTypes && educationTypes.length > 0 ? (
              educationTypes.map((item) => (
                <label
                  key={item}
                  className="flex items-center space-x-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={activeFilters.type.includes(item)}
                    onChange={(e) =>
                      handleFilterChange("type", item, e.target.checked)
                    }
                    className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 text-orange-600 focus:ring-orange-500 dark:focus:ring-orange-400 cursor-pointer"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200">
                    {item}
                  </span>
                </label>
              ))
            ) : (
              <p className="text-xs text-gray-400 italic">
                Tidak ada data tipe pendidikan
              </p>
            )}
          </div>
        )}
      </div>

      {/* 2. Filter Kecamatan */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => toggleSection("districts")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-[15px]">
            Kecamatan
          </span>
          {openSections.districts ? (
            <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          )}
        </button>

        {openSections.districts && (
          <div className="pb-4">
            {activeDistricts && activeDistricts.length > 0 ? (
              <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                {activeDistricts.map((district) => (
                  <label
                    key={district}
                    className="flex items-center space-x-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={activeFilters.districts?.includes(district)}
                      onChange={(e) =>
                        handleFilterChange(
                          "districts",
                          district,
                          e.target.checked,
                        )
                      }
                      className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 text-orange-600 focus:ring-orange-500 dark:focus:ring-orange-400 cursor-pointer"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 capitalize">
                      {district.toLowerCase()}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <div className="p-6 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-slate-800/50 flex flex-col items-center justify-center text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Pilih <strong>Kota/Kabupaten</strong> di pencarian atas untuk
                  melihat kecamatan.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default function OrganizationPage() {
  const { locale } = useLang();
  // Data Master
  const [allOrganizations, setAllOrganizations] = useState([]);
  const [filteredOrganizations, setFilteredOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  // --- STATE PENCARIAN & LOKASI ---
  const [openLocation, setOpenLocation] = useState(false);
  const [locationValue, setLocationValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDistricts, setActiveDistricts] = useState([]);

  // --- STATE FILTER ---
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [openSections, setOpenSections] = useState({
    type: true,
    policy: true,
    districts: true,
  });

  const [activeFilters, setActiveFilters] = useState({
    type: [],
    policy: [],
    districts: [],
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    if (locationValue) {
      const selectedCityData = indonesiaLocations.find(
        (loc) => loc.city.toLowerCase() === locationValue.toLowerCase(),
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

  const handleFilterChange = (category, value, isChecked) => {
    setActiveFilters((prev) => {
      const current = prev[category] || [];
      if (isChecked) {
        return { ...prev, [category]: [...current, value] };
      } else {
        return {
          ...prev,
          [category]: current.filter((item) => item !== value),
        };
      }
    });
  };

  // --- 1. FETCHING DATA & INITIALIZATION ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [orgRes, jobsRes] = await Promise.all([
          fetch(`/${locale}/api/organization`),
          fetch(`/${locale}/api/interships`),
        ]);

        let orgData = [];
        let jobData = [];

        if (orgRes.ok) {
          const allOrgs = await orgRes.json();
          // Filter hanya yang statusnya Pendidikan
          orgData = allOrgs.filter((org) => org.status === "Pendidikan");
        } else {
          // Fallback Mock Data
          orgData = [
            {
              id: 1,
              name: "Universitas Indonesia",
              type: "Universitas",
              status: "Pendidikan",
              logo: "/images/ui.webp",
              addresses: [{ detail: "Depok, Jawa Barat" }],
              total_alumni: 1200,
              total_active_interns: 150,
              internship_policies: ["Onsite"],
            },
            {
              id: 2,
              name: "SMK Telkom Bandung",
              type: "Sekolah Menengah Kejuruan",
              status: "Pendidikan",
              logo: "/images/smk.webp",
              addresses: [{ detail: "Bandung, Jawa Barat" }],
              total_alumni: 300,
              total_active_interns: 50,
              internship_policies: ["Hybrid"],
            },
          ];
        }

        if (jobsRes.ok) {
          jobData = await jobsRes.json();
        }

        const vacancyCounts = {};
        jobData.forEach((job) => {
          if (job.organization_id) {
            vacancyCounts[job.organization_id] =
              (vacancyCounts[job.organization_id] || 0) + 1;
          }
        });

        const mergedOrganizations = orgData.map((org) => ({
          ...org,
          slug: slugify(org.name), // Tambahkan slug
          calculated_vacancies: vacancyCounts[org.id] || 0,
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

  // --- LOGIKA BARU: Extract Dynamic Types ---
  const availableEducationTypes = useMemo(() => {
    if (!allOrganizations.length) return [];
    const types = allOrganizations
      .map((org) => org.type)
      .filter((type) => type !== null && type !== undefined && type !== "");
    return [...new Set(types)].sort();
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

  // --- 2. FILTERING LOGIC ---
  useEffect(() => {
    let result = allOrganizations;

    // A. Search
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter((org) =>
        org.name.toLowerCase().includes(lowerTerm),
      );
    }

    // B. Lokasi
    if (locationValue) {
      const lowerLoc = locationValue.toLowerCase();
      result = result.filter((org) =>
        org.addresses?.some((addr) =>
          addr.detail.toLowerCase().includes(lowerLoc),
        ),
      );
    }

    // C. Kecamatan
    if (activeFilters.districts && activeFilters.districts.length > 0) {
      result = result.filter((org) =>
        org.addresses?.some((addr) => {
          const addressDetail = addr.detail.toLowerCase();
          return activeFilters.districts.some((district) =>
            addressDetail.includes(district.toLowerCase()),
          );
        }),
      );
    }

    // D. Tipe
    if (activeFilters.type.length > 0) {
      result = result.filter((org) =>
        activeFilters.type.some((filterType) => org.type === filterType),
      );
    }

    setFilteredOrganizations(result);
  }, [searchTerm, locationValue, activeFilters, allOrganizations]);

  const getLogoUrl = (org) => {
    if (org?.logo && org.logo.trim() !== "") {
      return org.logo;
    }
    return "/images/company.webp";
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans pb-10 transition-colors duration-300">
      {/* --- SEARCH BAR SECTION --- */}
      <div className="bg-white dark:bg-slate-900 sticky top-0 z-40 border-b border-gray-100 dark:border-gray-800 shadow-sm md:shadow-none md:static transition-colors">
        <div className="max-w-7xl mx-auto p-4 md:py-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 group-focus-within:text-orange-500 dark:group-focus-within:text-orange-400 transition-colors" />
              <Input
                placeholder="Cari Nama Instansi..."
                className="pl-10 h-11 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:ring-orange-500 hover:bg-white dark:hover:bg-slate-750 transition-all w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative md:w-1/3 group">
              <Popover open={openLocation} onOpenChange={setOpenLocation}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={openLocation}
                    className="w-full justify-between h-11 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 font-normal px-3 transition-colors"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <MapPin
                        className={`w-5 h-5 flex-shrink-0 ${
                          openLocation
                            ? "text-orange-500"
                            : "text-gray-400 dark:text-gray-500"
                        }`}
                      />
                      <span className="truncate">
                        {locationValue
                          ? locationOptions.find(
                              (loc) =>
                                loc.value.toLowerCase() ===
                                locationValue.toLowerCase(),
                            )?.label
                          : "Pilih Kota / Kabupaten"}
                      </span>
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50 dark:text-gray-400" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[300px] p-0 bg-white dark:bg-slate-900 border dark:border-slate-700"
                  align="start"
                >
                  <Command className="dark:bg-slate-900">
                    <CommandInput
                      placeholder="Cari kota..."
                      className="dark:text-gray-100 dark:placeholder:text-gray-500"
                    />
                    <CommandList className="dark:bg-slate-900">
                      <CommandEmpty className="dark:text-gray-400 py-6 text-center text-sm">
                        Kota tidak ditemukan.
                      </CommandEmpty>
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
                            className="dark:text-gray-200 dark:aria-selected:bg-slate-800"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                locationValue.toLowerCase() ===
                                  loc.value.toLowerCase()
                                  ? "opacity-100"
                                  : "opacity-0",
                              )}
                            />
                            <div className="flex flex-col text-left">
                              <span className="font-medium">{loc.label}</span>
                              <span className="text-[10px] text-gray-400 dark:text-gray-500">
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 md:mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
            Instansi Pendidikan{" "}
            <span className="text-orange-600 dark:text-orange-500">
              Terverifikasi
            </span>
          </h1>

          {/* TOGGLE VIEW BUTTONS */}
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-900 p-1 rounded-lg border border-gray-200 dark:border-slate-800 w-fit self-end md:self-auto">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-8 w-10 p-0 transition-all",
                viewMode === "grid"
                  ? "bg-white shadow-sm text-orange-600 dark:bg-slate-800 dark:text-orange-400"
                  : "text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300",
              )}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-8 w-10 p-0 transition-all",
                viewMode === "list"
                  ? "bg-white shadow-sm text-orange-600 dark:bg-slate-800 dark:text-orange-400"
                  : "text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300",
              )}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* --- SIDEBAR FILTER --- */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 self-start h-fit z-10">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm px-4 transition-colors">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                activeDistricts={activeDistricts}
                educationTypes={availableEducationTypes}
              />
              <div className="p-4 border-t border-gray-100 dark:border-gray-800 text-center">
                <Button
                  variant="link"
                  className="text-xs text-orange-600 dark:text-orange-400"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationValue("");
                    setActiveFilters({ type: [], policy: [], districts: [] });
                  }}
                >
                  Reset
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
                className="w-full flex gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200"
              >
                <Filter className="w-4 h-4" /> Filter Organisasi
              </Button>
            </div>

            {loading && (
              <div className="text-center py-10 space-y-2">
                <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mx-auto"></div>
                <p className="text-gray-500 dark:text-gray-400">
                  Memuat data instansi...
                </p>
              </div>
            )}

            {!loading && filteredOrganizations.length === 0 && (
              <div className="text-center py-10 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-slate-900">
                <p className="text-gray-500 dark:text-gray-400">
                  Tidak ada instansi yang sesuai kriteria pencarian.
                </p>
                <Button
                  variant="link"
                  className="mt-2 text-orange-600 dark:text-orange-400"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationValue("");
                    setActiveFilters({ type: [], policy: [], districts: [] });
                  }}
                >
                  Hapus Filter
                </Button>
              </div>
            )}

            <div
              className={cn(
                "grid gap-4",
                viewMode === "grid"
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1",
              )}
            >
              {filteredOrganizations.map((org) => (
                <Link
                  key={org.id}
                  href={`/education-institutions/${org.slug}-${org.id}`}
                  className="block h-full"
                  prefetch={false}
                >
                  <Card
                    className={cn(
                      "group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50 py-0",
                      viewMode === "grid"
                        ? "h-full flex flex-col"
                        : "flex flex-col md:flex-row md:items-center",
                    )}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                    <CardContent
                      className={cn(
                        "flex relative w-full",
                        viewMode === "grid"
                          ? "flex-col h-full py-5"
                          : "flex-col md:flex-row md:items-center md:py-6 gap-4 md:gap-6",
                      )}
                    >
                      {/* Logo Area */}
                      <div
                        className={cn(
                          "flex shrink-0 relative z-20 pointer-events-none items-center",
                          viewMode === "grid"
                            ? "items-start gap-4 mb-5"
                            : "gap-4 md:w-1/3",
                        )}
                      >
                        <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 border border-gray-100 rounded-xl overflow-hidden bg-white p-0.5 flex items-center justify-center shadow-sm dark:bg-slate-950 dark:border-slate-800">
                          <img
                            src={getLogoUrl(org)}
                            alt={org.name}
                            className="w-full h-full object-contain rounded-lg"
                            onError={(e) => {
                              e.target.src = "/images/company.webp";
                              e.target.onerror = null;
                            }}
                          />
                        </div>

                        <div className="flex flex-col min-w-0 justify-center">
                          <div className="pr-2 mb-1">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 dark:text-slate-500">
                              {org.type}
                            </span>
                            <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors line-clamp-1 dark:text-white dark:group-hover:text-orange-400">
                              {org.name}
                            </h2>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-gray-600 mt-1 dark:text-gray-400">
                            <MapPin className="w-4 h-4 flex-shrink-0 text-orange-500 dark:text-orange-500" />
                            <span className="truncate max-w-[220px] leading-tight">
                              {org.addresses?.[0]?.detail ||
                                "Lokasi belum tersedia"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Info & Policy Area */}
                      <div
                        className={cn(
                          "flex flex-wrap gap-2 relative z-20 pointer-events-none",
                          viewMode === "grid" ? "mb-4" : "flex-1",
                        )}
                      >
                        {org.internship_policies?.map((policy, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 rounded-sm border border-gray-200 dark:border-gray-700"
                          >
                            {policy}
                          </span>
                        ))}
                      </div>

                      {/* Grid Mode Separator */}
                      {viewMode === "grid" && (
                        <div className="border-t border-gray-100 dark:border-slate-800"></div>
                      )}

                      {/* Stats Area */}
                      <div
                        className={cn(
                          "flex justify-between items-center relative z-30",
                          viewMode === "grid"
                            ? "mt-2"
                            : "md:w-auto md:border-l md:border-gray-100 md:pl-6 dark:md:border-slate-800",
                        )}
                      >
                        <div
                          className={cn(
                            "flex flex-wrap items-center gap-x-4 gap-y-1",
                            viewMode === "list"
                              ? "md:flex-col md:items-end md:gap-y-2"
                              : "",
                          )}
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-600 dark:text-gray-400">
                            <Briefcase className="w-4 h-4 text-orange-500" />
                            <span>
                              {org.calculated_vacancies || 0} Lowongan
                            </span>
                          </div>

                          {viewMode === "grid" && (
                            <span className="text-gray-300 hidden sm:inline dark:text-slate-700">
                              •
                            </span>
                          )}

                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 dark:text-gray-400">
                            <Users className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                            <span>{org.total_active_interns || 0} Aktif</span>
                          </div>

                          {viewMode === "grid" && (
                            <span className="text-gray-300 hidden sm:inline dark:text-slate-700">
                              •
                            </span>
                          )}

                          <div
                            className={cn(
                              "flex items-center gap-1.5 text-[11px] font-medium text-gray-500 dark:text-gray-400",
                              viewMode === "list" ? "hidden md:flex" : "",
                            )}
                          >
                            <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-500" />
                            <span>{org.total_alumni || 0} Alumni</span>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-400 hover:text-orange-500 hover:bg-transparent p-0 dark:text-slate-500 dark:hover:text-orange-400 ml-4"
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
            className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="relative w-[85%] max-w-[320px] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-slate-950">
              <h2 className="font-bold text-gray-800 dark:text-gray-100 text-lg">
                Filter Organisasi
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMobileFilter(false)}
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 px-6">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                activeDistricts={activeDistricts}
                educationTypes={availableEducationTypes}
              />
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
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
