import Icon from "@/components/icon";
import { site } from "@/data/site";

export default function ContactDetails({ labels }) {
  const rows = [
    { icon: "phone", label: labels.phone, value: site.phoneLabel, href: `tel:${site.phone}` },
    { icon: "mail", label: labels.email, value: site.email, href: `mailto:${site.email}` },
    { icon: "linkedin", label: "LinkedIn", value: "berat-dimen", href: site.linkedin },
    { icon: "github", label: "GitHub", value: "beratdimen", href: site.github },
  ];

  return (
    <aside className="self-start rounded-2xl bg-rack p-7 text-white sm:p-9">
      <h2 className="text-2xl">{labels.direct}</h2>
      <ul className="mt-6 space-y-5">
        {rows.map((row) => (
          <li key={row.label}>
            <a
              href={row.href}
              {...(row.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex items-center gap-4"
            >
              <Icon name={row.icon} className="size-6 text-cyan" />
              <span className="min-w-0">
                <span className="block text-sm text-white/70">{row.label}</span>
                <span className="block font-semibold break-words group-hover:text-cyan">{row.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
