import Link from "next/link";
import Container from "@/components/container";
import Icon from "@/components/icon";
import ButtonLink from "@/components/button-link";
import { services } from "@/data/services";
import { navItems, site, whatsappLink } from "@/data/site";
import { getI18n } from "@/lib/i18n";

const socials = [
  { name: "GitHub", icon: "github", href: site.github },
  { name: "LinkedIn", icon: "linkedin", href: site.linkedin },
];

export default async function Footer() {
  const { lang, t } = await getI18n();

  return (
    <footer className="mt-24 bg-rack text-white sm:mt-32">
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-2xl font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl">{t.footer.cta}</p>
          <ButtonLink href={whatsappLink()} icon="chat" className="bg-white! text-[#12112b]! hover:bg-cyan!">
            {t.common.whatsapp}
          </ButtonLink>
        </div>
        <nav aria-label={t.nav.services} className="mt-14 border-t border-rack-line pt-8">
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/${lang}/services/${service.slug}`} className="inline-block py-1 text-white/85 hover:text-cyan">
                  {service.title[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col gap-8 border-t border-rack-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-white/75">
            <span className="block font-semibold text-white">{site.name}</span>
            {t.footer.text}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((key) => (
              <li key={key}>
                <Link href={`/${lang}/${key}`} className="inline-block py-1 hover:text-cyan">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex gap-2">
            {socials.map(({ name, icon, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (${t.common.newTab})`}
                  className="grid size-11 place-items-center rounded-full border border-rack-line hover:border-cyan hover:text-cyan"
                >
                  <Icon name={icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
