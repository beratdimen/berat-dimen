import { games } from "@/data/games";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { navItems, site } from "@/data/site";
import { locales } from "@/lib/locales";
import { languageUrls } from "@/lib/metadata";

export default function sitemap() {
  const pages = [
    { path: "" },
    ...navItems.map((item) => ({ path: `/${item}` })),
    ...services.map(({ slug }) => ({ path: `/services/${slug}` })),
    ...projects.map(({ slug, images }) => ({ path: `/projects/${slug}`, images: images.map((image) => site.url + image) })),
    ...games.map(({ slug }) => ({ path: `/games/${slug}` })),
  ];

  return pages.flatMap(({ path, images }) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: languageUrls(path, site.url) },
      ...(images && { images }),
    })),
  );
}
