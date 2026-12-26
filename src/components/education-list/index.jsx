import { education, languages } from "@/data/profile";

export default function EducationList({ labels, lang }) {
  return (
    <section className="grid gap-14 md:grid-cols-2 md:gap-10">
      <div>
        <h2 className="text-3xl sm:text-4xl">{labels.education}</h2>
        <ul className="mt-6 space-y-6">
          {education.map((item) => (
            <li key={item.period}>
              <h3 className="text-xl">{item.school[lang]}</h3>
              <p className="mt-1 text-muted">
                {item.field[lang]}, {item.period}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-3xl sm:text-4xl">{labels.languages}</h2>
        <ul className="mt-6 space-y-6">
          {languages.map((item) => (
            <li key={item.name.en}>
              <h3 className="text-xl">{item.name[lang]}</h3>
              <p className="mt-1 text-muted">{item.level[lang]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
