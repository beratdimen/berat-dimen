import Container from "@/components/container";
import PageHeading from "@/components/page-heading";
import ContactForm from "@/components/contact-form";
import ContactDetails from "@/components/contact-details";
import { services } from "@/data/services";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/contact", title: t.nav.contact, description: t.contact.text });
}

export default async function ContactPage() {
  const { lang, t } = await getI18n();

  return (
    <Container>
      <PageHeading title={t.contact.title} text={t.contact.text} />
      <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <ContactForm topics={services.map((service) => service.title[lang])} labels={t.contact} />
        <ContactDetails labels={t.contact} />
      </div>
    </Container>
  );
}
