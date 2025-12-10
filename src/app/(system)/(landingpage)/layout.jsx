
import { Geist, Geist_Mono } from "next/font/google";

import "@/app/globals.css";
import ClientAuthRedirect from "@/components/ClientAuthRedirect";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "MagangHub - Platform Manajemen Magang Terpadu",
  description:
    "Platform manajemen magang yang memudahkan organisasi dalam mengelola program magang secara efisien dan efektif.",
  icons: {
    icon: [{ url: "/maganhublogo-Photorooom.png", type: "image/png" }],
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function LandingPageLayout({ children }) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <Navbar />
      <ClientAuthRedirect />
      {children}
    </div>
  );
}
