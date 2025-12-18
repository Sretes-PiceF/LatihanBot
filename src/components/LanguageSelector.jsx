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
  const currentFlag =
    value === "en" ? "/images/flags/en.png" : "/images/flags/id.png";

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className="
          p-0
          rounded-full
          bg-transparent
          border-none
          shadow-none
          flex items-center justify-center
          [&>svg]:hidden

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
        <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
          <Image
            src={currentFlag}
            alt="Language"
            width={64}
            height={32} // RASIO ASLI FLAG
            className="w-full h-full object-cover"
            priority
          />
        </div>
      </SelectTrigger>

      <SelectContent align="end" className="min-w-[140px]">
        <SelectGroup>
          <SelectItem value="id">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full overflow-hidden border">
                <Image
                  src="/images/flags/id.png"
                  alt="Indonesia"
                  width={64}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium">Indonesia</span>
            </div>
          </SelectItem>

          <SelectItem value="en">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full overflow-hidden border">
                <Image
                  src="/images/flags/en.png"
                  alt="English"
                  width={64}
                  height={32}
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
