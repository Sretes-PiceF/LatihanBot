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
  const flag = value === "en" ? "/images/flags/en.png" : "/images/flags/id.png";

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[70px] flex items-center justify-center px-2">
        <Image
          src={flag}
          alt="Language"
          width={22}
          height={22}
          className="rounded-sm"
        />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectItem value="id">
            <div className="flex items-center gap-2">
              <Image
                src="/images/flags/id.png"
                alt="Indonesia"
                width={20}
                height={20}
              />
              <span>Indonesia</span>
            </div>
          </SelectItem>

          <SelectItem value="en">
            <div className="flex items-center gap-2">
              <Image
                src="/images/flags/en.png"
                alt="English"
                width={20}
                height={20}
              />
              <span>English</span>
            </div>
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
