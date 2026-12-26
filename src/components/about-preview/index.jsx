import Image from "next/image";
import ButtonLink from "@/components/button-link";
import { getI18n } from "@/lib/i18n";

export default async function AboutPreview() {
  const { lang, t } = await getI18n();

  return (
    <section className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
      <Image
        src="/images/berat-dimen.webp"
        alt={t.about.photo}
        width={1000}
        height={1250}
        sizes="(min-width: 768px) 40vw, 90vw"
        className="aspect-4/5 w-full rounded-2xl rounded-tr-[9rem] object-cover"
      />
      <div>
        <h2 className="text-4xl sm:text-5xl">{t.home.aboutTitle}</h2>
        <p className="mt-6 mb-8 max-w-xl text-lg text-muted">{t.home.aboutText}</p>
        <ButtonLink href={`/${lang}/about`} variant="secondary">
          {t.home.aboutLink}
        </ButtonLink>
      </div>
    </section>
  );
}
