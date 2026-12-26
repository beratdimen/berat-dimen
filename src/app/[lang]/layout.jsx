import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { site } from "@/data/site";
import { getI18n } from "@/lib/i18n";
import { locales } from "@/lib/locales";
import "../globals.css";

const heading = Red_Hat_Display({ variable: "--font-heading", subsets: ["latin", "latin-ext"] });
const text = Red_Hat_Text({ variable: "--font-text", subsets: ["latin", "latin-ext"] });

// Sayfa boyanmadan önce kayıtlı temayı, yoksa sistem tercihini uygular
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)})()`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata() {
  const { t } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s | ${site.name}` },
    description: t.meta.description,
  };
}

export default async function RootLayout({ children }) {
  const { lang, t } = await getI18n();

  return (
    <html lang={lang} className={`${heading.variable} ${text.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="sr-only z-50 rounded-full bg-brand px-5 py-3 text-on-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {t.common.skip}
        </a>
        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
