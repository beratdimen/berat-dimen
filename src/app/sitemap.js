import { games } from "@/data/games";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { navItems, site } from "@/data/site";
import { locales } from "@/lib/locales";

export default function sitemap() {
  const paths = [
    "",
    ...navItems.map((item) => `/${item}`),
    ...services.map(({ slug }) => `/services/${slug}`),
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...games.map(({ slug }) => `/games/${slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])) },
    })),
  );
}
