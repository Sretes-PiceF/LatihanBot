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
import { useState } from "react";

export default function Navbar() {
  const [language, setLanguage] = useState("");

  const displayLabel = language === "id" ? "ID" : "EN";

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
              href="/tempat-magang"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              TEMPAT MAGANG
            </Link>
          </li>
          <li>
            <Link
              href="/instansi-pendidikan"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              INSTANSI PENDIDIKAN
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              BLOG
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
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger className="w-[90px] text-sm">
            <span>{displayLabel}</span>
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="id">Indonesia</SelectItem>
              <SelectItem value="en">Inggris</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-4 text-sm font-medium px-6">
          <Link href="/signup">
            <span className="cursor-pointer hover:opacity-70">DAFTAR</span>
          </Link>

          {/* Garis vertikal */}
          <div className="w-px h-5 bg-gray-400"></div>

          <Link href="/signin">
            <span className="cursor-pointer hover:opacity-70">MASUK</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
