import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientGate from "@/components/ClientGate";

export const metadata = {
  title: {
    default: "MagangHub",
    template: "%s | MagangHub",
  },
  description: "Platform manajemen magang",
  icons: {
    icon: [
      { url: "/images/maganghub.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ClientGate>
          {children}
        </ClientGate>
      </body>
    </html>
  );
}
