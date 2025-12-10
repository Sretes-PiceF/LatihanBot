"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Navbar() {
  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 flex items-center px-6 sticky top-0 z-50">
      {/* Logo */}
      <div className="container mx-auto max-w-screen-xl h-full flex items-center px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/maganghub.png"
              alt="Logo"
              width={30}
              height={30}
              className="cursor-pointer"
            />
            <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 font-extrabold">
              MagangHub
            </h4>
          </Link>
        </div>

        {/* Menu Tengah */}
        <ul className="flex items-center gap-8 ml-10">
          <li>
            <Link
              href="/lowongan"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              LOWONGAN
            </Link>
          </li>
          <li>
            <Link
              href="/perusahaan"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              PERUSAHAAN
            </Link>
          </li>
          {/* <li>
            <Link
              href="/blog"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              BLOG
            </Link>
          </li> */}
        </ul>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Select Bahasa */}
        <div>
          <Select defaultValue="id">
            <SelectTrigger className="w-[120px] text-sm">
              <SelectValue placeholder="Bahasa" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="id">Indonesia</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
    </nav>
  );
}
