import Container from "@/components/container";
import PageHeading from "@/components/page-heading";
import ServiceList from "@/components/service-list";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/services", title: t.services.title, description: t.services.text });
}

export default async function ServicesPage() {
  const { t } = await getI18n();

  return (
    <Container>
      <PageHeading title={t.services.title} text={t.services.text} />
      <ServiceList />
    </Container>
  );
}
