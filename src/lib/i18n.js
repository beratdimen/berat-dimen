import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from "./locales";
import tr from "@/dictionaries/tr.json";
import en from "@/dictionaries/en.json";

const dictionaries = { tr, en };

// Sayfanın dilini ve o dilin metinlerini verir. Yalnızca Server Component'lerde kullanılır.
export async function getI18n() {
  const lang = await rootLang();
  if (!hasLocale(lang)) notFound();
  return { lang, t: dictionaries[lang] };
}
