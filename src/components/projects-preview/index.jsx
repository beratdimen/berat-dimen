import ProjectList from "@/components/project-list";
import ProjectReveal from "@/components/project-reveal";
import { projects } from "@/data/projects";
import { getI18n } from "@/lib/i18n";

const VISIBLE = 2;

export default async function ProjectsPreview() {
  const { t } = await getI18n();

  return (
    <section>
      <h2 className="max-w-4xl text-5xl sm:text-7xl">{t.home.projectsTitle}</h2>
      <p className="mt-6 max-w-xl text-lg text-muted">{t.home.projectsText}</p>
      {/* Girişteki patch panelin kablosu burada projelere uzanır */}
      <div aria-hidden="true" className="mt-10 mb-10 flex items-center">
        <span className="h-5 w-8 rounded-l-md bg-cyan" />
        <span className="h-2 flex-1 bg-linear-to-r from-cyan to-blue" />
        <span className="h-5 w-8 rounded-r-md bg-blue" />
      </div>
      <ProjectList projects={projects.slice(0, VISIBLE)} headingLevel="h3" />
      {projects.length > VISIBLE && (
        <ProjectReveal showLabel={t.home.projectsLink} hideLabel={t.home.projectsHide}>
          <ProjectList projects={projects.slice(VISIBLE)} offset={VISIBLE} headingLevel="h3" />
        </ProjectReveal>
      )}
    </section>
  );
}
