import { locales } from "./locales";

export function pageMetadata({ lang, path = "", title, description }) {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
  };
}
