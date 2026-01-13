import { NextResponse } from "next/server";
import { ROUTE } from "@/lib/i18n-routes";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip internal
  if (pathname.startsWith("/_next") || pathname.includes(".")) {
    return NextResponse.next();
  }

  // Match locale
  const match = pathname.match(/^\/(id|en)(\/.*)?$/);
  if (!match) return NextResponse.next();

  const locale = match[1];
  const restPath = match[2] || "/";

  const segments = restPath.split("/").filter(Boolean);
  if (segments.length === 0) return NextResponse.next();

  const currentSegment = segments[0];

  // Cari apakah segment ini milik route lain
  for (const [key, langs] of Object.entries(ROUTE)) {
    const correctSegment = langs[locale];
    const otherSegments = Object.values(langs);

    if (
      otherSegments.includes(currentSegment) &&
      currentSegment !== correctSegment
    ) {
      // 🔁 Redirect ke URL yang benar bahasanya
      segments[0] = correctSegment;

      const correctedPath = `/${locale}/${segments.join("/")}`;
      const url = request.nextUrl.clone();
      url.pathname = correctedPath;

      return NextResponse.redirect(url);
    }
  }

  // 🔄 Rewrite ke folder asli (pakai key)
  for (const [key, langs] of Object.entries(ROUTE)) {
    if (langs[locale] === currentSegment) {
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/${key}/${segments.slice(1).join("/")}`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
