import { NextResponse } from "next/server";

const LOCALES = ["id", "en"];
const DEFAULT_LOCALE = "id";

// halaman yang DILARANG total
const BLOCKED_PATHS = ["secret", "hidden"];

// halaman yang butuh kondisi (contoh: login)
const PROTECTED_PATHS = ["admin", "dashboard"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Skip internal Next.js, static files, API
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 2. Cek apakah URL sudah ada locale
  const pathnameHasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  // 3. Redirect ke default locale jika belum ada
  if (!pathnameHasLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  // 4. Ambil locale & path setelah locale
  const match = pathname.match(/^\/(id|en)(\/.*)?$/);
  if (!match) return NextResponse.next();

  const locale = match[1];
  const restPath = match[2] || "/";
  const segments = restPath.split("/").filter(Boolean);

  // Jika cuma /id atau /en
  if (segments.length === 0) return NextResponse.next();

  const firstSegment = segments[0];

  /* ==========================
     BLOK TOTAL (langsung 404)
     ========================== */
  if (BLOCKED_PATHS.includes(firstSegment)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/404-not-found`;
    return NextResponse.rewrite(url);
  }

  /* ==========================
     BLOK BERDASARKAN KONDISI
     ========================== */
  if (PROTECTED_PATHS.includes(firstSegment)) {
    // contoh: cek token login
    const token = request.cookies.get("token")?.value;

    if (!token) {
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/404-not-found`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
