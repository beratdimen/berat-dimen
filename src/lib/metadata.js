import { site } from "@/data/site";
import { defaultLocale, locales } from "./locales";

// Bir sayfanın bütün dil sürümleri; arama motorları doğru dili buradan seçer
export const languageUrls = (path = "", base = "") => ({
  ...Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`])),
  "x-default": `${base}/${defaultLocale}${path}`,
});

export function pageMetadata({ lang, path = "", title, description }) {
  const image = { url: `/images/og-${lang}.jpg`, width: 1200, height: 630, alt: site.name };

  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: languageUrls(path) },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: site.name,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
