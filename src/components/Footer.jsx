import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8 dark:bg-gray-950 dark:border-gray-800 transition-all duration-300 ease-in-out">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2 pr-8">
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/images/maganghublogo.webp"
                  alt="Logo"
                  width={30}
                  height={30}
                  className="cursor-pointer"
                />
                <span className="text-transparent text-xl bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 font-extrabold">
                  MagangHub
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                Platform magang terintegrasi. Menghubungkan talenta muda dengan
                industri untuk pengalaman magang yang nyata dan terverifikasi.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-4 dark:text-orange-500">
                Produk
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Platform Magang
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Jurnal & Absensi Online
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Cari Lowongan
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-4 dark:text-orange-500">
                Pengguna
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Siswa & Mahasiswa
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}> 
                    Umum & Career Switcher
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Sekolah & Kampus
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Perusahaan
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-4 dark:text-orange-500">
                Dukungan
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Pusat Bantuan
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Syarat & Ketentuan
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-orange-600" prefetch={false}>
                    Kontak Kami
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-gray-400d dark:text-gray-500">
            &copy; 2024 MagangHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
