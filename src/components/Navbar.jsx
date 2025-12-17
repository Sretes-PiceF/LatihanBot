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
import { Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import LanguageSelector from "@/components/LanguageSelector";

export default function Navbar() {
  const [language, setLanguage] = useState("");
  const { isDark, toggleTheme, setTheme } = useTheme();

  const displayLabel = language === "id" ? "ID" : "EN";

  const handleThemeChange = (value) => {
    if (value === "light" && isDark) {
      toggleTheme();
    } else if (value === "dark" && !isDark) {
      toggleTheme();
    }
  };

  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 flex items-center px-6 sticky top-0 z-50 dark:bg-gray-900 dark:border-gray-700">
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
              href="/anggota"
              className="text-sm font-medium text-gray-700 hover:text-[#F04E30] transition"
            >
              ANGGOTA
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
        </ul>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Toggle Theme (1 Button) */}
        <button
          onClick={toggleTheme}
          className="mr-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          aria-label="Toggle Theme"
        >
          {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* Language Selector */}
        <LanguageSelector value={language || "id"} onChange={setLanguage} />

        {/* Auth */}
        <div className="flex items-center gap-4 text-sm font-medium px-6">
          <Link href="/signup">
            <span className="cursor-pointer text-gray-700 hover:text-[#F04E30] transition">
              DAFTAR
            </span>
          </Link>

          <div className="w-px h-5 bg-gray-400"></div>

          <Link href="/signin">
            <span className="cursor-pointer text-gray-700 hover:text-[#F04E30] transition">
              MASUK
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
