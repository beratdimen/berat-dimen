import Container from "@/components/container";
import ButtonLink from "@/components/button-link";
import PatchPanel from "@/components/patch-panel";
import { services } from "@/data/services";
import { getI18n } from "@/lib/i18n";

export default async function Hero() {
  const { lang, t } = await getI18n();
  const ports = services.map((service) => ({
    slug: service.slug,
    icon: service.icon,
    label: service.short[lang],
    title: service.title[lang],
    summary: service.summary[lang],
    items: service.items[lang].slice(0, 4),
    href: `/${lang}/services/${service.slug}`,
  }));

  return (
    <Container as="section" className="pt-10 sm:pt-16">
      <h1 className="max-w-5xl text-[2.6rem] sm:text-6xl lg:text-7xl">{t.hero.title}</h1>
      <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-lg text-muted">{t.hero.text}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/${lang}/contact`}>{t.hero.primary}</ButtonLink>
          <ButtonLink href={`/${lang}/projects`} variant="secondary">
            {t.hero.secondary}
          </ButtonLink>
        </div>
      </div>
      <PatchPanel ports={ports} labels={t.hero} />
    </Container>
  );
}
