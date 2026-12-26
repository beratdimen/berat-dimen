import JsonLd from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";

export default function Faq({ title, questions }) {
  return (
    <section>
      <JsonLd data={faqSchema(questions)} />
      <h2 className="mb-8 text-3xl sm:text-4xl">{title}</h2>
      <div className="border-t-2 border-ink">
        {questions.map(([question, answer]) => (
          <details key={question} className="border-b border-line">
            <summary className="cursor-pointer py-5 text-lg font-semibold hover:text-brand sm:text-xl">{question}</summary>
            <p className="max-w-3xl pb-6 text-lg text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
