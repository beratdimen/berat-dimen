import Image from "next/image";
import Container from "@/components/container";
import JsonLd from "@/components/json-ld";
import ButtonLink from "@/components/button-link";
import ExperienceList from "@/components/experience-list";
import SkillGroups from "@/components/skill-groups";
import EducationList from "@/components/education-list";
import { site } from "@/data/site";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/about", ...t.seo.about });
}

export default async function AboutPage() {
  const { lang, t } = await getI18n();

  return (
    <Container className="space-y-20 pt-14 sm:space-y-28 sm:pt-20">
      <JsonLd data={breadcrumbSchema(lang, t, [{ name: t.nav.about, path: "/about" }])} />
      <div className="grid items-end gap-10 md:grid-cols-[7fr_5fr] md:gap-16">
        <div>
          <h1 className="text-5xl sm:text-7xl">{t.about.title}</h1>
          <p className="mt-6 mb-8 max-w-xl text-lg text-muted sm:text-xl">{t.about.text}</p>
          <ButtonLink href={site.cv} icon="download" download>
            {t.about.cv}
          </ButtonLink>
        </div>
        <Image
          src="/images/berat-dimen.webp"
          alt={t.about.photo}
          width={1000}
          height={1250}
          sizes="(min-width: 768px) 40vw, 90vw"
          loading="eager"
          className="aspect-4/5 w-full rounded-2xl rounded-tr-[9rem] object-cover"
        />
      </div>
      <SkillGroups title={t.about.skills} lang={lang} />
      <ExperienceList title={t.about.experience} lang={lang} />
      <EducationList labels={t.about} lang={lang} />
    </Container>
  );
}
