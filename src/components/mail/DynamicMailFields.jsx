"use client";

import React, { useState, useEffect } from "react";
import { Check, ChevronsUpDown, Settings2 } from "lucide-react";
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
  const [openMember, setOpenMember] = useState(false);

  const fields = detectMailFields(content);

  useEffect(() => {
    if (!orgId) return;
    fetch(`/${locale}/api/users?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setMembers(data.data || []));
    fetch(`/${locale}/api/groups?orgId=${orgId}`)
      .then((res) => res.json())
      .then((data) => setGroups(data.data || []));
  }, [orgId, locale]);

  if (fields.length === 0) return null;

  const updateValue = (key, val) => {
    onChange({ ...values, [key]: val });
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
        {fields.map((field) => (
          <div key={field} className="space-y-1.5">
            <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
              {field.replace(/_/g, " ")}
            </Label>

            {/* CASE 1: MEMBER NAME (Multi Select) */}
            {field === "member_name" ? (
              <Popover open={openMember} onOpenChange={setOpenMember}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between h-auto min-h-9 border bg-white text-black"
                  >
                    <div className="flex flex-wrap gap-1">
                      {values[field]?.length > 0 ? (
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
                          return (
                            <CommandItem
                              key={m.id}
                              onSelect={() => {
                                const current =
                                  values["member_name_list"] || [];
                                const next = current.includes(name)
                                  ? current.filter((i) => i !== name)
                                  : [...current, name];
                                onChange({
                                  ...values,
                                  [field]: next,
                                  member_name_list: next,
                                });
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  values[field]?.includes(name)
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
            ) : /* CASE 2: GROUP NAME (Select) */
            field === "group_name" ? (
              <Select onValueChange={(v) => updateValue(field, v)}>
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
            ) : /* CASE 3: TABLE CUSTOMIZER (Pilih Kolom Apa Saja yang Muncul di Tabel) */
            field === "table_members" ? (
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2">
                  {["No", "Nama", "Group"].map((col) => (
                    <label
                      key={col}
                      className="flex items-center gap-1.5 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={(
                          values["table_columns"] || ["No", "Nama"]
                        ).includes(col)}
                        onChange={(e) => {
                          const current = values["table_columns"] || [
                            "No",
                            "Nama",
                          ];
                          const next = e.target.checked
                            ? [...current, col]
                            : current.filter((c) => c !== col);
                          updateValue("table_columns", next);
                        }}
                      />
                      <span className="text-[10px] font-bold text-slate-600">
                        {col}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 italic">
                  Tabel otomatis merender daftar member yang dipilih di atas.
                </p>
              </div>
            ) : (
              /* CASE 4: DEFAULT (Input Teks) */
              <Input
                className="h-9 border text-xs text-black"
                placeholder={`Isi ${field}...`}
                onChange={(e) => updateValue(field, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
