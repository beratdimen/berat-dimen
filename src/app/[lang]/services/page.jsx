import Container from "@/components/container";
import JsonLd from "@/components/json-ld";
import PageHeading from "@/components/page-heading";
import ServiceList from "@/components/service-list";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/services", ...t.seo.services });
}

export default async function ServicesPage() {
  const { lang, t } = await getI18n();

  return (
    <Container>
      <JsonLd data={breadcrumbSchema(lang, t, [{ name: t.nav.services, path: "/services" }])} />
      <PageHeading title={t.services.title} text={t.services.text} />
      <ServiceList />
    </Container>
  );
}
