import ButtonLink from "@/components/button-link";
import { getI18n } from "@/lib/i18n";

export default async function ProjectSlot() {
  const { lang, t } = await getI18n();

  return (
    <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border-2 border-dashed border-brand p-8 sm:p-12 md:col-span-12 md:flex-row md:items-center">
      <div>
        <h2 className="text-3xl sm:text-4xl">{t.projects.slotTitle}</h2>
        <p className="mt-3 max-w-lg text-lg text-muted">{t.projects.slotText}</p>
      </div>
      <ButtonLink href={`/${lang}/contact`}>{t.projects.slotLink}</ButtonLink>
    </div>
  );
}
