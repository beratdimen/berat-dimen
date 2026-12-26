import Container from "@/components/container";
import JsonLd from "@/components/json-ld";
import PageHeading from "@/components/page-heading";
import ProjectList from "@/components/project-list";
import ProjectSlot from "@/components/project-slot";
import { projects } from "@/data/projects";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/projects", ...t.seo.projects });
}

export default async function ProjectsPage() {
  const { lang, t } = await getI18n();

  return (
    <Container>
      <JsonLd data={breadcrumbSchema(lang, t, [{ name: t.nav.projects, path: "/projects" }])} />
      <PageHeading title={t.projects.title} text={t.projects.text} />
      <ProjectList projects={projects} eager>
        <ProjectSlot />
      </ProjectList>
    </Container>
  );
}
