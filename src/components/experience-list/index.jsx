import { experience } from "@/data/profile";

export default function ExperienceList({ title, lang }) {
  return (
    <section>
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      <ol className="mt-10 border-t-2 border-ink">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[1fr_2fr]">
            <p className="text-muted">{job.period[lang]}</p>
            <div>
              <h3 className="text-2xl">{job.company}</h3>
              <p className="mt-1 font-semibold text-brand">{job.role[lang]}</p>
              {job.items && (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-brand">
                  {job.items[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
