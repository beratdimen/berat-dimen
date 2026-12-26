import { notFound } from "next/navigation";
import Container from "@/components/container";
import Faq from "@/components/faq";
import JsonLd from "@/components/json-ld";
import PageHeading from "@/components/page-heading";
import ButtonLink from "@/components/button-link";
import Icon from "@/components/icon";
import ServiceSteps from "@/components/service-steps";
import ServiceList from "@/components/service-list";
import { serviceSeo } from "@/data/service-seo";
import { getService, services } from "@/data/services";
import { site, whatsappLink } from "@/data/site";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

// İçerik koddan geldiği için sayfa bütünüyle önceden üretilir
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const [{ slug }, { lang }] = await Promise.all([params, getI18n()]);
  const service = getService(slug);
  if (!service) return {};
  const { title, description } = serviceSeo[slug];
  return pageMetadata({ lang, path: `/services/${slug}`, title: title[lang], description: description[lang] });
}

export default async function ServicePage({ params }) {
  const [{ slug }, { lang, t }] = await Promise.all([params, getI18n()]);
  const service = getService(slug);
  if (!service) notFound();
  const { description, faq } = serviceSeo[slug];

  return (
    <Container className="space-y-20 sm:space-y-28">
      <div>
        <JsonLd data={serviceSchema(lang, service, description[lang])} />
        <JsonLd
          data={breadcrumbSchema(lang, t, [
            { name: t.nav.services, path: "/services" },
            { name: service.title[lang], path: `/services/${slug}` },
          ])}
        />
        <PageHeading title={service.title[lang]} text={service.intro[lang]}>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink(t.services.message + service.title[lang])} icon="chat">
              {t.common.whatsapp}
            </ButtonLink>
            <ButtonLink href={`tel:${site.phone}`} icon="phone" variant="secondary">
              {site.phoneLabel}
            </ButtonLink>
          </div>
        </PageHeading>
        <section className="relative overflow-hidden rounded-2xl bg-rack p-7 text-white sm:p-12">
          <Icon name={service.icon} strokeWidth={0.8} className="absolute -right-8 -bottom-10 hidden size-80 text-cyan/30 md:block" />
          <h2 className="text-3xl sm:text-4xl">{t.services.items}</h2>
          <ul className="relative mt-6 max-w-xl divide-y divide-rack-line text-lg">
            {service.items[lang].map((item) => (
              <li key={item} className="py-3.5">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <ServiceSteps title={t.services.steps} steps={service.steps[lang]} />
      <Faq title={t.services.faq} questions={faq[lang]} />
      <section>
        <h2 className="mb-8 text-3xl sm:text-4xl">{t.services.others}</h2>
        <ServiceList exclude={slug} compact />
      </section>
    </Container>
  );
}
