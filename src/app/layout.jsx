import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientAuthRedirect from "@/components/ClientAuthRedirect";
import { icons } from "lucide-react";

export const metadata = {
  title: "MagangHub - Platform Manajemen Magang Terpadu",
  description: "Platform manajemen magang yang memudahkan organisasi dalam mengelola program magang secara efisien dan efektif.",
  icons: {
    icon: [
      { url: "/maganhublogo-Photorooom.png", type: "image/png" },
    ],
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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientAuthRedirect />
        {children}
      </body>
    </html>
  );
}
