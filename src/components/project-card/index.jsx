import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project, lang, eager = false, headingLevel: Heading = "h2", newTabLabel, imageAlt, className = "" }) {
  return (
    <article className={`group relative flex flex-col ${className}`}>
      <div
        style={{ backgroundColor: project.color }}
        className="flex h-64 items-end justify-center overflow-hidden rounded-2xl px-6 pt-10 sm:h-96 sm:px-10"
      >
        <Image
          src={project.images[0]}
          alt={`${project.title} ${imageAlt}`}
          width={930}
          height={532}
          sizes="(min-width: 768px) 55vw, 90vw"
          loading={eager ? "eager" : "lazy"}
          className="mb-8 max-h-full w-auto object-contain transition-transform duration-500 group-hover:-translate-y-2 sm:mb-12"
        />
      </div>
      <Heading className="mt-5 text-2xl sm:text-3xl">
        <Link
          href={`/${lang}/projects/${project.slug}`}
          target="_blank"
          className="after:absolute after:inset-0 group-hover:text-brand"
        >
          {project.title}
          <span className="sr-only"> ({newTabLabel})</span>
        </Link>
      </Heading>
      <p className="mt-2 max-w-md text-muted">{project.summary[lang]}</p>
    </article>
  );
}
