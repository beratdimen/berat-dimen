import Container from "@/components/container";
import PageHeading from "@/components/page-heading";
import ProjectList from "@/components/project-list";
import ProjectSlot from "@/components/project-slot";
import { projects } from "@/data/projects";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({ lang, path: "/projects", title: t.projects.title, description: t.projects.text });
}

export default async function ProjectsPage() {
  const { t } = await getI18n();

  return (
    <Container>
      <PageHeading title={t.projects.title} text={t.projects.text} />
      <ProjectList projects={projects} eager>
        <ProjectSlot />
      </ProjectList>
    </Container>
  );
}
