"use client";

import React, { useState, useEffect } from "react";
import {
  Check,
  ChevronsUpDown,
  Settings2,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { detectMailFields } from "@/utils/mail-utils";

export default function DynamicMailFields({
  content,
  orgId,
  locale,
  values,
  onChange,
}) {
  const [members, setMembers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [organizations, setOrganizations] = useState([]); // Daftar organisasi tujuan
  const [myOrgData, setMyOrgData] = useState(null); // State untuk maganghub_active_org
  const [openMember, setOpenMember] = useState(false);
  const [openOrg, setOpenOrg] = useState(false);

  // Deteksi semua field unik
  const fields = detectMailFields(content);

  // Identifikasi kategori field untuk "Organisasi Penerima" (org dan organization)
  const hasOrgFields = fields.some(
    (f) =>
      f === "org" ||
      f.startsWith("org.") ||
      f === "organization" ||
      f.startsWith("organization."),
  );

  // Identifikasi kategori field untuk "Organisasi Saya" (my_org)
  const hasMyOrgFields = fields.some(
    (f) => f === "my_org" || f.startsWith("my_org."),
  );

  // 1. Ambil data master (Member, Group, List Org)
  useEffect(() => {
    if (!orgId) return;

    fetch(`/${locale}/api/users?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setMembers(data.data || []));
    fetch(`/${locale}/api/groups?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setGroups(data.data || []));

    // Ambil daftar organisasi jika ada variabel {{org}} atau {{organization}}
    if (hasOrgFields) {
      fetch(`/${locale}/api/organization`)
        .then((res) => res.json())
        .then((data) =>
          setOrganizations(Array.isArray(data) ? data : data.data || []),
        );
    }
  }, [orgId, locale, hasOrgFields]);

  // 2. Ambil data Organisasi Saya (localStorage)
  useEffect(() => {
    const stored = localStorage.getItem("maganghub_active_org");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setMyOrgData(parsed);
      } catch (e) {
        console.error("Error parsing my_org:", e);
      }
    }
  }, []);

  // 3. LOGIKA AUTO-FILL untuk {{ my_org }} (Organisasi Pengirim/Aktif)
  useEffect(() => {
    if (!myOrgData || !hasMyOrgFields) return;

    let isChanged = false;
    const newValues = { ...values };

    fields.forEach((field) => {
      if (field === "my_org" && !newValues[field]) {
        newValues[field] = myOrgData.name || "";
        isChanged = true;
      }
      if (field.startsWith("my_org.") && !newValues[field]) {
        const prop = field.split(".")[1];
        newValues[field] = myOrgData[prop] || "";
        isChanged = true;
      }
    });

    if (isChanged) {
      onChange(newValues);
    }
  }, [myOrgData, fields]);

  if (fields.length === 0) return null;

  const updateValue = (key, val) => {
    onChange((prev) => ({ ...prev, [key]: val }));
  };

  // Fungsi khusus untuk menangani pemilihan organisasi penerima (Mengisi {{org}} dan {{organization}})
  const handleOrgChange = (selectedOrgId) => {
    const org = organizations.find(
      (o) => String(o.id) === String(selectedOrgId),
    );
    if (!org) return;

    const newValues = { ...values };
    fields.forEach((field) => {
      // Handle alias {{org}}
      if (field === "org") {
        newValues[field] = org.name || "";
      }
      if (field.startsWith("org.")) {
        const prop = field.split(".")[1];
        newValues[field] = org[prop] || "";
      }

      // Handle full {{organization}}
      if (field === "organization") {
        newValues[field] = org.name || "";
      }
      if (field.startsWith("organization.")) {
        const prop = field.split(".")[1];
        newValues[field] = org[prop] || "";
      }
    });

    newValues["_selected_org_id"] = selectedOrgId;
    onChange(newValues);
    setOpenOrg(false);
  };

  return (
    <div className="p-6 bg-white border border-orange-100 rounded-xl shadow-sm space-y-4 font-sans text-black">
      <div className="flex items-center gap-2 text-orange-600">
        <Settings2 size={18} />
        <span className="text-xs font-bold uppercase tracking-widest">
          Lengkapi Data Variabel
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* INDIKATOR AUTO FILL MY_ORG */}
        {hasMyOrgFields && (
          <div className="md:col-span-2 flex items-center gap-2 bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-emerald-700">
            <ShieldCheck size={16} />
            <p className="text-[10px] font-bold uppercase tracking-tight">
              Variabel Pengirim terisi otomatis dari profil aktif.
            </p>
          </div>
        )}

        {/* SELECTOR ORGANISASI PENERIMA (Mengisi {{org}} dan {{organization}}) */}
        {hasOrgFields && (
          <div className="space-y-1.5 md:col-span-2 bg-orange-50/50 p-3 rounded-lg border border-orange-100">
            <Label className="text-[10px] font-black text-orange-600 uppercase tracking-widest flex items-center gap-2">
              <Building2 size={12} /> Sumber Data Organisasi Penerima
            </Label>
            <Popover open={openOrg} onOpenChange={setOpenOrg}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  disabled={true}
                  className="w-full justify-between bg-white border-orange-200 h-9 disabled:opacity-50 text-xs text-black"
                >
                  {values["_selected_org_id"]
                    ? organizations.find(
                        (o) =>
                          String(o.id) === String(values["_selected_org_id"]),
                      )?.name
                    : "Pilih Organisasi Penerima untuk isi otomatis..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[400px] p-0" align="start">
                <Command>
                  <CommandInput placeholder="Cari organisasi..." />
                  <CommandList>
                    <CommandEmpty>Tidak ditemukan.</CommandEmpty>
                    <CommandGroup>
                      {organizations.map((o) => (
                        <CommandItem
                          key={o.id}
                          onSelect={() => handleOrgChange(o.id)}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              String(values["_selected_org_id"]) ===
                                String(o.id)
                                ? "opacity-100"
                                : "opacity-0",
                            )}
                          />
                          {o.name}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        )}

        {fields.map((field) => {
          // JANGAN RENDER INPUT UNTUK VARIABEL OTOMATIS
          if (
            field === "org" ||
            field.startsWith("org.") ||
            field === "organization" ||
            field.startsWith("organization.") ||
            field === "my_org" ||
            field.startsWith("my_org.")
          )
            return null;

          return (
            <div key={field} className="space-y-1.5">
              <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                {field.replace(/_/g, " ")}
              </Label>

              {field === "member_name" ? (
                <Popover open={openMember} onOpenChange={setOpenMember}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between h-auto min-h-9 border bg-white text-black"
                    >
                      <div className="flex flex-wrap gap-1">
                        {(values[field] || []).length > 0 ? (
                          values[field].map((name) => (
                            <Badge
                              key={name}
                              className="bg-orange-100 text-orange-700 text-[10px] border-none uppercase font-bold"
                            >
                              {name}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-slate-400 text-xs">
                            Pilih Member...
                          </span>
                        )}
                      </div>
                      <ChevronsUpDown className="h-3 w-3 opacity-50 shrink-0" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="p-0 w-64" align="start">
                    <Command>
                      <CommandInput placeholder="Cari member..." />
                      <CommandList>
                        <CommandEmpty>Member tidak ditemukan.</CommandEmpty>
                        <CommandGroup>
                          {members.map((m) => {
                            const name = m.name || m.username;
                            const currentSelected = values[field] || [];
                            return (
                              <CommandItem
                                key={m.id}
                                onSelect={() => {
                                  const next = currentSelected.includes(name)
                                    ? currentSelected.filter((i) => i !== name)
                                    : [...currentSelected, name];
                                  updateValue(field, next);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    currentSelected.includes(name)
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {name}
                              </CommandItem>
                            );
                          })}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              ) : field === "group_name" ? (
                <Select
                  value={values[field] || ""}
                  onValueChange={(v) => updateValue(field, v)}
                >
                  <SelectTrigger className="border bg-white h-9 text-xs text-black">
                    <SelectValue placeholder="Pilih Group..." />
                  </SelectTrigger>
                  <SelectContent>
                    {groups.map((g) => (
                      <SelectItem key={g.id} value={g.title}>
                        {g.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field === "table_members" ? (
                <div className="text-[10px] text-slate-400 italic p-3 border border-dashed rounded-lg bg-slate-50 leading-relaxed">
                  Tabel otomatis dihasilkan dari daftar member yang dipilih di
                  atas.
                </div>
              ) : (
                <Input
                  className="h-9 border text-xs text-black focus:ring-orange-500"
                  placeholder={`Isi ${field}...`}
                  value={values[field] || ""}
                  onChange={(e) => updateValue(field, e.target.value)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
