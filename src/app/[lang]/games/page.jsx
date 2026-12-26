import Container from "@/components/container";
import JsonLd from "@/components/json-ld";
import PageHeading from "@/components/page-heading";
import GameList from "@/components/game-list";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/games", ...t.seo.games });
}

export default async function GamesPage() {
  const { lang, t } = await getI18n();

  return (
    <Container>
      <JsonLd data={breadcrumbSchema(lang, t, [{ name: t.nav.games, path: "/games" }])} />
      <PageHeading title={t.games.title} text={t.games.text} />
      <GameList />
    </Container>
  );
}
