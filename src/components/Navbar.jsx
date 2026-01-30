"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";
import { useLang } from "@/components/LanguageProvider";
import LanguageSelector from "@/components/LanguageSelector";

export default function Navbar() {
  const { t, locale } = useLang(); // Ambil locale dari provider
  const { isDark, toggleTheme } = useTheme();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const navItems = [
    { label: t("navbar.menu.lowongan"), href: "/jobs" },
    { label: t("navbar.menu.tempat_magang"), href: "/internship-places" },
    { label: t("navbar.menu.instansi"), href: "/education-institutions" },
    { label: t("navbar.menu.anggota"), href: "/members" },
    { label: t("navbar.menu.blog"), href: "/blogs" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <div className="container mx-auto max-w-screen-xl px-4 h-16 flex items-center">
        {/* Logo - TETAP (Ditambah prefix locale) */}
        <Link href={`/${locale}`} className="flex items-center gap-2" prefetch={false}>
          <Image
            src="/images/maganghublogo.webp"
            alt="MagangHub Logo"
            width={30}
            height={30}
          />
          <span className="font-extrabold text-xl bg-gradient-to-r from-orange-600 to-amber-500 text-transparent bg-clip-text">
            MagangHub
          </span>
        </Link>

        {/* Desktop Menu - TETAP (Logika isActive diperbaiki) */}
        <ul className="hidden md:flex items-center gap-8 ml-10">
          {navItems.map((item) => {
            // Perbaikan deteksi active: gabungkan locale dengan href menu
            const fullHref = `/${locale}${item.href}`;
            const isActive = pathname.startsWith(fullHref);

            return (
              <li key={item.href}>
                <Link
                  href={fullHref}
                  className={`text-xs font-bold uppercase tracking-wide transition ${
                    isActive
                      ? "text-[#F04E30]"
                      : "text-gray-700 hover:text-[#F04E30] dark:text-gray-300"
                  }`} prefetch={false}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex-1" />

        {/* Desktop Actions - TETAP (Ditambah prefix locale) */}
        <div className="hidden md:flex items-center">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {isDark ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <LanguageSelector />

          <div className="flex items-center gap-4 text-xs font-bold px-6 border-l border-gray-200 dark:border-gray-700 ml-2">
            <Link href={`/${locale}/signup`} className="hover:text-[#F04E30]" prefetch={false}>
              {t("navbar.auth.daftar")}
            </Link>
            <span className="w-px h-4 bg-gray-300 dark:bg-gray-600" />
            <Link href={`/${locale}/signin`} className="hover:text-[#F04E30]" prefetch={false}>
              {t("navbar.auth.masuk")}
            </Link>
          </div>
        </div>

        {/* Mobile Button - DIPERBAGUS */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu - DESAIN RESPONSIF DIPERBARUI */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white dark:bg-gray-900 border-b dark:border-gray-800 ${
          open
            ? "max-h-[500px] border-t opacity-100"
            : "max-h-0 opacity-0 border-none"
        }`}
      >
        <div className="px-5 py-6 space-y-2">
          {navItems.map((item) => {
            const fullHref = `/${locale}${item.href}`;
            const isActive = pathname.startsWith(fullHref);

            return (
              <Link
                key={item.href}
                href={fullHref}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between p-3 rounded-xl font-bold uppercase text-xs tracking-wider transition-colors ${
                  isActive
                    ? "bg-orange-50 dark:bg-orange-500/10 text-[#F04E30]"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`} prefetch={false}
              >
                {item.label}
                <ArrowRight
                  size={14}
                  className={isActive ? "opacity-100" : "opacity-0"}
                />
              </Link>
            );
          })}

          {/* Mobile Bottom Actions */}
          <div className="pt-6 mt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between px-2 mb-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={toggleTheme}
                  className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-transform active:scale-95"
                >
                  {isDark ? <Moon size={20} /> : <Sun size={20} />}
                </button>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  Mode
                </span>
              </div>
              <LanguageSelector />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href={`/${locale}/signin`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center p-3.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-widest active:scale-[0.98] transition-all" prefetch={false}
              >
                {t("navbar.auth.masuk")}
              </Link>
              <Link
                href={`/${locale}/signup`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center p-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all" prefetch={false}
              >
                {t("navbar.auth.daftar")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
