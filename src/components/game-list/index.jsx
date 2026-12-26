import Link from "next/link";
import Icon from "@/components/icon";
import { games } from "@/data/games";
import { getI18n } from "@/lib/i18n";

const colors = ["bg-[#2bd4ff]", "bg-[#ffc857]", "bg-[#7ee2a8]", "bg-[#c9a7f5]"];

export default async function GameList({ exclude, headingLevel: Heading = "h2" }) {
  const { lang } = await getI18n();

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {games.map((game, index) =>
        game.slug === exclude ? null : (
          <li key={game.slug} className={`group relative flex min-h-60 flex-col justify-end overflow-hidden rounded-2xl p-6 text-[#12112b] sm:p-8 ${colors[index % colors.length]}`}>
            <Icon
              name={game.icon}
              strokeWidth={1.2}
              className="absolute top-5 right-5 size-24 opacity-70 transition-transform duration-500 group-hover:-rotate-12"
            />
            <Heading className="text-3xl">
              <Link href={`/${lang}/games/${game.slug}`} className="after:absolute after:inset-0">
                {game.title[lang]}
              </Link>
            </Heading>
            <p className="mt-2 max-w-72 font-medium">{game.summary[lang]}</p>
          </li>
        ),
      )}
    </ul>
  );
}
