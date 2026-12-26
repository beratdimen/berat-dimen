import Link from "next/link";
import Container from "@/components/container";
import Logo from "@/components/logo";
import NavLinks from "@/components/nav-links";
import MobileMenu from "@/components/mobile-menu";
import ThemeToggle from "@/components/theme-toggle";
import LanguageSwitcher from "@/components/language-switcher";
import { navItems } from "@/data/site";
import { getI18n } from "@/lib/i18n";

export default async function Header() {
  const { lang, t } = await getI18n();
  const items = [
    { href: `/${lang}`, label: t.common.home, exact: true },
    ...navItems.map((key) => ({ href: `/${lang}/${key}`, label: t.nav[key] })),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <Container className="flex h-18 items-center gap-3">
        <Link href={`/${lang}`} aria-label={`berat.dev, ${t.common.home}`} className="mr-auto shrink-0">
          <Logo />
        </Link>
        <nav aria-label={t.common.mainNav} className="hidden lg:block">
          <NavLinks items={items} className="flex items-center gap-1" />
        </nav>
        <LanguageSwitcher lang={lang} label={t.common.language} />
        <ThemeToggle label={t.common.theme} />
        <MobileMenu items={items} labels={t.common} />
      </Container>
    </header>
  );
}
