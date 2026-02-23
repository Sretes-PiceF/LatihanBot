"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLang } from "@/components/LanguageProvider";

// --- IMPORT SHADCN SELECT ---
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
  ClipboardList,
  Check,
  ChevronsUpDown,
  X,
  Laptop,
  Building,
  Users,
  UserCheck,
  Target,
  LayoutGrid, // Icon Baru
  List, // Icon Baru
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

// --- KOMPONEN FILTER ---
const FilterContent = ({
  openSections,
  toggleSection,
  districts,
  selectedCityName,
  lastUpdatedOptions,
  locationTypeOptions,
  handleFilterChange,
  activeFilters,
  categories,
  t, // Tambahkan t sebagai props
}) => {
  return (
    <div className="space-y-0">
      {/* 1. Urutkan */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("priority")}
          className="w-full flex justify-between items-center py-4 transition-colors hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <span className="font-semibold text-gray-700 text-[15px] dark:text-gray-200">
            {t("internships.filters.sort.label")}
          </span>
          {openSections.priority ? (
            <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          )}
        </button>
        {openSections.priority && (
          <div className="pb-5 pt-0">
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                className="h-8 text-xs rounded-full border-orange-500 text-orange-600 bg-orange-50 hover:bg-orange-100 hover:text-orange-700 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300 dark:hover:bg-orange-900/40"
              >
                {t("internships.filters.sort.relevant")}
              </Button>
              <Button
                variant="outline"
                className="h-8 text-xs rounded-full border-gray-300 text-gray-600 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-800 dark:bg-transparent"
              >
                {t("internships.filters.sort.newest")}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 2. Filter Kategori */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("category")}
          className="w-full flex justify-between items-center py-4 transition-colors hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <span className="font-semibold text-gray-700 text-[15px] dark:text-gray-200">
            {t("internships.filters.category.label")}
          </span>
          {openSections.category ? (
            <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          )}
        </button>

        {openSections.category && (
          <div className="pb-5 pt-0">
            <Select
              value={activeFilters.category || "Semua Bidang"}
              onValueChange={(val) =>
                handleFilterChange("category", val, true, true)
              }
            >
              <SelectTrigger className="w-full h-10 bg-white border-gray-300 focus:ring-orange-500 dark:bg-slate-950 dark:border-slate-700 dark:text-gray-200">
                <SelectValue
                  placeholder={t("internships.filters.category.placeholder")}
                />
              </SelectTrigger>
              <SelectContent className="dark:bg-slate-950 dark:border-slate-800">
                {categories.map((cat, idx) => (
                  <SelectItem
                    key={idx}
                    value={cat}
                    className="dark:text-gray-200 dark:focus:bg-slate-800"
                  >
                    {cat === "Semua Bidang"
                      ? t("internships.filters.category.all")
                      : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* 3. Filter Kecamatan */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("district")}
          className="w-full flex justify-between items-center py-4 transition-colors hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <div className="text-left">
            <span className="font-semibold text-gray-700 text-[15px] block dark:text-gray-200">
              {t("internships.filters.district.label")}
            </span>
          </div>
          {openSections.district ? (
            <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          )}
        </button>

        {openSections.district && (
          <div className="pb-4">
            {selectedCityName && districts.length > 0 ? (
              <div className="space-y-3 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent pr-2 custom-scrollbar">
                {districts.map((district, idx) => (
                  <label
                    key={idx}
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
                      className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer dark:border-slate-600 dark:bg-slate-950 dark:checked:bg-orange-600"
                    />
                    <span className="text-sm text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-200">
                      {district}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 bg-gray-50 rounded-lg border border-dashed border-gray-200 dark:bg-slate-900/50 dark:border-slate-700">
                {!selectedCityName ? (
                  <p className="text-xs text-gray-500 px-4 dark:text-gray-400">
                    {t("internships.filters.district.empty_hint")}
                  </p>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t("internships.filters.district.not_found")}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. Filter General (Last Updated & Work Policy) */}
      {[
        {
          id: "lastUpdated",
          title: t("internships.filters.updated.label"),
          items: lastUpdatedOptions,
          type: "radio",
        },
        {
          id: "workPolicy",
          title: t("internships.filters.policy.label"),
          items: locationTypeOptions,
          type: "checkbox",
        },
      ].map((section) => (
        <div
          key={section.id}
          className="border-b border-gray-200 lg:last:border-none dark:border-slate-800 transition-colors"
        >
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex justify-between items-center py-4 transition-colors hover:bg-gray-50 dark:hover:bg-slate-800/50"
          >
            <span className="font-semibold text-gray-700 text-[15px] dark:text-gray-200">
              {section.title}
            </span>
            {openSections[section.id] ? (
              <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            )}
          </button>
          {openSections[section.id] && (
            <div className="pb-4 space-y-3">
              {section.items.map((item, idx) => {
                const label = typeof item === "string" ? item : item.label;
                const value = typeof item === "string" ? item : item.value;
                const isChecked =
                  section.type === "radio"
                    ? activeFilters[section.id] === value
                    : activeFilters[section.id]?.includes(value);

                return (
                  <label
                    key={idx}
                    className="flex items-center space-x-3 cursor-pointer group"
                  >
                    <input
                      type={section.type}
                      name={section.id}
                      checked={isChecked || false}
                      onChange={(e) => {
                        if (section.type === "radio") {
                          handleFilterChange(section.id, value, true, true);
                        } else {
                          handleFilterChange(
                            section.id,
                            value,
                            e.target.checked,
                          );
                        }
                      }}
                      className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer dark:border-slate-600 dark:bg-slate-950 dark:checked:bg-orange-600"
                    />
                    <span className="text-sm text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-200">
                      {label}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default function InternshipsPage() {
  const { t, locale } = useLang();
  const [allInternships, setAllInternships] = useState([]);
  const [filteredInternships, setFilteredInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- STATE VIEW MODE (GRID / LIST) ---
  const [viewMode, setViewMode] = useState("grid");

  // --- STATE SEARCH & LOCATION ---
  const [searchTerm, setSearchTerm] = useState("");
  const [openLocation, setOpenLocation] = useState(false);
  const [locationValue, setLocationValue] = useState("");
  const [activeDistricts, setActiveDistricts] = useState([]);

  // --- STATE FILTER SIDEBAR ---
  const [activeFilters, setActiveFilters] = useState({
    category: "Semua Bidang",
    districts: [],
    workPolicy: [],
    lastUpdated: "",
  });

  // State untuk Toggle Accordion Sidebar
  const [openSections, setOpenSections] = useState({
    priority: true,
    category: true,
    district: true,
    lastUpdated: true,
    workPolicy: true,
  });
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // --- 1. FETCH DATA ---
  useEffect(() => {
    const getLowongan = async () => {
      try {
        const res = await fetch(`/${locale}/api/interships`);
        let data = [];
        if (!res.ok) {
          // Fallback Mock Data
          data = [
            {
              id: 1,
              organization_id: 1,
              company_name: "Glints",
              company_logo: "/images/glints.webp",
              title: "Software Engineer (Intern)",
              category: "Technology",
              stipend: null,
              work_location: "Klojen, Malang, Jawa Timur",
              location_type: "Onsite",
              posted_at: new Date().toISOString(),
              is_premium: true,
              is_hot: true,
              is_hiring: true,
              skills_required: ["React", "Node.js"],
              quota: 5,
              total_applicants: 10,
              total_hired: 2,
            },
            {
              id: 2,
              organization_id: 2,
              company_name: "Tokopedia",
              company_logo: "/images/tokopedia.webp",
              title: "Marketing Intern",
              category: "Marketing",
              stipend: "Rp 3.000.000",
              work_location: "Jakarta Selatan",
              location_type: "Hybrid",
              posted_at: new Date().toISOString(),
              is_premium: false,
              is_hot: false,
              is_hiring: true,
              skills_required: ["SEO", "Content"],
              quota: 2,
              total_applicants: 20,
              total_hired: 2,
            },
          ];
        } else {
          data = await res.json();
        }

        // TAMBAHKAN PROSES INI:
        const processedData = data.map((job) => ({
          ...job,
          slug: slugify(job.title), // Membuat slug dari title
        }));

        setAllInternships(processedData);
        setFilteredInternships(processedData);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    getLowongan();
  }, []);

  // --- EXTRACT CATEGORIES (DYNAMIC) ---
  const availableCategories = useMemo(() => {
    if (!allInternships.length) return ["Semua Bidang"];
    const uniqueCats = [
      ...new Set(allInternships.map((item) => item.category).filter(Boolean)),
    ].sort();
    return ["Semua Bidang", ...uniqueCats];
  }, [allInternships]);

  // --- 2. UPDATE LIST KECAMATAN ---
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

  // --- 3. FILTERING LOGIC ---
  useEffect(() => {
    let result = allInternships;

    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(lowerTerm) ||
          job.company_name.toLowerCase().includes(lowerTerm) ||
          job.skills_required?.some((skill) =>
            skill.toLowerCase().includes(lowerTerm),
          ),
      );
    }

    if (locationValue) {
      const lowerCity = locationValue.toLowerCase();
      result = result.filter((job) =>
        job.work_location?.toLowerCase().includes(lowerCity),
      );
    }

    if (activeFilters.category && activeFilters.category !== "Semua Bidang") {
      result = result.filter((job) => job.category === activeFilters.category);
    }

    if (activeFilters.districts.length > 0) {
      result = result.filter((job) =>
        activeFilters.districts.some((dist) =>
          job.work_location?.toLowerCase().includes(dist.toLowerCase()),
        ),
      );
    }

    if (activeFilters.workPolicy.length > 0) {
      result = result.filter((job) =>
        activeFilters.workPolicy.includes(job.location_type),
      );
    }

    if (activeFilters.lastUpdated) {
      const now = new Date();
      result = result.filter((job) => {
        const postedDate = new Date(job.posted_at);
        const diffHours = (now - postedDate) / (1000 * 60 * 60);

        switch (activeFilters.lastUpdated) {
          case t("internships.filters.updated.last_24h"):
            return diffHours <= 24;
          case t("internships.filters.updated.last_week"):
            return diffHours <= 24 * 7;
          case t("internships.filters.updated.last_month"):
            return diffHours <= 24 * 30;
          default:
            return true;
        }
      });
    }

    setFilteredInternships(result);
  }, [searchTerm, locationValue, activeFilters, allInternships, t]);

  // --- HANDLER UI ---
  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleFilterChange = (category, value, isChecked, isRadio = false) => {
    setActiveFilters((prev) => {
      if (isRadio) {
        return { ...prev, [category]: value };
      } else {
        const current = prev[category] || [];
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

  // --- OPTIONS DATA & HELPERS ---
  const locationOptions = useMemo(() => {
    return indonesiaLocations
      .map((loc) => ({
        value: loc.city,
        label: `${loc.city}`,
        fullLabel: `${loc.type} ${loc.city}, ${loc.province}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  const lastUpdatedOptions = [
    t("internships.filters.updated.last_24h"),
    t("internships.filters.updated.last_week"),
    t("internships.filters.updated.last_month"),
    t("internships.filters.updated.anytime"),
  ];

  const locationTypeOptions = [
    { label: t("internships.filters.policy.onsite"), value: "Onsite" },
    { label: t("internships.filters.policy.hybrid"), value: "Hybrid" },
    { label: t("internships.filters.policy.remote"), value: "Remote" },
  ];

  const getTimeAgo = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.ceil(Math.abs(now - date) / (1000 * 60 * 60));
    return diffHours < 24
      ? t("internships.card.time.hours_ago").replace("{count}", diffHours)
      : t("internships.card.time.days_ago").replace(
          "{count}",
          Math.ceil(diffHours / 24),
        );
  };

  const getLogoUrl = (job) => {
    if (job?.company_logo && job.company_logo.trim() !== "")
      return job.company_logo;
    return "/images/company.webp";
  };

  const getLocationTypeBadge = (type) => {
    switch (type) {
      case "Remote":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      case "Hybrid":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      default:
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans pb-10 dark:bg-slate-950 transition-colors duration-300">
      {/* --- SEARCH BAR SECTION --- */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm md:shadow-none md:static dark:bg-slate-900 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto p-4 md:py-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500 transition-colors" />
              <Input
                placeholder={t("internships.search.placeholder")}
                className="pl-10 h-11 bg-gray-50 border-gray-200 focus-visible:ring-orange-500 hover:bg-white transition-all w-full dark:bg-slate-900 dark:border-slate-700 dark:text-gray-100 dark:placeholder:text-gray-500 dark:hover:bg-slate-800"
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
                    className="w-full justify-between h-11 bg-gray-50 border-gray-200 hover:bg-white text-gray-600 font-normal px-3 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-200 dark:hover:bg-slate-800"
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
                                locationValue.toLowerCase(),
                            )?.label
                          : t("internships.search.location_placeholder")}
                      </span>
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50 dark:text-gray-400" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[300px] p-0 bg-white dark:bg-slate-900 dark:border-slate-800"
                  align="start"
                >
                  <Command className="dark:bg-slate-900">
                    <CommandInput
                      placeholder={t("internships.search.search_city")}
                      className="dark:text-gray-200"
                    />
                    <CommandList>
                      <CommandEmpty className="dark:text-gray-400">
                        {t("internships.search.city_not_found")}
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
                            className="dark:aria-selected:bg-slate-800 dark:text-gray-200"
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

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 md:mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
            {t("internships.title.main")}{" "}
            <span className="text-orange-600 dark:text-orange-500">
              {t("internships.title.highlight")}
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
          {/* SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 self-start h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm px-4 dark:bg-zinc-900 dark:border-slate-800">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                districts={activeDistricts}
                selectedCityName={locationValue}
                lastUpdatedOptions={lastUpdatedOptions}
                locationTypeOptions={locationTypeOptions}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                categories={availableCategories}
                t={t}
              />
              <div className="p-4 border-t border-gray-100 dark:border-slate-800 text-center transition-colors">
                <Button
                  variant="link"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationValue("");
                    setActiveFilters({
                      category: "Semua Bidang",
                      districts: [],
                      workPolicy: [],
                      lastUpdated: "",
                    });
                  }}
                  className="text-orange-600 mt-2 dark:text-orange-400"
                >
                  {t("internships.filters.reset")}
                </Button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="lg:col-span-3 w-full">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(true)}
                className="w-full flex gap-2 border-gray-300 bg-white  text-gray-700 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-200 dark:hover:bg-slate-800"
              >
                <Filter className="w-4 h-4" /> {t("internships.filters.title")}
              </Button>
            </div>

            {loading && (
              <p className="text-center text-gray-500 py-10 animate-pulse dark:text-gray-400">
                {t("internships.status.loading")}
              </p>
            )}

            {!loading && filteredInternships.length === 0 && (
              <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-800">
                <p className="text-gray-500 dark:text-gray-400">
                  {t("internships.status.not_found")}
                </p>
                <Button
                  variant="link"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationValue("");
                    setActiveFilters({
                      category: "Semua Bidang",
                      districts: [],
                      workPolicy: [],
                      lastUpdated: "",
                    });
                  }}
                  className="text-orange-600 mt-2 dark:text-orange-400"
                >
                  {t("internships.filters.reset")}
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
              {filteredInternships.map((job) => (
                <Card
                  key={job.id}
                  className={cn(
                    "group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer dark:bg-zinc-900 dark:border-slate-800 dark:hover:shadow-slate-900/50",
                    viewMode === "grid"
                      ? "h-full flex flex-col"
                      : "flex flex-col md:flex-row md:items-center",
                  )}
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                  <CardContent
                    className={cn(
                      "pl-6 md:pl-7 flex relative w-full",
                      viewMode === "grid"
                        ? "flex-col h-full"
                        : "flex-row gap-6 md:gap-8",
                    )}
                  >
                    <Link
                      href={`/jobs/${job.slug}/${job.id}`}
                      rel="noopener noreferrer"
                      className="absolute inset-0 z-10"
                      prefetch={false}
                    />

                    {/* --- MODE LIST --- */}
                    {viewMode === "list" ? (
                      <div className="flex flex-col md:flex-row w-full items-start md:items-stretch gap-6">
                        {/* 1. KIRI: LOGO + PERUSAHAAN + LOKASI */}
                        <div className="flex flex-col items-center text-center w-full md:w-32 shrink-0 relative z-20 pointer-events-none">
                          <div className="w-16 h-16 flex-shrink-0 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center dark:bg-slate-950 dark:border-slate-800 mb-3">
                            <img
                              src={getLogoUrl(job)}
                              alt="logo"
                              className="w-full h-full object-contain p-2 rounded-lg"
                            />
                          </div>
                          <div className="flex flex-col items-center w-full">
                            <div className="flex items-center gap-1 max-w-full">
                              <span className="text-[13px] font-bold text-gray-800 truncate dark:text-gray-200">
                                {job.company_name || "Perusahaan"}
                              </span>
                              {job.is_premium && (
                                <CheckCircle2 className="w-3 h-3 text-blue-500 shrink-0" />
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1 dark:text-gray-400">
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate max-w-[120px]">
                                {job.work_location}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* 2. TENGAH: KATEGORI + NAMA LOWONGAN + TAGS/SKILLS */}
                        <div className="flex-1 flex flex-col relative z-20">
                          {job.category && (
                            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block dark:text-gray-500">
                              {job.category}
                            </span>
                          )}
                          <h2 className="text-[17px] md:text-lg font-bold text-gray-900 capitalize leading-tight mb-3 dark:text-gray-100">
                            {job.title}
                          </h2>
                          <div className="flex flex-wrap gap-2">
                            {job.location_type && (
                              <span
                                className={cn(
                                  "px-2 py-1 rounded-sm flex items-center gap-1 text-[10px] font-medium",
                                  getLocationTypeBadge(job.location_type),
                                )}
                              >
                                {job.location_type === "Remote" ||
                                job.location_type === "Hybrid" ? (
                                  <Laptop className="w-3 h-3" />
                                ) : (
                                  <Building className="w-3 h-3" />
                                )}
                                {job.location_type}
                              </span>
                            )}
                            {job.skills_required
                              ?.slice(0, 3)
                              .map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase text-[10px] font-bold border border-gray-200 dark:bg-slate-800 dark:text-gray-300 dark:border-slate-700"
                                >
                                  {skill}
                                </span>
                              ))}
                          </div>
                          <div className="mt-4 flex items-center gap-2">
                            {job.quota !== undefined && job.quota !== null && (
                              <div className="group/stats relative flex items-center">
                                {/* Tampilan Angka Sederhana */}
                                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 border border-gray-200 text-[11px] font-semibold text-gray-500 cursor-help hover:bg-gray-100 hover:text-gray-700 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-700 dark:hover:text-gray-200">
                                  <Users className="w-3 h-3" />
                                  <span>
                                    {job.total_applicants || 0} /{" "}
                                    {job.total_hired || 0} / {job.quota || 0}
                                  </span>
                                </div>

                                {/* Badge Detail (Muncul di SAMPING KANAN saat Hover) */}
                                <div className="absolute left-full top-10 -translate-y-full ml-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in slide-in-from-bottom-1 zoom-in-95 duration-200">
                                  <div className="bg-white border border-gray-200 rounded-lg shadow-xl p-3 text-xs space-y-2 dark:bg-slate-900 dark:border-slate-700">
                                    <h4 className="font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 pb-1 dark:border-slate-800 mb-2">
                                      {t("internships.card.stats.title")}
                                    </h4>

                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                        <Users className="w-3 h-3 text-blue-500" />
                                        {t("internships.card.stats.processing")}
                                      </span>
                                      <span className="font-bold text-gray-900 dark:text-white">
                                        {job.total_applicants}
                                      </span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                        <UserCheck className="w-3 h-3 text-green-500" />
                                        {t("internships.card.stats.hired")}
                                      </span>
                                      <span className="font-bold text-gray-900 dark:text-white">
                                        {job.total_hired}
                                      </span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                        <Target className="w-3 h-3 text-orange-500" />
                                        {t("internships.card.stats.quota")}
                                      </span>
                                      <span className="font-bold text-gray-900 dark:text-white">
                                        {job.quota}
                                      </span>
                                    </div>

                                    {/* Progress */}
                                    <div className="pt-1">
                                      <div className="w-full bg-gray-100 rounded-full h-1.5 dark:bg-slate-800">
                                        <div
                                          className="bg-green-500 h-1.5 rounded-full"
                                          style={{
                                            width: `${Math.min(
                                              ((job.total_hired || 0) /
                                                (job.quota || 1)) *
                                                100,
                                              100,
                                            )}%`,
                                          }}
                                        />
                                      </div>
                                      <p className="text-[10px] text-right text-gray-400 mt-1">
                                        {job.quota - job.total_hired > 0
                                          ? t(
                                              "internships.card.stats.remaining",
                                            ).replace(
                                              "{count}",
                                              job.quota - job.total_hired,
                                            )
                                          : t("internships.card.stats.full")}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                            {/* Akhir Fitur Statistik */}

                            {job.is_hiring && (
                              <div className="hidden sm:flex items-center w-15 gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                                <ClipboardList className="w-3 h-3" />
                                <span>{t("internships.card.active")}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 3. KANAN: GAJI (ATAS), KUOTA (TENGAH), JAM & BOOKMARK (BAWAH) */}
                        <div className="flex flex-col items-end justify-between w-full md:w-auto shrink-0 relative z-30">
                          {/* Pojok Kanan Atas: Gaji */}
                          <div className="mb-2">
                            {job.stipend ? (
                              <span className="text-[14px] font-semibold text-[#0086b3] whitespace-nowrap bg-blue-50 px-3 py-1 rounded-md dark:bg-blue-900/30 dark:text-blue-300">
                                {job.stipend}
                              </span>
                            ) : (
                              <span className="text-[12px] font-medium text-gray-400 whitespace-nowrap dark:text-gray-500">
                                {t("internships.card.salary_hidden")}
                              </span>
                            )}
                          </div>

                          {/* Tengah Kanan: Kuota */}

                          {/* Pojok Kanan Bawah: Jam & Bookmark */}
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] text-gray-400 font-medium dark:text-gray-500 whitespace-nowrap">
                              {getTimeAgo(job.posted_at)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-colors dark:text-gray-500 dark:hover:text-orange-400 dark:hover:bg-orange-900/20"
                            >
                              <Bookmark className="w-5 h-5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* --- MODE GRID (ORIGINAL LOGIC) --- */
                      <div className="flex flex-col w-full">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 relative z-20 pointer-events-none gap-1 sm:gap-0">
                          <div className="pr-4">
                            {job.category && (
                              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block dark:text-gray-500">
                                {job.category}
                              </span>
                            )}
                            <h2 className="text-[16px] md:text-[17px] font-bold text-gray-900 capitalize leading-tight line-clamp-2 dark:text-gray-100">
                              {job.title}
                            </h2>
                          </div>
                          {job.stipend ? (
                            <span className="text-[13px] md:text-[14px] font-semibold text-[#0086b3] whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-md dark:bg-blue-900/30 dark:text-blue-300">
                              {job.stipend}
                            </span>
                          ) : (
                            <span className="text-[12px] md:text-[13px] font-medium text-gray-400 whitespace-nowrap dark:text-gray-500">
                              {t("internships.card.salary_hidden")}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-2 mb-4 relative z-20 pointer-events-none">
                          <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                            {job.is_premium && (
                              <span className="bg-[#fff4e5] text-[#d97706] px-2 py-1 rounded-sm border border-[#fde68a] dark:bg-orange-900/30">
                                {t("internships.card.premium")}
                              </span>
                            )}
                            {job.location_type && (
                              <span
                                className={cn(
                                  "px-2 py-1 rounded-sm flex items-center gap-1",
                                  getLocationTypeBadge(job.location_type),
                                )}
                              >
                                {job.location_type === "Remote" ||
                                job.location_type === "Hybrid" ? (
                                  <Laptop className="w-3 h-3" />
                                ) : (
                                  <Building className="w-3 h-3" />
                                )}
                                {job.location_type}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
                            {job.skills_required?.[0] && (
                              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm uppercase border border-gray-200 dark:bg-slate-800 dark:text-gray-300">
                                {job.skills_required[0]}
                              </span>
                            )}
                            {job.skills_required?.length > 1 && (
                              <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-sm border border-gray-200 dark:bg-slate-800 dark:text-gray-400">
                                +{job.skills_required.length - 1}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-3 mt-auto mb-4 relative z-20 pointer-events-none">
                          <div className="w-10 h-10 flex-shrink-0 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center dark:bg-slate-950 dark:border-slate-800">
                            <img
                              src={getLogoUrl(job)}
                              alt="logo"
                              className="w-full h-full object-contain rounded-lg"
                            />
                          </div>
                          <div className="flex flex-col min-w-0 justify-center">
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-bold text-gray-800 truncate dark:text-gray-200">
                                {job.company_name || "Perusahaan"}
                              </span>
                              {job.is_premium && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5 dark:text-gray-400">
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate">
                                {job.work_location}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-gray-100 my-1 dark:border-slate-800"></div>

                        <div className="flex justify-between items-center mt-3 relative z-30">
                          <div className="flex items-center gap-2">
                            {job.quota !== undefined && job.quota !== null && (
                              <div className="group/stats relative flex items-center justify-center">
                                {/* Tampilan Angka Sederhana */}
                                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-gray-50 border border-gray-200 text-[11px] font-semibold text-gray-500 cursor-help hover:bg-gray-100 hover:text-gray-700 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400 dark:hover:bg-slate-700 dark:hover:text-gray-200">
                                  <Users className="w-3 h-3" />
                                  <span>
                                    {job.total_applicants || 0} /{" "}
                                    {job.total_hired || 0} / {job.quota || 0}
                                  </span>
                                </div>

                                {/* Badge Detail (Muncul saat Hover) */}
                                <div className="absolute bottom-full left-0 mb-2 hidden group-hover/stats:block w-48 z-50 animate-in fade-in zoom-in-95 duration-200">
                                  <div className="bg-white border border-gray-200 rounded-lg shadow-xl p-3 text-xs space-y-2 dark:bg-slate-900 dark:border-slate-700">
                                    <h4 className="font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 pb-1 dark:border-slate-800 mb-2">
                                      {t("internships.card.stats.title")}
                                    </h4>

                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                        <Users className="w-3 h-3 text-blue-500" />{" "}
                                        {t("internships.card.stats.processing")}
                                      </span>
                                      <span className="font-bold text-gray-900 dark:text-white">
                                        {job.total_applicants}
                                      </span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                        <UserCheck className="w-3 h-3 text-green-500" />{" "}
                                        {t("internships.card.stats.hired")}
                                      </span>
                                      <span className="font-bold text-gray-900 dark:text-white">
                                        {job.total_hired}
                                      </span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                        <Target className="w-3 h-3 text-orange-500" />{" "}
                                        {t("internships.card.stats.quota")}
                                      </span>
                                      <span className="font-bold text-gray-900 dark:text-white">
                                        {job.quota}
                                      </span>
                                    </div>

                                    {/* Progress Bar Sederhana */}
                                    <div className="pt-1">
                                      <div className="w-full bg-gray-100 rounded-full h-1.5 dark:bg-slate-800">
                                        <div
                                          className="bg-green-500 h-1.5 rounded-full"
                                          style={{
                                            width: `${Math.min(
                                              ((job.total_hired || 0) /
                                                (job.quota || 1)) *
                                                100,
                                              100,
                                            )}%`,
                                          }}
                                        ></div>
                                      </div>
                                      <p className="text-[10px] text-right text-gray-400 mt-1">
                                        {job.quota - job.total_hired > 0
                                          ? t(
                                              "internships.card.stats.remaining",
                                            ).replace(
                                              "{count}",
                                              job.quota - job.total_hired,
                                            )
                                          : t("internships.card.stats.full")}
                                      </p>
                                    </div>
                                  </div>
                                  {/* Segitiga Panah Tooltip */}
                                  <div className="w-2.5 h-2.5 bg-white border-r border-b border-gray-200 transform rotate-45 absolute left-4 -bottom-1 dark:bg-slate-900 dark:border-slate-700"></div>
                                </div>
                              </div>
                            )}
                            {/* Akhir Fitur Statistik */}

                            {job.is_hiring && (
                              <div className="hidden sm:flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-sm text-[10px] font-bold dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
                                <ClipboardList className="w-3 h-3" />
                                <span>{t("internships.card.active")}</span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-gray-400 font-medium">
                              {getTimeAgo(job.posted_at)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-gray-400"
                            >
                              <Bookmark className="w-5 h-5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* MOBILE FILTER (ORIGINAL) */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="relative w-[85%] max-w-[320px] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 dark:bg-slate-900">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50 dark:bg-slate-900 dark:border-slate-800">
              <h2 className="font-bold text-gray-800 text-lg dark:text-gray-100">
                {t("internships.filters.title")}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMobileFilter(false)}
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                districts={activeDistricts}
                selectedCityName={locationValue}
                lastUpdatedOptions={lastUpdatedOptions}
                locationTypeOptions={locationTypeOptions}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                categories={availableCategories}
                t={t}
              />
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-slate-800">
              <Button
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                onClick={() => setShowMobileFilter(false)}
              >
                {t("internships.filters.apply")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
