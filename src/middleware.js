import { NextResponse } from "next/server";
import { ROUTE } from "@/lib/i18n-routes";

const LOCALES = ["id", "en"];
const DEFAULT_LOCALE = "id";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Skip internal Next.js, static files, dan API
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 2. Cek apakah URL sudah memiliki locale (id/en)
  const pathnameHasLocale = LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // 3. Jika TIDAK ada locale, redirect ke default locale (/id/...)
  if (!pathnameHasLocale) {
    const url = request.nextUrl.clone();
    // Pastikan tidak ada double slash jika pathname adalah "/"
    const targetPath = pathname === "/" ? "" : pathname;
    url.pathname = `/${DEFAULT_LOCALE}${targetPath}`;
    return NextResponse.redirect(url);
  }

  // 4. Logika Handle Locale yang sudah ada (Redirect & Rewrite)
  const match = pathname.match(/^\/(id|en)(\/.*)?$/);
  if (!match) return NextResponse.next();

  const locale = match[1];
  const restPath = match[2] || "/";

  const segments = restPath.split("/").filter(Boolean);

  // Jika hanya /[locale] saja (misal /id atau /en), biarkan lanjut
  if (segments.length === 0) return NextResponse.next();

  const currentSegment = segments[0];

  // 5. 🔁 Redirect ke URL yang benar bahasanya (Canonical Redirect)
  // Contoh: user buka /en/anggota -> redirect ke /en/members
  for (const [key, langs] of Object.entries(ROUTE)) {
    const correctSegment = langs[locale];
    const otherSegments = Object.values(langs);

    if (
      otherSegments.includes(currentSegment) &&
      currentSegment !== correctSegment
    ) {
      segments[0] = correctSegment;

      const correctedPath = `/${locale}/${segments.join("/")}`;
      const url = request.nextUrl.clone();
      url.pathname = correctedPath;

      return NextResponse.redirect(url);
    }
  }

  // 6. 🔄 Rewrite ke folder asli (Internal Routing)
  // Contoh: /id/lowongan -> rewrite ke /id/jobs agar Next.js bisa baca folder [locale]/jobs
  for (const [key, langs] of Object.entries(ROUTE)) {
    if (langs[locale] === currentSegment) {
      const url = request.nextUrl.clone();
      // Gabungkan segment sisanya (params dll)
      const remainingSegments = segments.slice(1).join("/");
      url.pathname = `/${locale}/${key}${
        remainingSegments ? `/${remainingSegments}` : ""
      }`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
