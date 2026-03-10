"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// --- UI COMPONENTS ---
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

// --- ICONS ---
import {
  MapPin,
  Bookmark,
  Search,
  ChevronUp,
  ChevronDown,
  Filter,
  GraduationCap,
  Briefcase,
  ChevronsUpDown,
  Check,
  X,
  School,
  Clock,
  BookOpen,
  UserCheck,
  LayoutGrid, // Icon baru
  List, // Icon baru
} from "lucide-react";

// --- DATA SOURCE ---
import { indonesiaLocations } from "@/data/indonesia-locations";
import { useLang } from "@/components/LanguageProvider";

const STANDARD_STATUSES = ["Siap Magang", "Siap Magang (PKL)", "Sedang Magang"];

const slugify = (text) => {
  if (!text) return "user";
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
  handleFilterChange,
  activeFilters,
  categories,
  locationValue,
  activeDistricts,
  skillsList,
  statusList,
}) => {
  return (
    <div className="space-y-0">
      {/* Jenjang Pendidikan */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("category")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-[15px]">
            Jenjang Pendidikan
          </span>
          {openSections.category ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {openSections.category && (
          <div className="pb-5 pt-0">
            <Select
              value={activeFilters.category}
              onValueChange={(val) =>
                handleFilterChange("category", val, true, true)
              }
            >
              <SelectTrigger className="w-full h-10 bg-white dark:bg-slate-950 dark:border-slate-700">
                <SelectValue placeholder="Semua Jenjang" />
              </SelectTrigger>
              <SelectContent className="dark:bg-slate-950 dark:border-slate-800">
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Kecamatan */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("district")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-[15px]">
            Kecamatan
          </span>
          {openSections.district ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {openSections.district && (
          <div className="pb-4">
            {!locationValue ? (
              <p className="text-xs text-gray-500 italic p-4 bg-gray-50 dark:bg-slate-900/50 rounded-lg border border-dashed">
                Pilih Kota di atas untuk melihat kecamatan.
              </p>
            ) : (
              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                {activeDistricts.map((dist) => (
                  <label
                    key={dist}
                    className="flex items-center space-x-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={activeFilters.districts?.includes(dist)}
                      onChange={(e) =>
                        handleFilterChange("districts", dist, e.target.checked)
                      }
                      className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 dark:bg-slate-950"
                    />
                    <span className="text-sm text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-200">
                      {dist}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Skill */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("skills")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-[15px]">
            Skill / Minat
          </span>
          {openSections.skills ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {openSections.skills && (
          <div className="pb-4 space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
            {skillsList.map((skill) => (
              <label
                key={skill}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={activeFilters.skills?.includes(skill)}
                  onChange={(e) =>
                    handleFilterChange("skills", skill, e.target.checked)
                  }
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-200">
                  {skill}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Status Magang */}
      <div className="border-b border-gray-200 dark:border-slate-800 lg:last:border-none">
        <button
          onClick={() => toggleSection("status")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800/50"
        >
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-[15px]">
            Status Magang
          </span>
          {openSections.status ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {openSections.status && (
          <div className="pb-4 space-y-3">
            {statusList.map((status) => (
              <label
                key={status}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={activeFilters.status?.includes(status)}
                  onChange={(e) =>
                    handleFilterChange("status", status, e.target.checked)
                  }
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-200">
                  {status}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default function MemberSearchPage() {
  const { locale } = useLang();
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState([]); // State untuk data dari API
  const [locationValue, setLocationValue] = useState("");
  const [openLocation, setOpenLocation] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // State baru untuk Mode Tampilan
  const [viewMode, setViewMode] = useState("grid"); // "grid" atau "list"

  const [activeFilters, setActiveFilters] = useState({
    category: "Semua Jenjang",
    districts: [],
    skills: [],
    status: [],
  });

  const [openSections, setOpenSections] = useState({
    category: true,
    district: true,
    skills: true,
    status: true,
  });

  // --- FETCH DATA FROM API ---
  useEffect(() => {
    const fetchMembers = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `/${locale}/api/users?role=member&publicOnly=true`,
        );
        const result = await response.json();
        if (result.status === "success") {
          // TAMBAHKAN PROSES MAPPING SLUG DI SINI
          const dataWithSlugs = result.data.map((member) => ({
            ...member,
            slug: slugify(member.name),
          }));
          setMembers(dataWithSlugs);
        }
      } catch (error) {
        console.error("Gagal memuat data kandidat:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  // --- DATA LOCATIONS FROM @/data/indonesia-locations ---
  const locationOptions = useMemo(() => {
    return indonesiaLocations
      .map((loc) => ({
        value: loc.city,
        label: loc.city,
        fullLabel: `${loc.type} ${loc.city}, ${loc.province}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  const activeDistricts = useMemo(() => {
    if (!locationValue) return [];
    const found = indonesiaLocations.find(
      (l) => l.city.toLowerCase() === locationValue.toLowerCase(),
    );
    return found ? [...found.districts].sort() : [];
  }, [locationValue]);

  const availableSkills = useMemo(() => {
    const skills = new Set();
    members.forEach((m) => m.skills?.forEach((s) => skills.add(s)));
    return Array.from(skills).sort();
  }, [members]);

  // --- FILTER LOGIC ---
  const filteredMembers = useMemo(() => {
    let result = members;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.role_display?.toLowerCase().includes(q) ||
          m.institution?.toLowerCase().includes(q),
      );
    }
    if (locationValue)
      result = result.filter(
        (m) => m.city?.toLowerCase() === locationValue.toLowerCase(),
      );
    if (activeFilters.category !== "Semua Jenjang")
      result = result.filter((m) => m.category === activeFilters.category);
    if (activeFilters.districts.length > 0)
      result = result.filter((m) =>
        activeFilters.districts.includes(m.district),
      );
    if (activeFilters.skills.length > 0)
      result = result.filter((m) =>
        m.skills?.some((s) => activeFilters.skills.includes(s)),
      );
    if (activeFilters.status.length > 0)
      result = result.filter((m) => activeFilters.status.includes(m.status));
    return result;
  }, [searchTerm, locationValue, activeFilters, members]);

  const handleFilterChange = (key, value, isChecked, isSingle = false) => {
    setActiveFilters((prev) => {
      if (isSingle) return { ...prev, [key]: value };
      const current = prev[key] || [];
      return {
        ...prev,
        [key]: isChecked
          ? [...current, value]
          : current.filter((i) => i !== value),
      };
    });
  };

  const toggleSection = (section) =>
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans pb-10 transition-colors duration-300">
      {/* SEARCH BAR SECTION */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm md:shadow-none md:static dark:bg-slate-900 dark:border-slate-800">
        <div className="max-w-7xl mx-auto p-4 md:py-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500 transition-colors" />
              <Input
                placeholder="Cari Kandidat, Skill, atau Sekolah..."
                className="pl-10 h-11 bg-gray-50 border-gray-200 focus-visible:ring-orange-500 hover:bg-white transition-all w-full dark:bg-slate-900 dark:border-slate-700 dark:text-gray-100"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative md:w-1/3">
              <Popover open={openLocation} onOpenChange={setOpenLocation}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between h-11 bg-gray-50 border-gray-200 hover:bg-white text-gray-600 font-normal px-3 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-200"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <MapPin
                        className={cn(
                          "w-5 h-5 flex-shrink-0",
                          openLocation ? "text-orange-500" : "text-gray-400",
                        )}
                      />
                      <span className="truncate">
                        {locationValue || "Pilih Kota / Kabupaten"}
                      </span>
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[300px] p-0 bg-white dark:bg-slate-900 dark:border-slate-800"
                  align="start"
                >
                  <Command className="dark:bg-slate-900">
                    <CommandInput
                      placeholder="Cari kota..."
                      className="dark:text-gray-200"
                    />
                    <CommandList>
                      <CommandEmpty>Kota tidak ditemukan.</CommandEmpty>
                      <CommandGroup className="max-h-[250px] overflow-y-auto">
                        {locationOptions.map((loc) => (
                          <CommandItem
                            key={loc.value}
                            onSelect={() => {
                              setLocationValue(
                                loc.value === locationValue ? "" : loc.value,
                              );
                              setOpenLocation(false);
                              setActiveFilters((p) => ({
                                ...p,
                                districts: [],
                              }));
                            }}
                            className="dark:text-gray-200 dark:aria-selected:bg-slate-800"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                locationValue === loc.value
                                  ? "opacity-100"
                                  : "opacity-0",
                              )}
                            />
                            <div className="flex flex-col">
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

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        {/* Header Title & Toggle Mode */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
            Kandidat & Talent{" "}
            <span className="text-orange-600 dark:text-orange-500">
              Siap Magang
            </span>
          </h1>

          {/* Toggle View Mode Buttons */}
          <div className="flex items-center bg-gray-100 dark:bg-slate-900 p-1 rounded-lg w-fit">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-8 px-3 rounded-md transition-all",
                viewMode === "grid"
                  ? "bg-white dark:bg-slate-800 shadow-sm text-orange-600"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400",
              )}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-8 px-3 rounded-md transition-all",
                viewMode === "list"
                  ? "bg-white dark:bg-slate-800 shadow-sm text-orange-600"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400",
              )}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 self-start h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm px-4 dark:bg-slate-900 dark:border-slate-800">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                categories={["Semua Jenjang", "Siswa", "Mahasiswa", "Umum"]}
                locationValue={locationValue}
                activeDistricts={activeDistricts}
                skillsList={availableSkills}
                statusList={STANDARD_STATUSES}
              />
              <Button
                variant="link"
                className="w-full text-xs text-orange-600 mt-2 mb-4"
                onClick={() => {
                  setSearchTerm("");
                  setLocationValue("");
                  setActiveFilters({
                    category: "Semua Jenjang",
                    districts: [],
                    skills: [],
                    status: [],
                  });
                }}
              >
                Reset Filter
              </Button>
            </div>
          </aside>

          <main className="lg:col-span-3 w-full">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(true)}
                className="w-full flex gap-2 border-gray-300 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-200"
              >
                <Filter className="w-4 h-4" /> Filter Kandidat
              </Button>
            </div>

            {loading ? (
              <p className="text-center py-10 animate-pulse text-gray-500">
                Memuat data kandidat...
              </p>
            ) : filteredMembers.length === 0 ? (
              <div className="text-center py-10 border-2 border-dashed rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-800">
                <p className="text-gray-500">Tidak ada kandidat ditemukan.</p>
              </div>
            ) : (
              // Mengubah grid pembungkus berdasarkan viewMode
              <div
                className={cn(
                  "grid gap-4",
                  viewMode === "grid"
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1",
                )}
              >
                {filteredMembers.map((member) => (
                  <Card
                    key={member.id}
                    className="group relative border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl bg-white overflow-hidden cursor-pointer h-full flex flex-col dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400"></div>

                    <CardContent
                      className={cn(
                        "pl-6 md:pl-7 flex flex-col h-full relative",
                        // Jika mode list, ubah padding bottom agar tidak terlalu rapat
                        viewMode === "list" ? "py-0" : "pt-0 pb-0",
                      )}
                    >
                      <Link
                        href={`/members/${member.slug}-${member.id}`}
                        className="absolute inset-0 z-10"
                        prefetch={false}
                      />

                      {/* Header: Category & Status */}
                      <div className="flex justify-between items-start mb-3 relative z-20 pointer-events-none">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          {member.category === "Siswa" ? (
                            <School size={12} />
                          ) : member.category === "Mahasiswa" ? (
                            <GraduationCap size={12} />
                          ) : (
                            <Briefcase size={12} />
                          )}
                          {member.category}
                        </span>
                        <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100 dark:bg-orange-900/30 dark:border-orange-800 dark:text-orange-400">
                          {member.status}
                        </span>
                      </div>

                      {/* Info pembungkus utama untuk mode List */}
                      <div
                        className={cn(
                          "flex relative z-20 pointer-events-none gap-4",
                          viewMode === "list"
                            ? "flex-col md:flex-row md:items-center"
                            : "flex-col",
                        )}
                      >
                        {/* Avatar & Identitas */}
                        <div className="flex gap-4 flex-1 min-w-0">
                          <div
                            className={cn(
                              "flex-shrink-0",
                              viewMode === "list" ? "h-16 w-16" : "h-14 w-14",
                            )}
                          >
                            <img
                              src={member.avatar}
                              alt={member.name}
                              className="h-full w-full rounded-full object-cover border border-gray-100 dark:border-slate-800"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2
                              className={cn(
                                "font-bold text-gray-900 truncate group-hover:text-orange-600 transition-colors dark:text-gray-100 dark:hover:text-orange-400",
                                viewMode === "list" ? "text-lg" : "text-[17px]",
                              )}
                            >
                              {member.name}
                            </h2>
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                              {member.role_display}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1 truncate">
                              <BookOpen size={12} className="text-orange-500" />{" "}
                              {member.institution} • {member.level}
                            </p>
                          </div>
                        </div>

                        {/* Skills (Diposisikan berbeda jika mode list) */}
                        <div
                          className={cn(
                            "flex flex-wrap gap-2 relative z-20 pointer-events-none",
                            viewMode === "list"
                              ? "md:max-w-[40%] md:justify-end"
                              : "mb-4",
                          )}
                        >
                          {member.skills?.slice(0, 3).map((s, i) => (
                            <span
                              key={i}
                              className="bg-gray-100 text-gray-600 px-2 py-1 rounded-sm text-[10px] font-medium border border-gray-200 dark:bg-slate-800 dark:text-gray-400 dark:border-slate-700"
                            >
                              {s}
                            </span>
                          ))}
                          {member.skills?.length > 3 && (
                            <span className="text-[10px] text-gray-400 mt-1">
                              +{member.skills.length - 3} lainnya
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="border-t border-gray-100 my-4 dark:border-slate-800"></div>

                      {/* Footer */}
                      <div className="flex justify-between items-center relative z-30">
                        <div className="flex items-center gap-1 text-[11px] text-gray-400">
                          <MapPin size={12} className="text-orange-500" />
                          <span className="truncate max-w-[150px] md:max-w-none">
                            {member.district}, {member.city}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <Clock size={12} /> {member.updatedAt}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-gray-400 hover:text-orange-500 hover:bg-orange-50 p-0 rounded-full dark:hover:bg-orange-900/20"
                          >
                            <Bookmark className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="relative w-[85%] max-w-[320px] bg-white dark:bg-slate-900 h-full p-6 shadow-2xl animate-in slide-in-from-right overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg dark:text-white">
                Filter Kandidat
              </h2>
              <X
                onClick={() => setShowMobileFilter(false)}
                className="cursor-pointer dark:text-white"
              />
            </div>
            <FilterContent
              openSections={openSections}
              toggleSection={toggleSection}
              handleFilterChange={handleFilterChange}
              activeFilters={activeFilters}
              categories={["Semua Jenjang", "Siswa", "Mahasiswa", "Umum"]}
              locationValue={locationValue}
              activeDistricts={activeDistricts}
              skillsList={availableSkills}
              statusList={STANDARD_STATUSES}
            />
            <Button
              className="w-full mt-8 bg-orange-600 text-white"
              onClick={() => setShowMobileFilter(false)}
            >
              Terapkan Filter
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
