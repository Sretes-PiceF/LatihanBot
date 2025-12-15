"use client";

import { useEffect, useState } from "react";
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

// Data Dummy Lokasi
const indonesiaLocations = [
  { value: "Jakarta", label: "Jakarta" },
  { value: "Bandung", label: "Bandung" },
  { value: "Surabaya", label: "Surabaya" },
  { value: "Yogyakarta", label: "Yogyakarta" },
  { value: "Malang", label: "Malang" },
  { value: "Bali", label: "Bali" },
];

// --- KOMPONEN FILTER SIDEBAR ---
const FilterContent = ({ openSections, toggleSection, handleFilterChange }) => {
  return (
    <div className="space-y-4">
      {/* 1. Tipe Organisasi */}
      <div className="border-b border-gray-200">
        <button
          onClick={() => toggleSection("type")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            TIngkat Pendidikan
          </span>
          {openSections.type ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        {openSections.type && (
          <div className="pb-4 space-y-3">
            {["Universitas", "Sekolah Menengah Kejuruan"].map((item) => (
              <label
                key={item}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  onChange={(e) =>
                    handleFilterChange("type", item, e.target.checked)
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

      {/* 2. Kebijakan Magang */}
      {/* <div className="border-b border-gray-200 lg:last:border-none">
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
      </div> */}
    </div>
  );
};

export default function OrganizationPage() {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- STATE PENCARIAN & LOKASI ---
  const [openLocation, setOpenLocation] = useState(false);
  const [locationValue, setLocationValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // --- STATE FILTER ---
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [openSections, setOpenSections] = useState({
    type: true,
    policy: true,
  });

  const [activeFilters, setActiveFilters] = useState({
    type: [],
    policy: [],
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleFilterChange = (category, value, isChecked) => {
    setActiveFilters((prev) => {
      const current = prev[category];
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

  // --- FETCHING & MERGING DATA ---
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
          // FILTER: Hanya ambil yang statusnya "Tempat Magang"
          orgData = allOrgs.filter((org) => org.status === "Pendidikan");
        } else {
          // Fallback Mock
          orgData = [
            {
              id: 1,
              name: "Glints",
              type: "Perusahaan",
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
          ];
        }

        if (jobsRes.ok) {
          jobData = await jobsRes.json();
        } else {
          jobData = [{ id: 101, organization_id: 1 }];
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
        }));

        setOrganizations(mergedOrganizations);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Gagal memuat data organisasi.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // --- FILTERING LOGIC ---
  const filteredOrganizations = organizations.filter((org) => {
    const matchSearch = org.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchLocation = locationValue
      ? org.addresses?.some((addr) =>
          addr.detail.toLowerCase().includes(locationValue.toLowerCase())
        )
      : true;

    const matchType =
      activeFilters.type.length === 0 ||
      activeFilters.type.some((filter) =>
        org.type.toLowerCase().includes(filter.toLowerCase())
      );

    const matchPolicy =
      activeFilters.policy.length === 0 ||
      activeFilters.policy.some((filter) =>
        org.internship_policies?.includes(filter)
      );

    return matchSearch && matchLocation && matchType && matchPolicy;
  });

  // --- HELPER LOGO URL (UPDATED) ---
  const getLogoUrl = (org) => {
    // Jika data logo ada dan tidak kosong, gunakan itu
    if (org?.logo && org.logo.trim() !== "") {
      return org.logo;
    }
    // Jika tidak, gunakan default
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
                placeholder="Cari Nama Perusahaan"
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
                        {locationValue || "Semua Lokasi"}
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
                    <CommandInput placeholder="Cari lokasi..." />
                    <CommandList>
                      <CommandEmpty>Lokasi tidak ditemukan.</CommandEmpty>
                      <CommandGroup>
                        <CommandItem
                          value=""
                          onSelect={() => {
                            setLocationValue("");
                            setOpenLocation(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              locationValue === "" ? "opacity-100" : "opacity-0"
                            )}
                          />
                          Semua Lokasi
                        </CommandItem>
                        {indonesiaLocations.map((loc) => (
                          <CommandItem
                            key={loc.value}
                            value={loc.value}
                            onSelect={(currentValue) => {
                              setLocationValue(
                                currentValue === locationValue.toLowerCase()
                                  ? ""
                                  : loc.value
                              );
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
                            {loc.label}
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

      {/* --- CONTENT AREA --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          Daftar Instansi Pendidikan{" "}
          <span className="text-orange-600">Terverifikasi</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* --- SIDEBAR FILTER --- */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 self-start h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm px-4">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
              />
            </div>
          </aside>

          {/* --- MAIN GRID DATA --- */}
          <main className="lg:col-span-3">
            {/* Tombol Filter Mobile */}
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
                  Tidak ada organisasi yang sesuai kriteria.
                </p>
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

                    <CardContent className="p-5 pl-7 flex flex-col h-full relative">
                      {/* HEADER INFO */}
                      <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                        <div className="w-12 h-12 flex-shrink-0 border border-gray-100 rounded-lg overflow-hidden bg-white p-1 flex items-center justify-center shadow-sm mb-2">
                          <img
                            src={getLogoUrl(org)}
                            alt={org.name}
                            className="w-full h-full object-contain"
                            // Handler Error: Jika gambar rusak (404), ganti ke default
                            onError={(e) => {
                              e.target.src = "/images/company.png";
                              e.target.onerror = null; // Mencegah loop
                            }}
                          />
                        </div>

                        <div className="flex flex-col min-w-0 justify-center">
                          <div className="pr-2 mb-1">
                            <h2 className="text-[17px] font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors line-clamp-1">
                              {org.name}
                            </h2>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] text-gray-500 font-semibold uppercase tracking-wide">
                            Alamat Utama
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-600 mt-0.5">
                            <MapPin className="w-3 h-3 flex-shrink-0 text-orange-500" />
                            <span className="truncate max-w-[200px] leading-tight">
                              {org.addresses?.[0]?.detail ||
                                "Lokasi belum tersedia"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-100 my-1"></div>

                      {/* FOOTER CARD - STATS */}
                      <div className="flex justify-between items-center mt-3 relative z-30">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {/* 1. Lowongan (DYNAMIC) */}
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-600">
                            <Briefcase className="w-3.5 h-3.5 text-orange-500" />
                            <span>
                              {org.calculated_vacancies || 0} Lowongan
                            </span>
                          </div>

                          <span className="text-gray-300 hidden sm:inline">
                            •
                          </span>

                          {/* 2. Magang Aktif */}
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
                            <Users className="w-3.5 h-3.5 text-gray-400" />
                            <span>{org.total_active_interns || 0} Aktif</span>
                          </div>

                          <span className="text-gray-300 hidden sm:inline">
                            •
                          </span>

                          {/* 3. Alumni */}
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                            <span>{org.total_alumni || 0} Alumni</span>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-gray-400 hover:text-orange-500 hover:bg-transparent p-0"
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
