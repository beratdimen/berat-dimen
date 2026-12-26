import { skillGroups } from "@/data/profile";

export default function SkillGroups({ title, lang }) {
  return (
    <section className="rounded-2xl bg-rack p-7 text-white sm:p-12">
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title.en}>
            <h3 className="text-xl text-cyan">{group.title[lang]}</h3>
            <ul className="mt-4 space-y-2 text-lg">
              {(group.skills[lang] ?? group.skills).map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
