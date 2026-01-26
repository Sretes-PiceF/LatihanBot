"use client";

import Image from "next/image";
import { useLang } from "@/components/LanguageProvider"; // Pastikan path ini benar
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

export default function LanguageSelector() {
  // Ambil state global dari provider
  const { locale, changeLanguage } = useLang();

  // Tentukan bendera berdasarkan locale saat ini
  const currentFlag =
    locale === "en" ? "/images/flags/en.webp" : "/images/flags/id.webp";

  return (
    <Select value={locale} onValueChange={(val) => changeLanguage(val)}>
      <SelectTrigger
        className="
          p-0
          rounded-full
          bg-transparent
          border-none
          shadow-none
          flex items-center justify-center
          [&>svg]:hidden
          w-8 h-8

          focus:outline-none
          focus:ring-0
          focus:ring-offset-0
          focus-visible:outline-none
          focus-visible:ring-0
          focus-visible:ring-offset-0
          data-[state=open]:ring-0
          data-[state=open]:ring-offset-0
        "
      >
        {/* WRAPPER BULAT */}
        <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200 dark:border-slate-800">
          <Image
            src={currentFlag}
            alt="Language"
            width={32}
            height={32}
            className="w-full h-full object-cover"
            priority
          />
        </div>
      </SelectTrigger>

      <SelectContent
        align="end"
        className="min-w-[140px] dark:bg-slate-900 dark:border-slate-800"
      >
        <SelectGroup>
          <SelectItem value="id" className="cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full overflow-hidden border border-gray-100">
                <Image
                  src="/images/flags/id.webp"
                  alt="Indonesia"
                  width={20}
                  height={20}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium">Indonesia</span>
            </div>
          </SelectItem>

          <SelectItem value="en" className="cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full overflow-hidden border border-gray-100">
                <Image
                  src="/images/flags/en.webp"
                  alt="English"
                  width={20}
                  height={20}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium">English</span>
            </div>
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
