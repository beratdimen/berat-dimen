import { NextResponse } from "next/server";
import { defaultLocale, hasLocale, localeCookie } from "@/lib/locales";

function preferredLocale(request) {
  const saved = request.cookies.get(localeCookie)?.value;
  if (hasLocale(saved)) return saved;

  const browser = request.headers.get("accept-language");
  // Arama botları dil belirtmez ya da "*" gönderir
  if (!browser || browser.startsWith("*")) return defaultLocale;
  return browser.toLowerCase().startsWith("tr") ? "tr" : "en";
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // _next ve uzantılı dosyalar (görsel, pdf, sitemap.xml) hariç her yol
  matcher: ["/((?!_next|.*\\..*).*)"],
};
