import { notFound } from "next/navigation";
import Container from "@/components/container";
import JsonLd from "@/components/json-ld";
import Game from "@/components/games";
import GameList from "@/components/game-list";
import { games, getGame } from "@/data/games";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

// İçerik koddan geldiği için sayfa bütünüyle önceden üretilir
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const [{ slug }, { lang }] = await Promise.all([params, getI18n()]);
  const game = getGame(slug);
  if (!game) return {};
  return pageMetadata({ lang, path: `/games/${slug}`, title: game.title[lang], description: `${game.summary[lang]} ${game.how[lang]}` });
}

export default async function GamePage({ params }) {
  const [{ slug }, { lang, t }] = await Promise.all([params, getI18n()]);
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <Container className="pt-8 sm:pt-14">
      <JsonLd
        data={breadcrumbSchema(lang, t, [
          { name: t.nav.games, path: "/games" },
          { name: game.title[lang], path: `/games/${slug}` },
        ])}
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h1 className="text-4xl sm:text-6xl">{game.title[lang]}</h1>
          <p className="mt-4 text-lg text-muted">{game.how[lang]}</p>
        </div>
        <Game slug={slug} labels={t.games} />
      </div>
      <section className="mt-20">
        <h2 className="mb-8 text-3xl sm:text-4xl">{t.games.others}</h2>
        <GameList exclude={slug} headingLevel="h3" />
      </section>
    </Container>
  );
}
