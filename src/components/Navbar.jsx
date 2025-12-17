"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";

// Pastikan path import ini sesuai dengan struktur project Anda
import { useTheme } from "@/hooks/use-theme";
import LanguageSelector from "@/components/LanguageSelector";

const navItems = [
  { label: "LOWONGAN", href: "/lowongan" },
  { label: "TEMPAT MAGANG", href: "/tempat-magang" },
  { label: "INSTANSI PENDIDIKAN", href: "/instansi-pendidikan" },
  { label: "ANGGOTA", href: "/anggota" },
  { label: "BLOG", href: "/blog" },
];

export default function Navbar() {
  const [language, setLanguage] = useState("id");
  const { isDark, toggleTheme } = useTheme();

  // Hook untuk mendapatkan URL aktif saat ini
  const pathname = usePathname();

  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 flex items-center px-6 sticky top-0 z-50 dark:bg-gray-900 dark:border-gray-700 transition-colors">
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
          {navItems.map((item) => {
            // Logika Highlight: Cek apakah URL saat ini diawali dengan href menu
            const isActive = pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#F04E30]" // Warna Highlight (Oranye)
                      : "text-gray-700 hover:text-[#F04E30] dark:text-gray-300 dark:hover:text-[#F04E30]" // Warna Default
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Spacer untuk mendorong elemen kanan ke ujung */}
        <div className="flex-1" />

        {/* Tombol Ganti Tema */}
        <button
          onClick={toggleTheme}
          className="mr-4 p-2 rounded-full hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition"
          aria-label="Toggle Theme"
        >
          {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* Selector Bahasa */}
        <LanguageSelector value={language} onChange={setLanguage} />

        {/* Auth Buttons */}
        <div className="flex items-center gap-4 text-sm font-medium px-6">
          <Link href="/signup">
            <span className="cursor-pointer text-gray-700 hover:text-[#F04E30] dark:text-gray-300 dark:hover:text-[#F04E30] transition">
              DAFTAR
            </span>
          </Link>

          <div className="w-px h-5 bg-gray-400 dark:bg-gray-600"></div>

          <Link href="/signin">
            <span className="cursor-pointer text-gray-700 hover:text-[#F04E30] dark:text-gray-300 dark:hover:text-[#F04E30] transition">
              MASUK
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
