"use client";

import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

export default function LanguageSelector({ value, onChange }) {
  // Tentukan path gambar bendera aktif
  const currentFlag =
    value === "en" ? "/images/flags/en.png" : "/images/flags/id.png";

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-10 h-10 rounded-full p-0 flex items-center justify-center border-gray-200 bg-white hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 focus:ring-0 focus:ring-offset-0 [&>svg]:hidden shadow-sm">
        <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-100/50">
          <Image
            src={currentFlag}
            alt="Language"
            fill
            className="object-cover"
          />
        </div>
      </SelectTrigger>
      <SelectContent align="end" className="min-w-[140px]">
        <SelectGroup>
          <SelectItem value="id" className="cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="relative w-5 h-5 rounded-full overflow-hidden border border-gray-200">
                <Image
                  src="/images/flags/id.png"
                  alt="Indonesia"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-medium">Indonesia</span>
            </div>
          </SelectItem>

          <SelectItem value="en" className="cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="relative w-5 h-5 rounded-full overflow-hidden border border-gray-200">
                <Image
                  src="/images/flags/en.png"
                  alt="English"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-medium">English</span>
            </div>
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
