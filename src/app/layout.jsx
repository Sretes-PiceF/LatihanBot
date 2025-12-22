import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientGate from "@/components/ClientGate";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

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
    <html>
      <body>
        <LanguageProvider>
          <ClientGate>{children}</ClientGate>
        </LanguageProvider>
      </body>
    </html>
  );
}
