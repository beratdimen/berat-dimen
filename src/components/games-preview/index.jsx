import GameList from "@/components/game-list";
import { getI18n } from "@/lib/i18n";

export default async function GamesPreview() {
  const { t } = await getI18n();

  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <div>
        <h2 className="text-4xl sm:text-5xl">{t.home.gamesTitle}</h2>
        <p className="mt-5 text-lg text-muted">{t.home.gamesText}</p>
      </div>
      <GameList headingLevel="h3" />
    </section>
  );
}
