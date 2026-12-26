import Container from "@/components/container";
import ButtonLink from "@/components/button-link";
import PageHeading from "@/components/page-heading";
import { getI18n } from "@/lib/i18n";

export default async function NotFoundMessage() {
  const { lang, t } = await getI18n();

  return (
    <Container>
      <PageHeading title={t.notFound.title} text={t.notFound.text}>
        <ButtonLink href={`/${lang}`} className="mt-8">
          {t.notFound.link}
        </ButtonLink>
      </PageHeading>
    </Container>
  );
}
