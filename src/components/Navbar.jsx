"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";

// Import hooks kustom
import { useTheme } from "@/hooks/use-theme";
import { useLang } from "@/components/LanguageProvider";
import LanguageSelector from "@/components/LanguageSelector";

export default function Navbar() {
  const { t } = useLang(); // Hook untuk translasi
  const { isDark, toggleTheme } = useTheme(); // Hook untuk dark mode
  const pathname = usePathname();

  // Daftar menu navigasi menggunakan fungsi t() agar teks berubah otomatis
  const navItems = [
    { label: t("navbar.menu.lowongan"), href: "/lowongan" },
    { label: t("navbar.menu.tempat_magang"), href: "/tempat-magang" },
    { label: t("navbar.menu.instansi"), href: "/instansi-pendidikan" },
    { label: t("navbar.menu.anggota"), href: "/anggota" },
    { label: t("navbar.menu.blog"), href: "/blog" },
  ];

  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 flex items-center px-6 sticky top-0 z-50 dark:bg-gray-900 dark:border-gray-800 transition-colors">
      <div className="container mx-auto max-w-screen-xl h-full flex items-center px-6">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/maganghublogo.png"
              alt="MagangHub Logo"
              width={30}
              height={30}
              className="cursor-pointer"
            />
            <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 font-extrabold text-xl tracking-tight">
              MagangHub
            </h4>
          </Link>
        </div>

        {/* Menu Navigasi Tengah */}
        <ul className="flex items-center gap-8 ml-10">
          {navItems.map((item) => {
            // Cek apakah halaman aktif untuk memberikan warna highlight
            const isActive = pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-xs font-bold tracking-wide transition-colors duration-200 uppercase ${
                    isActive
                      ? "text-[#F04E30]"
                      : "text-gray-700 hover:text-[#F04E30] dark:text-gray-300 dark:hover:text-[#F04E30]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Spacer untuk memposisikan elemen kanan ke ujung */}
        <div className="flex-1" />

        {/* Action Area: Theme Toggle, Language Selector, Auth */}
        <div className="flex items-center">
          {/* Tombol Toggle Dark Mode */}
          <button
            onClick={toggleTheme}
            className="mr-2 p-2 rounded-full hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-all active:scale-90"
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>

          {/* Pemilih Bahasa (Flag Selector) */}
          <LanguageSelector />

          {/* Auth Buttons Group */}
          <div className="flex items-center gap-4 text-xs font-bold px-6 border-l border-gray-200 dark:border-gray-700 ml-2">
            <Link href="/signup">
              <span className="cursor-pointer text-gray-700 hover:text-[#F04E30] dark:text-gray-300 dark:hover:text-[#F04E30] transition uppercase tracking-wider">
                {t("navbar.auth.daftar")}
              </span>
            </Link>

            <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>

            <Link href="/signin">
              <span className="cursor-pointer text-gray-700 hover:text-[#F04E30] dark:text-gray-300 dark:hover:text-[#F04E30] transition uppercase tracking-wider">
                {t("navbar.auth.masuk")}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
