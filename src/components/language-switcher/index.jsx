"use client";

import { usePathname } from "next/navigation";
import { localeCookie } from "@/lib/locales";

export default function LanguageSwitcher({ lang, label }) {
  const pathname = usePathname();
  const next = lang === "tr" ? "en" : "tr";
  const href = pathname.replace(/^\/[^/]+/, `/${next}`);

  // <html lang> değiştiği için bilerek tam sayfa geçişi yapılır
  return (
    <a
      href={href}
      hrefLang={next}
      lang={next}
      aria-label={label}
      title={label}
      onClick={() => {
        document.cookie = `${localeCookie}=${next};path=/;max-age=31536000;samesite=lax`;
      }}
      className="grid size-11 place-items-center rounded-full font-semibold hover:bg-line"
    >
      {next.toUpperCase()}
    </a>
  );
}
