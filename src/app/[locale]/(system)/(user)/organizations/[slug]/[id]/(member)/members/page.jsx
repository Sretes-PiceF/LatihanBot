"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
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
  LayoutGrid,
  List,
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
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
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
  const params = useParams();

  // Ambil ID organisasi dan paksa jadi Number agar matching-nya akurat
  const orgId = params?.id ? Number(params.id) : null;

  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState([]);
  const [locationValue, setLocationValue] = useState("");
  const [openLocation, setOpenLocation] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [viewMode, setViewMode] = useState("grid");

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

  // --- LOGIKA FETCHING GABUNGAN (FIXED FOR RAW ARRAY API) ---
  useEffect(() => {
    const fetchData = async () => {
      if (!orgId) return;
      setLoading(true);
      try {
        // 1. Ambil data Roles (Handle Raw Array atau Status Object)
        const resRoles = await fetch(
          `/${locale}/api/roles?organizationId=${orgId}`,
        );
        const rolesJson = await resRoles.json();
        // Cek apakah response itu array langsung atau dibungkus .data
        const rolesList = Array.isArray(rolesJson)
          ? rolesJson
          : rolesJson.data || [];

        // 2. Ambil data Users (Handle Raw Array atau Status Object)
        const resUsers = await fetch(`/${locale}/api/users`);
        const usersJson = await resUsers.json();
        const usersList = Array.isArray(usersJson)
          ? usersJson
          : usersJson.data || [];

        console.log("Roles fetched:", rolesList);
        console.log("Users fetched:", usersList);

        // 3. Gabungkan Data (Join Logic)
        const combined = rolesList
          .filter((roleItem) => Number(roleItem.organizationId) === orgId)
          .map((roleItem) => {
            const profile = usersList.find(
              (u) => Number(u.id) === Number(roleItem.userId),
            );

            if (!profile) return null;

            return {
              ...profile,
              organizationRole: roleItem.role,
              slug: slugify(profile.name),
            };
          })
          .filter(Boolean);

        setMembers(combined);
      } catch (err) {
        console.error("Gagal memuat data anggota:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [orgId, locale]);

  // --- DATA LOCATIONS ---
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
    return members.filter((m) => {
      const q = searchTerm.toLowerCase();
      const matchesSearch =
        !searchTerm ||
        m.name?.toLowerCase().includes(q) ||
        m.institution?.toLowerCase().includes(q);
      const matchesCity =
        !locationValue || m.city?.toLowerCase() === locationValue.toLowerCase();
      const matchesCategory =
        activeFilters.category === "Semua Jenjang" ||
        m.category === activeFilters.category;
      const matchesDistrict =
        activeFilters.districts.length === 0 ||
        activeFilters.districts.includes(m.district);
      const matchesSkills =
        activeFilters.skills.length === 0 ||
        m.skills?.some((s) => activeFilters.skills.includes(s));
      const matchesStatus =
        activeFilters.status.length === 0 ||
        activeFilters.status.includes(m.status);

      return (
        matchesSearch &&
        matchesCity &&
        matchesCategory &&
        matchesDistrict &&
        matchesSkills &&
        matchesStatus
      );
    });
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
      {/* SEARCH BAR */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100 dark:bg-slate-900 dark:border-slate-800">
        <div className="max-w-7xl mx-auto p-4 md:py-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500" />
              <Input
                placeholder="Cari anggota dalam organisasi..."
                className="pl-10 h-11 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-100"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative md:w-1/3">
              <Popover open={openLocation} onOpenChange={setOpenLocation}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between h-11 dark:bg-slate-900 dark:border-slate-700 dark:text-gray-200"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <MapPin
                        className={cn(
                          "w-5 h-5",
                          openLocation ? "text-orange-500" : "text-gray-400",
                        )}
                      />
                      <span className="truncate">
                        {locationValue || "Pilih Kota"}
                      </span>
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[300px] p-0 bg-white dark:bg-slate-900 dark:border-slate-800">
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
                            {loc.label}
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
        {/* Title & View Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
            Anggota & Talent <span className="text-orange-600">Organisasi</span>
          </h1>
          <div className="flex items-center bg-gray-100 dark:bg-slate-900 p-1 rounded-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-8 px-3",
                viewMode === "grid"
                  ? "bg-white shadow-sm text-orange-600"
                  : "text-gray-500",
              )}
            >
              <LayoutGrid size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-8 px-3",
                viewMode === "list"
                  ? "bg-white shadow-sm text-orange-600"
                  : "text-gray-500",
              )}
            >
              <List size={16} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          <aside className="hidden lg:block lg:col-span-1 sticky top-24">
            <div className="bg-white rounded-lg border p-4 dark:bg-slate-900 dark:border-slate-800">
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
            </div>
          </aside>

          <main className="lg:col-span-3 w-full">
            {loading ? (
              <p className="text-center py-20 animate-pulse text-gray-500">
                Memuat data anggota...
              </p>
            ) : filteredMembers.length === 0 ? (
              <div className="text-center py-20 border-2 border-dashed rounded-xl dark:border-slate-800">
                <p className="text-gray-500">Tidak ada anggota ditemukan.</p>
                <p className="text-[10px] text-gray-400 mt-2">
                  Roles found: {members.length} | OrgID: {orgId}
                </p>
              </div>
            ) : (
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
                    className="group relative border shadow-sm hover:shadow-lg transition-all rounded-xl overflow-hidden dark:bg-slate-900 dark:border-slate-800"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500"></div>
                    <CardContent
                      className={cn(
                        "pl-6 py-4 flex flex-col h-full",
                        viewMode === "list"
                          ? "md:flex-row md:items-center"
                          : "",
                      )}
                    >
                      <Link
                        href={`/members/${member.slug}/${member.id}`}
                        className="absolute inset-0 z-10" prefetch={false}
                      />
                      <div className="flex gap-4 items-center flex-1 min-w-0 relative z-20 pointer-events-none">
                        <img
                          src={member.avatar}
                          className="h-14 w-14 rounded-full object-cover border"
                          alt=""
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h2 className="font-bold truncate dark:text-gray-100">
                              {member.name}
                            </h2>
                            <span className="text-[10px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider dark:bg-blue-900/30">
                              {member.organizationRole}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 truncate">
                            {member.institution}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
                            <MapPin size={12} className="text-orange-500" />
                            {member.district}, {member.city}
                          </div>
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
    </div>
  );
}
