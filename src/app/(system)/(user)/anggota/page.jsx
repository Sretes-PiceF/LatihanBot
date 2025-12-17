"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// --- SHADCN UI MOCKS ---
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
  CheckCircle2,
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
} from "lucide-react";

// --- MOCK DATA LOCATION ---
const INDONESIA_LOCATIONS = [
  {
    city: "Yogyakarta",
    districts: ["Depok", "Sleman", "Gondokusuman", "Kotagede"],
  },
  {
    city: "Bandung",
    districts: ["Coblong", "Bandung Wetan", "Cibiru", "Buahbatu"],
  },
  {
    city: "Jakarta Selatan",
    districts: ["Kebayoran Baru", "Setiabudi", "Tebet", "Cilandak"],
  },
  {
    city: "Surabaya",
    districts: ["Sukolilo", "Gubeng", "Tegalsari", "Wonokromo"],
  },
  { city: "Malang", districts: ["Lowokwaru", "Klojen", "Blimbing", "Sukun"] },
  {
    city: "Semarang",
    districts: ["Banyumanik", "Tembalang", "Semarang Selatan"],
  },
  { city: "Denpasar", districts: ["Denpasar Selatan", "Denpasar Barat"] },
];

// --- MOCK DATA MEMBER (Data Khusus Magang/PKL) ---
const INTERN_DATA = [
  {
    id: 1,
    name: "Muhammad Nur Rosyid",
    role: "Unity Game Developer",
    institution: "Univ. Amikom Yogyakarta",
    level: "Semester 6",
    category: "Mahasiswa",
    skills: ["Unity 3D", "C#", "AR/VR"],
    status: "Mencari Magang", // Replaced "Open to Work"
    avatarUrl:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
    city: "Yogyakarta",
    district: "Depok",
    updatedAt: "Baru saja",
  },
  {
    id: 2,
    name: "Nazhif Azka Fadlillah",
    role: "Siswa RPL (Rekayasa Perangkat Lunak)",
    institution: "SMK Telkom Bandung",
    level: "Kelas 11",
    category: "Siswa",
    skills: ["HTML/CSS", "Basic Unity", "Figma"],
    status: "Butuh Tempat PKL", // Specific for Siswa
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    city: "Bandung",
    district: "Buahbatu",
    updatedAt: "2 jam lalu",
  },
  {
    id: 3,
    name: "Hikma Maulana",
    role: "Backend Engineering Enthusiast",
    institution: "Hacktiv8 Bootcamp",
    level: "Lulusan Bootcamp",
    category: "Umum",
    skills: ["Golang", "PostgreSQL", "Docker"],
    status: "Siap Magang", // General internship readiness
    avatarUrl:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop",
    city: "Jakarta Selatan",
    district: "Setiabudi",
    updatedAt: "1 hari lalu",
  },
  {
    id: 4,
    name: "Malvin Leonardo",
    role: "Mobile App Developer",
    institution: "Binus University",
    level: "Semester 7",
    category: "Mahasiswa",
    skills: ["Flutter", "Dart", "Firebase"],
    status: "Magang Kampus Merdeka", // Specific for Mahasiswa
    avatarUrl:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&h=400&fit=crop",
    city: "Surabaya",
    district: "Sukolilo",
    updatedAt: "3 hari lalu",
  },
  {
    id: 5,
    name: "David Dinhaz",
    role: "UI/UX Designer",
    institution: "Politeknik Negeri Malang",
    level: "Semester 5",
    category: "Mahasiswa",
    skills: ["Figma", "User Research", "Wireframing"],
    status: "Mencari Magang Remote", // Specific preference
    avatarUrl:
      "https://images.unsplash.com/photo-1600486913747-55e5f7137269?w=400&h=400&fit=crop",
    city: "Malang",
    district: "Lowokwaru",
    updatedAt: "1 minggu lalu",
  },
  {
    id: 6,
    name: "Zibril Yuan",
    role: "Web Frontend",
    institution: "SMKN 4 Semarang",
    level: "Kelas 11",
    category: "Siswa",
    skills: ["HTML", "CSS", "JavaScript"],
    status: "Wajib PKL 6 Bulan", // Specific for SMK
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    city: "Semarang",
    district: "Banyumanik",
    updatedAt: "5 jam lalu",
  },
  {
    id: 7,
    name: "Arath Ilustraciones",
    role: "Illustrator & Concept Art",
    institution: "Institut Seni Indonesia",
    level: "Semester 4",
    category: "Mahasiswa",
    skills: ["Photoshop", "Digital Painting"],
    status: "Mencari Magang",
    avatarUrl:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop",
    city: "Denpasar",
    district: "Denpasar Selatan",
    updatedAt: "Kemarin",
  },
  {
    id: 8,
    name: "Rizky Ramadhan",
    role: "Game Designer",
    institution: "Univ. Amikom Yogyakarta",
    level: "Semester 8",
    category: "Mahasiswa",
    skills: ["Game Design", "Level Design", "GDD"],
    status: "Siap Magang (Skripsi)", // Final year student context
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    city: "Yogyakarta",
    district: "Gondokusuman",
    updatedAt: "4 hari lalu",
  },
];

// --- KOMPONEN FILTER SIDEBAR ---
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
    <div className="space-y-4">
      {/* 1. Jenjang Pendidikan (Siswa/Mahasiswa/Umum) */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("category")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px] dark:text-gray-200">
            Jenjang Pendidikan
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
              value={activeFilters.category || "Semua Jenjang"}
              onValueChange={(val) =>
                handleFilterChange("category", val, true, true)
              }
            >
              <SelectTrigger className="w-full h-10 bg-white border-gray-300 focus:ring-orange-500 text-sm">
                <SelectValue placeholder="Pilih Jenjang" />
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

      {/* 2. Kecamatan */}
      <div className="border-b border-gray-200 dark:border-slate-800 transition-colors">
        <button
          onClick={() => toggleSection("district")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            Kecamatan
          </span>
          {openSections.district ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {openSections.district && (
          <div className="pb-4">
            {!locationValue ? (
              <div className="mx-1 p-4 border border-dashed border-gray-300 bg-gray-50 rounded-lg text-center">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Pilih{" "}
                  <span className="font-bold text-gray-700">
                    Kota/Kabupaten
                  </span>{" "}
                  di atas untuk filter kecamatan.
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                {activeDistricts.length > 0 ? (
                  activeDistricts.map((dist) => (
                    <label
                      key={dist}
                      className="flex items-center space-x-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={activeFilters.districts?.includes(dist)}
                        onChange={(e) =>
                          handleFilterChange(
                            "districts",
                            dist,
                            e.target.checked
                          )
                        }
                        className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                      />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">
                        {dist}
                      </span>
                    </label>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 italic">
                    Kecamatan tidak tersedia.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Skill */}
      <div className="border-b border-gray-200 transition-colors">
        <button
          onClick={() => toggleSection("skills")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            Skill / Minat
          </span>
          {openSections.skills ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        {openSections.skills && (
          <div className="pb-4 space-y-3 max-h-[200px] overflow-y-auto custom-scrollbar">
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
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900">
                  {skill}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 4. Status Magang */}
      <div className="border-b border-gray-200 lg:last:border-none transition-colors">
        <button
          onClick={() => toggleSection("status")}
          className="w-full flex justify-between items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-700 text-[15px]">
            Status Magang
          </span>
          {openSections.status ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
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
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900">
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

// --- MAIN PAGE COMPONENT ---
export default function MemberSearchPage() {
  const [allMembers, setAllMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [locationValue, setLocationValue] = useState("");
  const [openLocation, setOpenLocation] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDistricts, setActiveDistricts] = useState([]);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Accordion
  const [openSections, setOpenSections] = useState({
    category: true,
    district: true,
    skills: true,
    status: true,
  });

  // Active Filters
  const [activeFilters, setActiveFilters] = useState({
    category: "Semua Jenjang",
    districts: [],
    skills: [],
    status: [],
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // --- INITIAL LOAD ---
  useEffect(() => {
    setTimeout(() => {
      setAllMembers(INTERN_DATA);
      setFilteredMembers(INTERN_DATA);
      setLoading(false);
    }, 500);
  }, []);

  // --- FILTER OPTIONS ---
  const availableCategories = useMemo(
    () => ["Semua Jenjang", "Siswa", "Mahasiswa", "Umum"],
    []
  );

  const availableSkills = useMemo(() => {
    const skills = new Set();
    allMembers.forEach((m) => m.skills.forEach((s) => skills.add(s)));
    return Array.from(skills).sort();
  }, [allMembers]);

  const availableStatus = useMemo(() => {
    const statuses = new Set();
    allMembers.forEach((m) => statuses.add(m.status));
    return Array.from(statuses).sort();
  }, [allMembers]);

  // --- DISTRICT UPDATE ---
  useEffect(() => {
    if (locationValue) {
      const cityData = INDONESIA_LOCATIONS.find(
        (loc) => loc.city.toLowerCase() === locationValue.toLowerCase()
      );
      setActiveDistricts(cityData ? cityData.districts.sort() : []);
    } else {
      setActiveDistricts([]);
    }
    setActiveFilters((prev) => ({ ...prev, districts: [] }));
  }, [locationValue]);

  // --- FILTER CHANGE HANDLER ---
  const handleFilterChange = (
    category,
    value,
    isChecked,
    isSingleValue = false
  ) => {
    setActiveFilters((prev) => {
      if (isSingleValue) {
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

  // --- FILTER LOGIC ---
  useEffect(() => {
    let result = allMembers;

    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(lowerTerm) ||
          m.role.toLowerCase().includes(lowerTerm) ||
          m.institution.toLowerCase().includes(lowerTerm)
      );
    }

    if (locationValue) {
      result = result.filter(
        (m) => m.city.toLowerCase() === locationValue.toLowerCase()
      );
    }

    if (activeFilters.category && activeFilters.category !== "Semua Jenjang") {
      result = result.filter((m) => m.category === activeFilters.category);
    }

    if (activeFilters.districts && activeFilters.districts.length > 0) {
      result = result.filter((m) =>
        activeFilters.districts.includes(m.district)
      );
    }

    if (activeFilters.skills && activeFilters.skills.length > 0) {
      result = result.filter((m) =>
        m.skills.some((s) => activeFilters.skills.includes(s))
      );
    }

    if (activeFilters.status && activeFilters.status.length > 0) {
      result = result.filter((m) => activeFilters.status.includes(m.status));
    }

    setFilteredMembers(result);
  }, [searchTerm, locationValue, activeFilters, allMembers]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans pb-10">
      {/* --- TOP SEARCH BAR --- */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500 transition-colors" />
              <Input
                placeholder="Cari Kandidat, Skill, atau Sekolah..."
                className="pl-10 h-11 bg-gray-50 border-gray-200 focus-visible:ring-orange-500 hover:bg-white transition-all w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative md:w-1/3">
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
                        {locationValue || "Pilih Kota / Kabupaten"}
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
                      <CommandGroup>
                        {INDONESIA_LOCATIONS.map((loc) => (
                          <CommandItem
                            key={loc.city}
                            value={loc.city}
                            onSelect={(val) => {
                              const newValue =
                                val.toLowerCase() ===
                                locationValue.toLowerCase()
                                  ? ""
                                  : val;
                              const displayValue =
                                INDONESIA_LOCATIONS.find(
                                  (l) =>
                                    l.city.toLowerCase() ===
                                    newValue.toLowerCase()
                                )?.city || "";
                              setLocationValue(displayValue);
                              setOpenLocation(false);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                locationValue.toLowerCase() ===
                                  loc.city.toLowerCase()
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            {loc.city}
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Kandidat & Talent <span className="text-orange-600">Siap Magang</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* --- SIDEBAR --- */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 self-start h-fit z-10">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm px-4">
              <FilterContent
                openSections={openSections}
                toggleSection={toggleSection}
                handleFilterChange={handleFilterChange}
                activeFilters={activeFilters}
                categories={availableCategories}
                locationValue={locationValue}
                activeDistricts={activeDistricts}
                skillsList={availableSkills}
                statusList={availableStatus}
              />
              <div className="p-4 border-t border-gray-100 text-center">
                <Button
                  variant="link"
                  className="text-xs text-orange-600"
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
                  Reset Semua Filter
                </Button>
              </div>
            </div>
          </aside>

          {/* --- MAIN GRID --- */}
          <main className="lg:col-span-3">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(true)}
                className="w-full flex gap-2 border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
              >
                <Filter className="w-4 h-4" /> Filter Kandidat
              </Button>
            </div>

            {loading && (
              <div className="text-center py-10">
                <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                <p className="text-gray-500">Memuat data kandidat...</p>
              </div>
            )}

            {!loading && filteredMembers.length === 0 && (
              <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
                <p className="text-gray-500">
                  Tidak ada kandidat magang yang sesuai.
                </p>
                <Button
                  variant="link"
                  className="mt-2 text-orange-600"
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
                  Hapus Filter
                </Button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMembers.map((member) => (
                <Link
                  key={member.id}
                  href={`/anggota/${member.id}`}
                  className="block h-full"
                >
                  <div className="group relative flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-orange-400 hover:shadow-lg h-full">
                    {/* Orange Side Border */}
                    <div className="absolute left-0 top-0 bottom-0 w-[4px] rounded-l-xl bg-transparent group-hover:bg-orange-600 transition-colors duration-300"></div>

                    {/* Header: Category & Status */}
                    <div className="flex items-center justify-between mb-3 pl-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        {member.category === "Siswa" ? (
                          <School size={12} />
                        ) : member.category === "Mahasiswa" ? (
                          <GraduationCap size={12} />
                        ) : (
                          <Briefcase size={12} />
                        )}
                        {member.category}
                      </span>
                      {/* Status Badge (Green/Orange based on context could be added, here using Orange theme) */}
                      <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-100 truncate max-w-[120px]">
                        {member.status}
                      </span>
                    </div>

                    <div className="pl-2 flex gap-4">
                      <div className="flex-shrink-0">
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="h-14 w-14 rounded-full object-cover border border-gray-100 bg-gray-50"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-1">
                          {member.name}
                        </h3>
                        <p className="text-sm font-medium text-gray-700 truncate">
                          {member.role}
                        </p>
                        <p className="text-xs text-gray-500 truncate mb-1 flex items-center gap-1">
                          <BookOpen size={10} /> {member.institution} •{" "}
                          {member.level}
                        </p>
                        <div className="flex items-center text-xs text-gray-500 mb-3">
                          <MapPin size={12} className="mr-1 text-orange-500" />
                          {member.district}, {member.city}
                        </div>
                      </div>
                    </div>

                    <div className="pl-2 mt-2 mb-4">
                      <div className="flex flex-wrap gap-2">
                        {member.skills.slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-[10px] font-medium text-gray-600 border border-gray-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pl-2 mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
                      <div className="flex items-center gap-1 text-[11px] text-gray-400">
                        <Clock size={12} />
                        <span>Update {member.updatedAt}</span>
                      </div>
                      <Bookmark
                        size={16}
                        className="text-gray-300 hover:text-orange-600 cursor-pointer transition-colors"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* --- MOBILE OVERLAY --- */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="relative w-[85%] max-w-[320px] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h2 className="font-bold text-gray-800 text-lg">
                Filter Kandidat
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
                locationValue={locationValue}
                activeDistricts={activeDistricts}
                skillsList={availableSkills}
                statusList={availableStatus}
              />
            </div>
            <div className="p-4 border-t border-gray-200">
              <Button
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                onClick={() => setShowMobileFilter(false)}
              >
                Terapkan
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
