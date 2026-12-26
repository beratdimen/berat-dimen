import Container from "@/components/container";
import Hero from "@/components/hero";
import ProjectsPreview from "@/components/projects-preview";
import AboutPreview from "@/components/about-preview";
import GamesPreview from "@/components/games-preview";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, title: { absolute: t.meta.title }, description: t.meta.description });
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Container className="mt-24 space-y-24 sm:mt-32 sm:space-y-32">
        <ProjectsPreview />
        <AboutPreview />
        <GamesPreview />
      </Container>
    </>
  );
}
