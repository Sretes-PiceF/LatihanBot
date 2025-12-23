import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientGate from "@/components/ClientGate";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata = {
  title: {
    default: "MagangHub",
    template: "%s | MagangHub",
  },
  description: "Platform manajemen magang",
  icons: {
    icon: [
      { url: "/images/maganghublogo.png", sizes: "32x32", type: "image/png" },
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
        <LanguageProvider>
          <ClientGate>{children}</ClientGate>
        </LanguageProvider>
      </body>
    </html>
  );
}
