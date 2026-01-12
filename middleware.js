import { NextResponse } from "next/server";

export function middleware(request) {
  const { nextUrl, headers } = request;
  const pathname = nextUrl.pathname;
  const method = request.method;

  // Skip Next internals, assets, and files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images") ||
    pathname.includes(".")
  ) {
    return;
  }

  // If path already has locale as first segment, do nothing
  const localePattern = /^\/(en|id)(\/|$)/;
  if (localePattern.test(pathname)) return;

  // If root, redirect to default locale '/id'
  if (pathname === "/") {
    const target = "/id";
    if (method === "GET" || method === "HEAD") {
      return NextResponse.redirect(new URL(target, request.url));
    }
    const url = new URL(request.url);
    url.pathname = target;
    return NextResponse.rewrite(url);
  }

  // For other paths (including /api/*), detect preferred locale from Accept-Language
  const acceptLang = headers.get("accept-language") || "";
  const preferred = acceptLang.toLowerCase().startsWith("en") ? "en" : "id";
  const targetPath = `/${preferred}${pathname}`;

  if (method === "GET" || method === "HEAD") {
    return NextResponse.redirect(new URL(targetPath, request.url));
  }

  // For non-GET methods (POST, PUT, etc.), rewrite to preserve method/body
  const url = new URL(request.url);
  url.pathname = targetPath;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: "/:path*",
};
