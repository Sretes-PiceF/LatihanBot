import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import ClientGate from "@/components/ClientGate";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import CookieBanner from "@/components/CookieBanner";

export const metadata = {
  title: {
    default: "MagangHub",
    template: "%s | MagangHub",
  },
  description: "Platform manajemen magang",
  icons: {
    icon: [
      { url: "/images/maganghublogo.webp", sizes: "32x32", type: "image/webp" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children, params }) {
  // Ambil locale dari params dynamic segment (fallback ke id)
  const locale = params?.locale ?? "id";

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <ClientGate>
              <div className="flex flex-col min-h-screen">
                <main className="flex-grow">{children}</main>
              </div>

              {/* Meletakkan Cookie Banner agar melayang di atas segalanya */}
              <CookieBanner />
            </ClientGate>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
