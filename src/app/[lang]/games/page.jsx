import Container from "@/components/container";
import PageHeading from "@/components/page-heading";
import GameList from "@/components/game-list";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/games", title: t.games.title, description: t.games.text });
}

export default async function GamesPage() {
  const { t } = await getI18n();

  return (
    <Container>
      <PageHeading title={t.games.title} text={t.games.text} />
      <GameList />
    </Container>
  );
}
