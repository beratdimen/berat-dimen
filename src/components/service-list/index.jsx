import Link from "next/link";
import Icon from "@/components/icon";
import { services } from "@/data/services";
import { getI18n } from "@/lib/i18n";

export default async function ServiceList({ exclude, compact = false }) {
  const { lang } = await getI18n();

  return (
    <ul className="border-t-2 border-ink">
      {services
        .filter((service) => service.slug !== exclude)
        .map((service) => (
          <li key={service.slug} className="border-b border-line">
            <Link
              href={`/${lang}/services/${service.slug}`}
              className={`group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-2 sm:gap-x-8 ${compact ? "py-4" : "py-7 md:grid-cols-[auto_1fr_1fr]"}`}
            >
              <span
                className={`grid place-items-center rounded-tl-[30%] rounded-r-full rounded-bl-full bg-rack text-white transition-colors group-hover:bg-blue ${compact ? "size-11" : "size-14 sm:size-16"}`}
              >
                <Icon name={service.icon} className={compact ? "size-5" : "size-7"} />
              </span>
              <h3 className={`transition-colors group-hover:text-brand ${compact ? "text-xl" : "text-2xl sm:text-3xl"}`}>{service.title[lang]}</h3>
              {!compact && <p className="col-start-2 text-muted md:col-start-3">{service.summary[lang]}</p>}
            </Link>
          </li>
        ))}
    </ul>
  );
}
