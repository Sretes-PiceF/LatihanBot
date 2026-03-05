"use client";

import React, { useState, useEffect } from "react";
import { Check, ChevronsUpDown, Settings2, Building2 } from "lucide-react";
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
  const [openMember, setOpenMember] = useState(false);

  // Deteksi semua field unik
  const fields = detectMailFields(content);

  // Identifikasi apakah ada variabel yang diawali dengan "organization."
  const hasOrgFields = fields.some((f) => f.startsWith("organization."));

  useEffect(() => {
    if (!orgId) return;
    // Ambil data member dan group berdasarkan orgId aktif
    fetch(`/${locale}/api/users?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setMembers(data.data || []));
    fetch(`/${locale}/api/groups?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setGroups(data.data || []));

    // Ambil daftar organisasi (semua instansi) untuk pengisian variabel organization
    if (hasOrgFields) {
      fetch(`/${locale}/api/organization`)
        .then((res) => res.json())
        .then((data) =>
          setOrganizations(Array.isArray(data) ? data : data.data || []),
        );
    }
  }, [orgId, locale, hasOrgFields]);

  if (fields.length === 0) return null;

  const updateValue = (key, val) => {
    onChange((prev) => ({ ...prev, [key]: val }));
  };

  // Fungsi khusus untuk menangani pemilihan organisasi
  const handleOrgChange = (selectedOrgId) => {
    const org = organizations.find(
      (o) => String(o.id) === String(selectedOrgId),
    );
    if (!org) return;

    // Update semua field yang berkaitan dengan organization sekaligus
    const newValues = { ...values };
    fields.forEach((field) => {
      if (field.startsWith("organization.")) {
        const prop = field.split(".")[1]; // ambil 'name', 'created_by', dll
        newValues[field] = org[prop] || "";
      }
    });
    // Simpan ID organisasi terpilih agar selector tetap sinkron
    newValues["_selected_org_id"] = selectedOrgId;
    onChange(newValues);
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
        {/* RENDER SELECTOR ORGANISASI UTAMA (Jika ada field organization.*) */}
        {hasOrgFields && (
          <div className="space-y-1.5 md:col-span-2 bg-orange-50/50 p-3 rounded-lg border border-orange-100">
            <Label className="text-[10px] font-black text-orange-600 uppercase tracking-widest flex items-center gap-2">
              <Building2 size={12} /> Data Sumber Organisasi
            </Label>
            <Select
              value={values["_selected_org_id"] || ""}
              onValueChange={handleOrgChange}
            >
              <SelectTrigger className="border-orange-200 bg-white h-9 text-xs text-black">
                <SelectValue placeholder="Pilih organisasi untuk mengisi data otomatis..." />
              </SelectTrigger>
              <SelectContent>
                {organizations.map((o) => (
                  <SelectItem key={o.id} value={String(o.id)}>
                    {o.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-[9px] text-slate-400 mt-1 italic">
              Memilih ini akan otomatis mengisi variabel:{" "}
              {fields.filter((f) => f.startsWith("organization.")).join(", ")}
            </p>
          </div>
        )}

        {fields.map((field) => {
          // Lewati rendering input individual jika field adalah bagian dari organization
          // karena sudah ditangani oleh handleOrgChange di atas
          if (field.startsWith("organization.")) return null;

          return (
            <div key={field} className="space-y-1.5">
              <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                {field.replace(/_/g, " ")}
              </Label>

              {/* MEMBER NAME */}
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
                              className="bg-orange-100 text-orange-700 text-[10px] border-none"
                            >
                              {name}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-slate-400 text-xs text-black">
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
              ) : /* GROUP NAME */
              field === "group_name" ? (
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
              ) : /* TABLE MEMBERS */
              field === "table_members" ? (
                <div className="text-[10px] text-slate-400 italic p-2 border border-dashed rounded bg-slate-50">
                  Tabel otomatis merender daftar member yang dipilih di atas.
                </div>
              ) : (
                /* DEFAULT INPUT */
                <Input
                  className="h-9 border text-xs text-black"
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
