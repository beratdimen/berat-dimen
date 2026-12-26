import ProjectCard from "@/components/project-card";
import { getI18n } from "@/lib/i18n";

// Geniş ve dar kartlar satır satır yer değiştirir: 7-5, 5-7, 7-5…
const span = (index) => ([0, 3].includes(index % 4) ? "md:col-span-7" : "md:col-span-5");

export default async function ProjectList({ projects, offset = 0, headingLevel, eager, children }) {
  const { lang, t } = await getI18n();

  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          lang={lang}
          headingLevel={headingLevel}
          newTabLabel={t.common.newTab}
          imageAlt={t.projects.imageAlt}
          eager={eager && index < 2}
          className={span(index + offset)}
        />
      ))}
      {children}
    </div>
  );
}
