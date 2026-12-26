import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import JsonLd from "@/components/json-ld";
import PageHeading from "@/components/page-heading";
import ButtonLink from "@/components/button-link";
import ProjectGallery from "@/components/project-gallery";
import { getProject, projects } from "@/data/projects";
import { getI18n } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, projectSchema } from "@/lib/schema";

// İçerik koddan geldiği için sayfa bütünüyle önceden üretilir
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const [{ slug }, { lang }] = await Promise.all([params, getI18n()]);
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ lang, path: `/projects/${slug}`, title: `${project.title}, ${project.kind[lang].toLocaleLowerCase(lang)}`, description: project.summary[lang] });
}

export default async function ProjectPage({ params }) {
  const [{ slug }, { lang, t }] = await Promise.all([params, getI18n()]);
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <Container>
      <JsonLd data={projectSchema(lang, project)} />
      <JsonLd
        data={breadcrumbSchema(lang, t, [
          { name: t.nav.projects, path: "/projects" },
          { name: project.title, path: `/projects/${slug}` },
        ])}
      />
      <PageHeading title={project.title} text={project.summary[lang]}>
        {project.live && (
          <ButtonLink href={project.live} icon="external" className="mt-8">
            {t.projects.visit}
          </ButtonLink>
        )}
      </PageHeading>
      <ProjectGallery images={project.images} title={project.title} color={project.color} labels={t.projects} />
      <div className="mt-16 grid gap-12 md:grid-cols-[3fr_2fr] md:gap-20">
        <div>
          <h2 className="text-3xl sm:text-4xl">{project.kind[lang]}</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">{project.description[lang]}</p>
        </div>
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl">{t.projects.features}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {project.features[lang].map((feature) => (
                <li key={feature} className="py-3">
                  {feature}
                </li>
              ))}
            </ul>
          </section>
          {project.stack && (
            <section>
              <h2 className="text-2xl">{t.projects.stack}</h2>
              <p className="mt-3 text-lg text-muted">{project.stack.join(", ")}</p>
            </section>
          )}
        </div>
      </div>
      <Link
        href={`/${lang}/projects/${next.slug}`}
        style={{ backgroundColor: next.color }}
        className="mt-20 block rounded-2xl p-8 text-[#12112b] hover:underline sm:p-12"
      >
        <span className="font-semibold">{t.projects.next}</span>
        <span className="mt-1 block font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{next.title}</span>
      </Link>
    </Container>
  );
}
